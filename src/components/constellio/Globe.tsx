import { useEffect, useRef } from "react";
import * as THREE from "three";
import { CONSTELLIO, eqToVec, nearestConstellation } from "@/lib/constellio";
import { CONSTELLATION_SHAPES, constellationAt, densifyBoundary } from "@/lib/constellioGeometry";
import { placeLabels, type LabelOffset } from "@/lib/labelLayout";
import starsData from "@/data/starsD3.json";

// Asterism (star-figure) lines and IAU boundary polygons, keyed by 3-letter
// constellation code. Loaded from d3-celestial's data files at build time.
const LINES = CONSTELLATION_SHAPES;

// Star catalog sourced from d3-celestial's stars.6.json.
// Format: [ra_deg, dec_deg, magnitude].
const STARS = starsData as unknown as Array<[number, number, number]>;

// Convert an [RA in degrees, Dec in degrees] pair to a unit vector.
function raDegDecToVec(raDeg: number, decDeg: number): [number, number, number] {
  // Our eqToVec expects RA in *hours* — celestial data uses degrees, so /15.
  return eqToVec(raDeg / 15, decDeg);
}

// Precompute unit vectors for every catalog star so we can snap constellation
// line endpoints to the exact center of the nearest star. d3-celestial's line
// endpoints are *supposed* to be catalog stars, but rounding drift means a
// naive draw skims past the star instead of through it.
const STAR_VECS: Array<[number, number, number]> = STARS.map((s) => raDegDecToVec(s[0], s[1]));
function snapToStar(raDeg: number, decDeg: number): [number, number, number] {
  const target = raDegDecToVec(raDeg, decDeg);
  let best = target;
  let bestDot = Math.cos((2 * Math.PI) / 180); // 2° search radius
  for (let i = 0; i < STAR_VECS.length; i++) {
    const v = STAR_VECS[i];
    const d = target[0] * v[0] + target[1] * v[1] + target[2] * v[2];
    if (d > bestDot) {
      bestDot = d;
      best = v;
    }
  }
  return best;
}

// Great-circle interpolate two unit vectors so straight polygon edges bend
// nicely along the sphere surface.
function slerpPoints(
  a: [number, number, number],
  b: [number, number, number],
  segments: number,
): number[] {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dot = Math.max(-1, Math.min(1, va.dot(vb)));
  const omega = Math.acos(dot);
  const out: number[] = [];
  if (omega < 1e-4) {
    out.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
    return out;
  }
  const sinO = Math.sin(omega);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const s1 = Math.sin((1 - t) * omega) / sinO;
    const s2 = Math.sin(t * omega) / sinO;
    out.push(va.x * s1 + vb.x * s2, va.y * s1 + vb.y * s2, va.z * s1 + vb.z * s2);
  }
  return out;
}

/** A flat marker of constant size on screen, drawn over the globe. */
export type SkyMark = {
  /** RA and Dec in degrees. */
  ra: number;
  dec: number;
  /**
   * `plus` is a small cross; `dot` is the point of interest, larger once
   * labelled; `ring` is a second one that stays visible around a dot; `name`
   * is a label alone.
   */
  kind: "plus" | "dot" | "ring" | "name";
  /** Any CSS colour. */
  color: string;
  label?: string;
  /** A dark edge instead of a halo around a `dot`, to set it off from coloured lines. */
  outline?: boolean;
};

interface GlobeProps {
  start: string;
  target: string;
  chain: string[]; // chain of constellations already played (including start)
  hovered: string | null;
  onPick: (code: string) => void;
  onHover: (code: string | null) => void;
  won?: boolean;
  // When set (win state), these constellations should be highlighted in green
  // — either the user's own solved path (perfect) or an example optimal path.
  greenPath?: string[];
  /** Extra point markers (RA/Dec in degrees), e.g. Messier guesses. */
  points?: Array<{
    ra: number;
    dec: number;
    color: number;
    label: string;
  }>;
  /**
   * Flat markers that keep their size at any zoom, with labels that move aside
   * for each other. Put the most important one first.
   */
  marks?: SkyMark[];
  /** Move a mark's label to its other side when the view's edge would cut it off. */
  keepLabelsIn?: boolean;
  /** Constellations to light (figure and border), later ones on top. */
  highlights?: Array<{ code: string; color: number }>;
  /**
   * Turn the globe so this sky position (RA and Dec in degrees) faces the
   * viewer. It runs again only when `id` changes, so the player can pan and
   * zoom freely in between; a drag cancels a turn in progress. The first
   * focus after mounting is applied at once, later ones animate.
   */
  focus?: { ra: number; dec: number; id: string };
  /** Draw every constellation's star figure faintly (the lines hint). */
  showLines?: boolean;
  /**
   * A pulsing, unnamed target marker (RA and Dec in degrees), about the same
   * size on screen at any zoom. `size` is its radius in globe units.
   */
  reticle?: { ra: number; dec: number; size: number } | null;
  /** Camera distance at the start (default 26); smaller is closer. */
  distance?: number;
  /** Move the camera by `by` (negative = closer), once per change of `id`. */
  zoomStep?: { by: number; id: number };
  /** Glide the camera to this distance, once per change of `id`. */
  zoomTo?: { distance: number; id: number };
  /** Closest camera distance (default 14); the sphere's surface is at 10. */
  minDistance?: number;
}

/**
 * A slowly rotating celestial sphere. We render the *inside* of a sphere the
 * camera sits at the center of, so the sky wraps around like the real thing.
 * Stars are drawn as GL_POINTS sized by magnitude. Constellation markers
 * highlight the start, target, chain, and hovered constellation — never the
 * IAU border lines or stick-figure line art, per the brief.
 */
export function ConstellioGlobe(props: GlobeProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
    // View the celestial globe from outside.
    let camDist = propsRef.current.distance ?? 26;
    camera.position.set(0, 0, camDist);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const RADIUS = 10;

    // World group we rotate on drag. Everything celestial lives here so the
    // globe rotates as one object.
    const world = new THREE.Group();
    // Mirror one axis so the celestial sphere reads as if viewed from *inside*
    // (like the real night sky) even though the camera sits outside it. Without
    // this the constellations are the correct shape but chirally flipped.
    world.scale.set(-1, 1, 1);
    scene.add(world);

    // Opaque inner sphere so stars on the far side are occluded — this is
    // what makes it read as a globe, not a floating point cloud.
    {
      const innerGeo = new THREE.SphereGeometry(RADIUS * 0.985, 64, 48);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0x080a15,
        side: THREE.DoubleSide,
      });
      const inner = new THREE.Mesh(innerGeo, innerMat);
      world.add(inner);

      // Very subtle rim halo — kept faint so it reads as a globe silhouette
      // without looking like an atmosphere.
      const atmGeo = new THREE.SphereGeometry(RADIUS * 1.04, 64, 48);
      const atmMat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          varying vec3 vN; varying vec3 vP;
          void main(){
            vN = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position,1.0);
            vP = -mv.xyz;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          varying vec3 vN; varying vec3 vP;
          void main(){
            float f = pow(1.0 - abs(dot(normalize(vN), normalize(vP))), 4.0);
            gl_FragColor = vec4(vec3(0.35, 0.5, 0.85) * f * 0.25, f * 0.6);
          }
        `,
      });
      world.add(new THREE.Mesh(atmGeo, atmMat));
    }

    // Stars sourced from d3-celestial (stars.6.json). Positions are in RA/Dec
    // degrees, magnitude is standard visual magnitude. Solar-system objects
    // are already excluded upstream.
    const realStars = STARS.filter((s) => s[2] < 6.0);
    const N = realStars.length;
    const posN = new Float32Array(N * 3);
    const sizN = new Float32Array(N);
    const colN = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const [raDeg, dec, mag] = realStars[i];
      const [x, y, z] = raDegDecToVec(raDeg, dec);
      const R = RADIUS * 1.002;
      posN[i * 3 + 0] = x * R;
      posN[i * 3 + 1] = y * R;
      posN[i * 3 + 2] = z * R;
      // Size scales with magnitude directly so bright stars visibly pop.
      // mag -1.46 (Sirius) → ~15px, mag 0 → ~13px, mag 3 → ~7px,
      // mag 5.9 → ~2px. Faint stars stay small, bright stars dominate.
      const s = Math.max(0.4, 6.5 - Math.min(mag, 6));
      sizN[i] = 1.0 + s * 1.85;
      // Warm tint for bright stars, cool for faint — proxy for spectral type.
      const b = Math.min(1, Math.max(0, (6 - mag) / 7));
      colN[i * 3 + 0] = 0.85 + 0.15 * b;
      colN[i * 3 + 1] = 0.92;
      colN[i * 3 + 2] = 0.9 + 0.1 * (1 - b);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(posN, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizN, 1));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colN, 3));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uPixelRatio: { value: renderer.getPixelRatio() },
        uStarScale: { value: 0.56 },
        uStarAlpha: { value: 0.62 },
      },
      vertexShader: `
        attribute float aSize;
        attribute vec3 aColor;
        varying vec3 vColor;
        uniform float uPixelRatio;
        uniform float uStarScale;
        void main(){
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uStarScale * uPixelRatio;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        uniform float uStarAlpha;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float core = smoothstep(0.45, 0.05, d);
          float halo = smoothstep(0.5, 0.2, d) * 0.18;
          float a = clamp(core + halo, 0.0, 1.0);
          if (a < 0.02) discard;
          gl_FragColor = vec4(vColor, a * uStarAlpha);
        }
      `,
    });
    const points = new THREE.Points(geometry, material);
    world.add(points);

    // Constellation marker rings (start, target, chain, hover). We use a
    // simple ring geometry oriented tangent to the sphere at that center.
    const markerGroup = new THREE.Group();
    world.add(markerGroup);

    // Every constellation's star figure, faint, for the lines hint. Built on
    // first use (snapping endpoints to stars takes a moment) and then only
    // shown or hidden. Added before the markers so lit figures draw on top.
    let allLines: THREE.Group | null = null;
    function setAllLines(on: boolean) {
      if (on && !allLines) {
        allLines = new THREE.Group();
        for (const code of Object.keys(LINES.lines)) {
          const ast = asterismFor(code, 0xa9bfe6, 0.42);
          if (ast) allLines.add(ast);
        }
        world.add(allLines);
        world.remove(markerGroup);
        world.add(markerGroup);
      }
      if (allLines) allLines.visible = on;
    }

    // Animated highlights (chain glow pulses) — collected each rebuild so
    // the render loop can pulse them without re-allocating.
    // (Removed — highlights are now static bright lines, no pulse.)

    function ringAt(code: string, color: number, size = 0.55, opacity = 0.9) {
      const c = CONSTELLIO.centers[code];
      if (!c) return null;
      const [x, y, z] = eqToVec(c.ra, c.dec);
      const geo = new THREE.RingGeometry(size * 0.85, size, 48);
      const mat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const dir = new THREE.Vector3(x, y, z);
      // Ring sits just outside the sphere so it's visible from outside.
      mesh.position.copy(dir.clone().multiplyScalar(RADIUS * 1.01));
      // Face outward (away from center).
      mesh.lookAt(dir.clone().multiplyScalar(RADIUS * 2));
      return mesh;
    }

    // Draw a constellation's asterism (star-figure) as bright line segments
    // lifted off the sphere so they read on top of the point cloud.
    function asterismFor(code: string, color: number, opacity = 1) {
      const strokes = LINES.lines[code];
      if (!strokes) return null;
      const verts: number[] = [];
      // Draw lines at the same radius as the star points so endpoints sit
      // exactly at star centers from any viewing angle (no parallax drift
      // when zoomed in).
      const R = RADIUS * 1.002;
      for (const stroke of strokes) {
        for (let i = 0; i < stroke.length - 1; i++) {
          const a = snapToStar(stroke[i][0], stroke[i][1]);
          const b = snapToStar(stroke[i + 1][0], stroke[i + 1][1]);
          // Long segments must follow the sphere surface, otherwise the
          // straight chord sinks inside the globe and gets clipped mid-way.
          const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
          const ang = Math.acos(dot);
          const segs = Math.max(1, Math.ceil((ang * 180) / Math.PI / 2));
          const seg = slerpPoints(a, b, segs);
          for (let k = 0; k < seg.length - 3; k += 3) {
            verts.push(seg[k] * R, seg[k + 1] * R, seg[k + 2] * R);
            verts.push(seg[k + 3] * R, seg[k + 4] * R, seg[k + 5] * R);
          }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      const m = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      return new THREE.LineSegments(g, m);
    }

    // Draw the IAU boundary polygon as a closed loop. Edges follow parallels
    // and meridians (densifyBoundary), not great circles, so long southern
    // edges such as Carina's line up with the real border.
    function boundaryFor(code: string, color: number, opacity = 0.9) {
      const rings = LINES.bounds[code];
      if (!rings) return null;
      const group = new THREE.Group();
      const R = RADIUS * 1.015;
      for (const ring of rings) {
        const verts: number[] = [];
        const pts = densifyBoundary(ring, 1).map(([ra, dec]) => raDegDecToVec(ra, dec));
        // Emit as pairs for LineSegments so segments don't wrap around.
        for (let k = 0; k < pts.length - 1; k++) {
          const a = pts[k];
          const b = pts[k + 1];
          verts.push(a[0] * R, a[1] * R, a[2] * R, b[0] * R, b[1] * R, b[2] * R);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
        const m = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity,
          depthWrite: false,
        });
        group.add(new THREE.LineSegments(g, m));
      }
      return group;
    }

    function labelAt(code: string, text: string, color: string) {
      const c = CONSTELLIO.centers[code];
      if (!c) return null;
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext("2d")!;
      ctx.font = "500 44px 'Archivo Variable', sans-serif";
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0,0,0,0.85)";
      ctx.shadowBlur = 14;
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 8;
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
      const s = new THREE.Sprite(mat);
      const [x, y, z] = eqToVec(c.ra, c.dec);
      // Sit the label just outside the sphere surface.
      const dir = new THREE.Vector3(x, y, z).multiplyScalar(RADIUS * 1.05);
      s.position.copy(dir);
      s.scale.set(1.8, 0.45, 1);
      return s;
    }

    /** Unit vector along the sphere towards the north pole, at `dir`. */
    function northOf(dir: THREE.Vector3) {
      const north = new THREE.Vector3(0, 1, 0).addScaledVector(dir, -dir.y);
      return north.lengthSq() > 1e-9 ? north.normalize() : new THREE.Vector3(1, 0, 0);
    }

    // Flat markers, as an SVG over the canvas: crisp and the same size at any
    // zoom. The elements are rebuilt when the marks change and only moved in
    // between; labels are laid out again when the zoom changes their spacing.
    const SVG_NS = "http://www.w3.org/2000/svg";
    const overlay = document.createElementNS(SVG_NS, "svg");
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden";
    mount.appendChild(overlay);
    type DrawnMark = {
      dir: THREE.Vector3;
      g: SVGGElement;
      text?: SVGTextElement;
      line?: SVGLineElement;
      /** Where it is across the view, and where its label sits from there. */
      x?: number;
      at?: LabelOffset;
      flipped?: boolean;
    };
    let drawnMarks: DrawnMark[] = [];
    let marksKey = "";
    let layoutKey = "";
    const markPoint = new THREE.Vector3();
    const svgEl = <K extends keyof SVGElementTagNameMap>(
      name: K,
      attrs: Record<string, string | number>,
    ) => {
      const node = document.createElementNS(SVG_NS, name);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      return node;
    };
    function updateMarks() {
      const marks = propsRef.current.marks ?? [];
      const key = JSON.stringify(marks);
      if (key !== marksKey) {
        marksKey = key;
        layoutKey = "";
        overlay.replaceChildren();
        drawnMarks = marks.map((m) => {
          const g = svgEl("g", {});
          const drawn: DrawnMark = { dir: new THREE.Vector3(...raDegDecToVec(m.ra, m.dec)), g };
          if (m.label) {
            drawn.line = svgEl("line", { stroke: m.color, "stroke-opacity": 0.45 });
            g.append(drawn.line);
          }
          if (m.kind === "plus") {
            const d = "M-3.8,0 H3.8 M0,-3.8 V3.8";
            // A dark edge first, so the cross reads over stars and lines.
            g.append(
              svgEl("path", { d, stroke: "#050812", "stroke-width": 4, "stroke-opacity": 0.75 }),
              svgEl("path", { d, stroke: m.color, "stroke-width": 1.3, "stroke-opacity": 0.75 }),
            );
          } else if (m.kind === "ring") {
            g.append(
              svgEl("circle", { r: 8, fill: "none", stroke: "#050812", "stroke-width": 5 }),
              svgEl("circle", { r: 8, fill: "none", stroke: m.color, "stroke-width": 2.2 }),
              svgEl("circle", { r: 1.6, fill: m.color }),
            );
          } else if (m.kind === "dot") {
            if (m.outline) g.append(svgEl("circle", { r: 5, fill: "#050812" }));
            else if (m.label) g.append(svgEl("circle", { r: 9, fill: m.color, "fill-opacity": 0.2 }));
            g.append(svgEl("circle", { r: m.label ? 3.5 : 1.8, fill: m.color }));
          }
          if (m.label) {
            drawn.text = svgEl("text", {
              fill: m.color,
              stroke: "#050812",
              "stroke-width": 3,
              "stroke-opacity": 0.8,
              "paint-order": "stroke",
              "text-anchor": "middle",
              "dominant-baseline": "central",
              "font-family": "'Archivo Variable', sans-serif",
              "font-weight": m.kind === "plus" ? 500 : 700,
              "font-size": m.kind === "plus" ? 11.5 : m.kind === "name" ? 14 : 16,
            });
            drawn.text.textContent = m.label;
            g.append(drawn.text);
          }
          return drawn;
        });
        // Rings go underneath, so a dot at the same spot stays whole.
        const under = drawnMarks.filter((_, i) => marks[i].kind === "ring");
        const over = drawnMarks.filter((_, i) => marks[i].kind !== "ring");
        overlay.append(...[...under, ...over].map((d) => d.g));
      }
      if (!marks.length) return;
      const w = mount!.clientWidth;
      const h = mount!.clientHeight;
      for (const mark of drawnMarks) {
        const { dir, g } = mark;
        markPoint.copy(dir).multiplyScalar(RADIUS * 1.002);
        world.localToWorld(markPoint);
        // Beyond the globe's edge as seen from the camera: behind it.
        const seen = markPoint.z > (RADIUS * RADIUS) / camDist;
        g.setAttribute("visibility", seen ? "visible" : "hidden");
        if (!seen) continue;
        markPoint.project(camera);
        const x = ((markPoint.x + 1) / 2) * w;
        const y = ((1 - markPoint.y) / 2) * h;
        g.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        mark.x = x;
      }
      // Pixels per degree of sky in the middle of the view.
      const pxPerDeg =
        (h / 2 / Math.tan((camera.fov * Math.PI) / 360) / (camDist - RADIUS)) *
        ((RADIUS * Math.PI) / 180);
      const nextLayout = pxPerDeg.toFixed(1);
      if (nextLayout === layoutKey) return;
      layoutKey = nextLayout;
      const [first] = marks;
      const offsets: LabelOffset[] = placeLabels(
        marks.map((m) => ({
          // North up and east to the left, as on the globe.
          x:
            -((((m.ra - first.ra + 540) % 360) - 180) * Math.cos((first.dec * Math.PI) / 180)) *
            pxPerDeg,
          y: -(m.dec - first.dec) * pxPerDeg,
          r: m.kind === "plus" ? 5 : m.kind === "name" ? 0 : m.kind === "ring" ? 10 : 8,
          label: m.label
            ? m.kind === "plus"
              ? { w: m.label.length * 7.6, h: 13 }
              : { w: m.label.length * (m.kind === "name" ? 8.5 : 10.5), h: 17 }
            : undefined,
        })),
      );
      drawnMarks.forEach(({ text, line }, i) => {
        const at = offsets[i];
        if (!at || !text || !line) return;
        Object.assign(drawnMarks[i], { at, flipped: false });
        text.setAttribute("x", at.dx.toFixed(1));
        text.setAttribute("y", at.dy.toFixed(1));
        line.setAttribute("x2", (at.leader ? at.dx * 0.75 : 0).toFixed(1));
        line.setAttribute("y2", (at.leader ? at.dy * 0.75 : 0).toFixed(1));
      });
    }

    function flipCutLabels() {
      const w = mount!.clientWidth;
      for (const mark of drawnMarks) {
        const { x, at, text, line } = mark;
        if (x === undefined || !at || !text || !line) continue;
        const half = (text.textContent ?? "").length * 5.25 + 4;
        const flip = x + at.dx < half || x + at.dx > w - half;
        if (flip === mark.flipped) continue;
        mark.flipped = flip;
        const dx = flip ? -at.dx : at.dx;
        text.setAttribute("x", dx.toFixed(1));
        line.setAttribute("x2", (at.leader ? dx * 0.75 : 0).toFixed(1));
      }
    }

    // The target marker: a ring with four ticks and a second ring that spreads
    // and fades. Built on first use, then moved from target to target.
    let reticle: { group: THREE.Group; pulse: THREE.Mesh } | null = null;
    let reticleKey = "";
    function updateReticle(t: number) {
      const r = propsRef.current.reticle;
      if (!r) {
        if (reticle) reticle.group.visible = false;
        return;
      }
      if (!reticle) {
        const flat = (opacity: number) =>
          new THREE.MeshBasicMaterial({
            color: 0xffc547,
            side: THREE.DoubleSide,
            transparent: true,
            opacity,
            depthWrite: false,
          });
        const group = new THREE.Group();
        group.add(new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 64), flat(0.95)));
        for (let i = 0; i < 4; i++) {
          const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.45), flat(0.95));
          const a = (i * Math.PI) / 2;
          tick.position.set(Math.sin(a) * 1.25, Math.cos(a) * 1.25, 0);
          tick.rotation.z = -a;
          group.add(tick);
        }
        const pulse = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 64), flat(0));
        group.add(pulse);
        world.add(group);
        reticle = { group, pulse };
      }
      const { group, pulse } = reticle;
      group.visible = true;
      const key = `${r.ra},${r.dec}`;
      if (key !== reticleKey) {
        reticleKey = key;
        const dir = new THREE.Vector3(...raDegDecToVec(r.ra, r.dec));
        const north = northOf(dir);
        group.position.copy(dir).multiplyScalar(RADIUS * 1.003);
        // Flat on the sphere, its ticks along north-south and east-west.
        group.quaternion.setFromRotationMatrix(
          new THREE.Matrix4().makeBasis(north.clone().cross(dir), north, dir),
        );
      }
      group.scale.setScalar(r.size * Math.min(1.6, Math.max(0.05, (camDist - RADIUS) / 11)));
      const phase = reduceMotion ? 0 : (t % 1800) / 1800;
      pulse.scale.setScalar(1 + phase * 1.1);
      (pulse.material as THREE.MeshBasicMaterial).opacity = reduceMotion ? 0 : (1 - phase) * 0.8;
    }

    // Invisible sphere for click hit-testing — lives in the world group so
    // it rotates with everything else and the returned point can be mapped
    // back to celestial coords by inverse-rotating.
    const raycasterSphere = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 1.02, 32, 24),
      new THREE.MeshBasicMaterial({ visible: false, side: THREE.FrontSide }),
    );
    world.add(raycasterSphere);

    function rebuildMarkers() {
      while (markerGroup.children.length) {
        const c = markerGroup.children.pop()!;
        c.traverse((n) => {
          const mesh = n as THREE.Mesh & { material?: THREE.Material | THREE.Material[] };
          mesh.geometry?.dispose?.();
          const mat = mesh.material;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose?.();
        });
      }
      const { start, target, chain, hovered, won, greenPath } = propsRef.current;
      // Multiply an 0xRRGGBB colour towards black.
      const darken = (col: number, f: number) => {
        const r = Math.round(((col >> 16) & 0xff) * f);
        const g = Math.round(((col >> 8) & 0xff) * f);
        const b = Math.round((col & 0xff) * f);
        return (r << 16) | (g << 8) | b;
      };
      // Helper: light a constellation with a static bright boundary + asterism.
      const lightUp = (
        code: string,
        col: number,
        labelColor: string,
        labelText?: string,
        withLabel = true,
      ) => {
        // The border uses a darker shade of the constellation's colour so the
        // star figure reads brighter than its outline.
        const boundary = boundaryFor(code, darken(col, 0.55), 0.9);
        if (boundary) markerGroup.add(boundary);
        const ast = asterismFor(code, col, 1);
        if (ast) markerGroup.add(ast);
        if (withLabel) {
          const ring = ringAt(code, col, 0.35, 0.95);
          if (ring) markerGroup.add(ring);
          const l = labelAt(code, labelText ?? CONSTELLIO.names[code], labelColor);
          if (l) markerGroup.add(l);
        }
      };

      // Colors: start & target share a cool blue; guessed intermediates are
      // warm yellow. When the puzzle is won, the constellations along the
      // green path (either the player's own if perfect, or an example
      // optimal path otherwise) turn green. Start and target are shown in a
      // darker green so they stand apart from the intermediate ones.
      const BLUE = 0x7ec8ff;
      const YELLOW = 0xf5d06b;
      const GREEN = 0x7ee787;
      const DARK_GREEN = 0x2d8a4e;

      const green = new Set(won && greenPath ? greenPath : []);
      const colorFor = (code: string): number => {
        if (green.has(code)) {
          if (code === start || code === target) return DARK_GREEN;
          return GREEN;
        }
        if (code === start || code === target) return BLUE;
        return YELLOW;
      };

      // Always light start and target.
      if (start) lightUp(start, colorFor(start), "#8dd3ff", undefined, false);
      if (target) lightUp(target, colorFor(target), "#8dd3ff", undefined, false);

      for (const pt of propsRef.current.points ?? []) {
        const [x, y, z] = raDegDecToVec(pt.ra, pt.dec);
        const dir = new THREE.Vector3(x, y, z);
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 16, 12),
          new THREE.MeshBasicMaterial({ color: pt.color }),
        );
        dot.position.copy(dir.clone().multiplyScalar(RADIUS * 1.02));
        markerGroup.add(dot);
        const halo = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 16, 12),
          new THREE.MeshBasicMaterial({
            color: pt.color,
            transparent: true,
            opacity: 0.25,
            depthWrite: false,
          }),
        );
        halo.position.copy(dot.position);
        markerGroup.add(halo);
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 96;
        const ctx = canvas.getContext("2d")!;
        ctx.font = "600 44px 'Archivo Variable', sans-serif";
        ctx.fillStyle = "#" + pt.color.toString(16).padStart(6, "0");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0,0,0,0.85)";
        ctx.shadowBlur = 12;
        ctx.fillText(pt.label, 128, 48);
        const tex = new THREE.CanvasTexture(canvas);
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }),
        );
        sp.position.copy(dir.multiplyScalar(RADIUS * 1.06));
        sp.position.y += 0.45;
        sp.scale.set(1.2, 0.45, 1);
        markerGroup.add(sp);
      }

      // Each guessed constellation in the chain.
      for (let i = 1; i < chain.length; i++) {
        const code = chain[i];
        if (code === start || code === target) continue;
        lightUp(code, colorFor(code), "#ffd8c2", undefined, false);
      }

      // On win, also light any greenPath constellations that weren't in the
      // user's chain (so an example optimal path renders fully in green).
      if (won && greenPath) {
        for (const code of greenPath) {
          if (code === start || code === target) continue;
          if (chain.includes(code)) continue;
          lightUp(code, GREEN, "#ffd8c2", undefined, false);
        }
      }

      for (const h of propsRef.current.highlights ?? []) {
        lightUp(h.code, h.color, "", undefined, false);
      }

      // Intentionally no hover highlight for unguessed constellations —
      // the sky stays quiet until the player commits to a guess.
      void hovered;
    }
    rebuildMarkers();

    // Interaction: drag rotates the globe (world), wheel dollies the camera,
    // click selects the constellation under the pointer. Rotation is stored
    // as a quaternion so the user can drag past the celestial poles without
    // hitting gimbal lock or a clamp.
    // Rotation state: yaw spins around the celestial pole axis (right
    // ascension) and pitch tilts declination. Composed as
    // q = Rx(pitch) * Ry(yaw) so horizontal drag always rotates around the
    // world Y axis (no roll) and vertical drag always tilts around the
    // screen-horizontal axis. Starts at 0/0 → north celestial pole faces up.
    let yaw = 0;
    let pitch = 0;
    const worldQuat = new THREE.Quaternion();
    let dragging = false;
    let downX = 0;
    let downY = 0;
    let dragDist = 0;
    let lastX = 0;
    let lastY = 0;
    const qYaw = new THREE.Quaternion();
    const qPitch = new THREE.Quaternion();
    const axisX = new THREE.Vector3(1, 0, 0);
    const axisY = new THREE.Vector3(0, 1, 0);
    function updateQuat() {
      qYaw.setFromAxisAngle(axisY, yaw);
      qPitch.setFromAxisAngle(axisX, pitch);
      worldQuat.copy(qPitch).multiply(qYaw);
    }
    updateQuat();

    // Turning to a focus point: yaw and pitch ease from where they are to the
    // angles that put the point at the centre of the view.
    let turn: { y0: number; p0: number; y1: number; p1: number; t0: number; ms: number } | null =
      null;
    let focusId: string | null = null;
    const bornAt = performance.now();
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    // Nearest equivalent of `to` (mod 2π) to `from`, so a turn takes the short way.
    const near = (from: number, to: number) =>
      from + ((((to - from + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
    function focusOn(raDeg: number, decDeg: number, animate: boolean) {
      // The world is mirrored on x and then rotated by Rx(pitch)·Ry(yaw);
      // solve for the angles that send the point to +z, facing the camera.
      const [vx, vy, vz] = raDegDecToVec(raDeg, decDeg);
      const ux = -vx;
      const y1 = Math.atan2(-ux, vz);
      const p1 = Math.atan2(vy, Math.hypot(ux, vz));
      const ty = near(yaw, y1);
      const tp = near(pitch, p1);
      if (!animate || reduceMotion) {
        turn = null;
        yaw = ty;
        pitch = tp;
        updateQuat();
        return;
      }
      turn = { y0: yaw, p0: pitch, y1: ty, p1: tp, t0: performance.now(), ms: 900 };
    }

    const onDown = (e: PointerEvent) => {
      turn = null;
      dragging = true;
      downX = lastX = e.clientX;
      downY = lastY = e.clientY;
      dragDist = 0;
      (e.target as Element).setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      updateHover(e);
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragDist += Math.abs(dx) + Math.abs(dy);
      // Horizontal drag → yaw (RA), vertical drag → pitch (Dec).
      // Scale by the sphere's on-screen radius so the sky tracks the finger.
      const rPx =
        (mount.clientHeight / 2 / Math.tan((camera.fov * Math.PI) / 360)) * (RADIUS / camDist);
      // Closer than the usual limit the surface looms larger: slow down to match.
      const k = nearness() / Math.max(rPx, 1);
      yaw += dx * k;
      pitch += dy * k;
      updateQuat();
    };
    const onUp = (e: PointerEvent) => {
      void e;
      dragging = false;
    };
    /** 1 down to the default closest distance, then shrinking with the height left. */
    function nearness() {
      return Math.min(1, (camDist - RADIUS) / (RADIUS * 0.4));
    }
    function setDistance(d: number) {
      camDist = Math.max(propsRef.current.minDistance ?? RADIUS * 1.4, Math.min(60, d));
      camera.position.set(0, 0, camDist);
    }
    // Dolly the camera closer / farther.
    function zoomBy(delta: number) {
      glide = null;
      setDistance(camDist + delta * nearness());
    }
    let zoomId = propsRef.current.zoomStep?.id;
    // A glide to `zoomTo`: the height above the surface changes at a steady ratio.
    let glide: { h0: number; h1: number; t0: number } | null = null;
    let glideId = propsRef.current.zoomTo?.id;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomBy(e.deltaY * 0.03);
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function toNDC(e: PointerEvent | MouseEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }
    function pickCode(e: PointerEvent | MouseEvent): string | null {
      toNDC(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(raycasterSphere);
      if (!hits.length) return null;
      // hits are in world space; convert to the world-group's local space so
      // celestial coords line up regardless of drag rotation.
      const local = world.worldToLocal(hits[0].point.clone()).normalize();
      // Invert eqToVec (x = cosδ·cosα, y = sinδ, z = −cosδ·sinα) and look the
      // point up in the IAU boundaries; nearest-centre is only a fallback, as
      // it misassigns the edges of large constellations such as Carina.
      const decDeg = (Math.asin(Math.max(-1, Math.min(1, local.y))) * 180) / Math.PI;
      const raDeg = ((Math.atan2(-local.z, local.x) * 180) / Math.PI + 360) % 360;
      return constellationAt(raDeg, decDeg) ?? nearestConstellation([local.x, local.y, local.z]);
    }
    function updateHover(e: PointerEvent) {
      const code = pickCode(e);
      propsRef.current.onHover(code);
    }
    const onLeave = () => propsRef.current.onHover(null);

    const el = renderer.domElement;
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    // Stop the browser from hijacking touch drags for page scrolling.
    el.style.touchAction = "none";
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", onWheel, { passive: false });

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    // Poll props each frame so React updates flow into markers without
    // tearing down the scene.
    let lastKey = "";
    let raf = 0;
    const tick = (t: number) => {
      // Rotate the world (globe), not the camera. No auto-rotation.
      const p = propsRef.current;
      if (p.focus && p.focus.id !== focusId) {
        // Snap when the page opens (restored game, puzzle start); animate after.
        focusOn(p.focus.ra, p.focus.dec, performance.now() - bornAt > 600);
        focusId = p.focus.id;
      }
      if (turn) {
        const f = Math.min(1, (performance.now() - turn.t0) / turn.ms);
        const e = 1 - Math.pow(1 - f, 3); // ease-out cubic
        yaw = turn.y0 + (turn.y1 - turn.y0) * e;
        pitch = turn.p0 + (turn.p1 - turn.p0) * e;
        updateQuat();
        if (f >= 1) turn = null;
      }
      if (p.zoomStep && p.zoomStep.id !== zoomId) {
        zoomId = p.zoomStep.id;
        zoomBy(p.zoomStep.by);
      }
      if (p.zoomTo && p.zoomTo.id !== glideId) {
        glideId = p.zoomTo.id;
        glide = { h0: camDist - RADIUS, h1: p.zoomTo.distance - RADIUS, t0: performance.now() };
      }
      if (glide) {
        const f = reduceMotion ? 1 : Math.min(1, (performance.now() - glide.t0) / 700);
        const e = 1 - Math.pow(1 - f, 3);
        setDistance(RADIUS + glide.h0 * Math.pow(glide.h1 / glide.h0, e));
        if (f >= 1) glide = null;
      }
      setAllLines(p.showLines === true);
      updateReticle(t);
      world.quaternion.copy(worldQuat);
      const key = `${p.start}|${p.target}|${p.chain.join(",")}|${p.hovered ?? ""}|${p.won ? "w" : ""}|${(p.greenPath ?? []).join(",")}|${(p.points ?? []).map((q) => q.label + q.color).join(",")}|${(p.highlights ?? []).map((q) => q.code + q.color).join(",")}`;
      const zoomT = Math.max(0, Math.min(1, (camDist - RADIUS * 1.4) / 28));
      material.uniforms.uStarScale.value = 1 - zoomT * 0.5;
      material.uniforms.uStarAlpha.value = 1 - zoomT * 0.45;
      if (key !== lastKey) {
        lastKey = key;
        rebuildMarkers();
      }
      renderer.render(scene, camera);
      updateMarks();
      if (p.keepLabelsIn) flipCutLabels();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", onWheel);
      renderer.dispose();
      allLines?.traverse((n) => {
        const seg = n as THREE.LineSegments;
        seg.geometry?.dispose?.();
        (seg.material as THREE.Material | undefined)?.dispose?.();
      });
      reticle?.group.traverse((n) => {
        const mesh = n as THREE.Mesh;
        mesh.geometry?.dispose?.();
        (mesh.material as THREE.Material | undefined)?.dispose?.();
      });
      geometry.dispose();
      material.dispose();
      raycasterSphere.geometry.dispose();
      (raycasterSphere.material as THREE.Material).dispose();
      // Browsers allow only a few WebGL contexts and drop the oldest one first,
      // so hand this one back now instead of whenever it is garbage collected.
      renderer.forceContextLoss();
      mount.removeChild(el);
      overlay.remove();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
}
