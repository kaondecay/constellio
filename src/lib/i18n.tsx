import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ro";

const STORAGE_KEY = "constellio:lang";

const en = {
  "nav.home": "Home",
  "nav.daily": "Daily Puzzles",
  "nav.resources": "Resources",
  "nav.problems": "Problem bank",
  "nav.contest": "Our contests",
  "nav.news": "ONAA Archive",
  "nav.team": "Meet the team",
  "nav.contact": "Contact",
  "lang.label": "Change language",

  "home.orbit.resources": "Resources",
  "home.orbit.daily": "Daily puzzles",
  "home.orbit.news": "ONAA Archive",
  "home.orbit.contact": "Contact",
  "home.orbit.contest": "Our Contests",
  "home.orbit.problems": "Problem Bank",
  "home.mission.title": "What is Constellio?",
  "home.mission.p1":
    "The astronomy and astrophysics olympiads have gained massive traction in the last years, and there are a lot of students who want to start out, or want to master the world's oldest science. However, online practice problems from past editions are scattered in rigid pdfs on various sites, and while the IOAA Book by Aniket Sule (that compiled IOAAs 2007-2012) served as a great book to many of us, for it's organization of problems by topics, no new dynamic tool has been introduced in the astro olympiads community since.",
  "home.mission.p2":
    "We came up with the solution: Constellio. The first dynamic archive of the world's biggest and most challenging astronomy and astrophysics olympiads and contests! But it doesn't stop there... Our site presents a new and fun way to practice for the observational rounds... through daily minigames! Whether you had fun playing a daily game of worlde, daily chess puzzles, or linkedin games such as zip and queens, Constellio introduces daily challenges for all astronomy enthusiasts, beginners and experts!",
  "home.mission.p3":
    "We cannot bring any major overhaul to the already existing dozens of online guidebooks and materials, but we tried our best compiling some of the best resources that deserve your time.",
  "home.mission.p4":
    "Looking forward, we are planning to introduce a new type of contest, aimed at romanian students, but available to anyone willing to challenge themselves! Pre-ojaa and pre-onaa will serve as training for the county/national olympiads, and will be held online 1-2 weeks in advance. They will have the specific olympiad problem format, and will also be graded by our team. Additionally, we will create an official ranking, but no prizes will be handed out, as we cannot verify the integrity of any participant. The main focus of our contests is to help students practice problem-solving, time management, and to simulate the olympiad subjects.",

  "game.howToPlay": "how to play",
  "game.close": "close",
  "game.difficultyTitle": "Choose puzzle difficulty",
  "game.easy": "Easy",
  "game.hard": "Hard",
  "game.tagline": "Chain constellations along their IAU borders",
  "game.optimalHops": "optimal {n} hops · ",
  "game.yourHops": "your hops",
  "game.placeholder": "Type a constellation…",
  "game.borders": "borders",
  "game.noBorder": "no border",
  "game.forfeit": "Forfeit game",
  "game.hop": "Hop",
  "game.loading": "Loading the sky…",
  "game.err.noMatch": "No constellation matches that name.",
  "game.err.already": "{name} is already in your chain.",
  "game.err.notEasy": "{name} isn't available in Easy mode.",

  "win.forfeited": "Game forfeited",
  "win.optimalPath": "Optimal path",
  "win.complete": "Chain complete",
  "win.hop": "hop",
  "win.hops": "hops",
  "win.ofOptimal": " / {n} optimal",
  "win.notInChain": "Not part of your chain: ",
  "win.youCrossed": "You crossed ",
  "win.solutionIs": "The solution is ",
  "win.optimalWas": "The optimal path was {n} steps; one example is ",
  "win.copy": "Copy result",
  "win.solutionLabel": "Solution",
  "win.optimalLabel": "Optimal",
  "win.hopsShare": "hops",
  "win.optimalShare": "optimal",

  "help.title": "How Constellio works",
  "help.b1": "At the start of every game you will be assigned 2 constellations;",
  "help.b2":
    "The goal of the game is to connect neighboring constellations along their IAU borders until you form a chain between the 2 constellations you were assigned;",
  "help.b3": "At the start of every game you have 10 points;",
  "help.b4":
    "You must try to pass through as little constellations as possible. For every additional constellation in your chain relative to the shortest path, 2 points will be deducted from your score. An additional half a point will be deducted for every unnecessary constellation that you guessed and wasn't part of either your chain or the shortest path;",
  "help.b5": "The puzzle has 2 difficulties:",
  "help.easyName": "EASY",
  "help.easyText":
    "— only uses constellations visible from 45° N latitude, and no required chain may be bigger than 3 steps, not counting the start and end constellations.",
  "help.hardName": "HARD",
  "help.hardText":
    "— all constellations may be used and there is no upper limit for required steps.",
  "help.b6": "A new easy and hard puzzle appears every day at midnight.",
} as const;

export type TKey = keyof typeof en;

const ro: Record<TKey, string> = {
  "nav.home": "Acasă",
  "nav.daily": "Puzzle-urile zilei",
  "nav.resources": "Resurse",
  "nav.problems": "Culegere",
  "nav.contest": "Concursurile noastre",
  "nav.news": "ONAA Archive",
  "nav.team": "Echipa",
  "nav.contact": "Contact",
  "lang.label": "Schimbă limba",

  "home.orbit.resources": "Resurse",
  "home.orbit.daily": "Puzzle-urile zilei",
  "home.orbit.news": "ONAA Archive",
  "home.orbit.contact": "Contact",
  "home.orbit.contest": "Concursurile noastre",
  "home.orbit.problems": "Culegere",
  "home.mission.title": "Ce este Constellio?",
  "home.mission.p1":
    "Olimpiadele de astronomie și astrofizică au căpătat un avânt uriaș în ultimii ani, iar tot mai mulți elevi vor să înceapă sau să stăpânească cea mai veche știință a lumii. Totuși, problemele de antrenament din edițiile trecute sunt împrăștiate în pdf-uri rigide pe diverse site-uri, iar deși cartea IOAA a lui Aniket Sule (care a compilat IOAA 2007-2012) a fost de mare ajutor pentru mulți dintre noi, prin organizarea problemelor pe teme, de atunci nu a mai apărut niciun instrument dinamic nou în comunitatea olimpiadelor de astronomie.",
  "home.mission.p2":
    "Am găsit soluția: Constellio. Prima arhivă dinamică a celor mai mari și mai dificile olimpiade și concursuri de astronomie și astrofizică din lume! Dar nu se oprește aici... Site-ul nostru propune un mod nou și distractiv de a exersa pentru probele observaționale... prin minijocuri zilnice! Fie că te-ai distrat cu o partidă zilnică de wordle, cu puzzle-uri de șah sau cu jocurile de pe LinkedIn precum zip și queens, Constellio aduce provocări zilnice pentru toți pasionații de astronomie, începători sau experți!",
  "home.mission.p3":
    "Nu putem revoluționa zecile de ghiduri și materiale deja existente online, dar ne-am străduit să adunăm câteva dintre cele mai bune resurse care merită timpul tău.",
  "home.mission.p4":
    "Pe viitor, plănuim să introducem un nou tip de concurs, gândit pentru elevii români, dar deschis oricui vrea să se provoace! Pre-OJAA și pre-ONAA vor servi drept antrenament pentru olimpiadele județene și naționale și se vor desfășura online cu 1-2 săptămâni înainte. Vor avea formatul specific de probleme al olimpiadei și vor fi corectate de echipa noastră. În plus, vom realiza un clasament oficial, dar nu se vor acorda premii, pentru că nu putem verifica integritatea participanților. Scopul principal al concursurilor noastre este să ajute elevii să exerseze rezolvarea de probleme, gestionarea timpului și să simuleze subiectele de olimpiadă.",

  "game.howToPlay": "cum se joacă",
  "game.close": "închide",
  "game.difficultyTitle": "Alege dificultatea",
  "game.easy": "Ușor",
  "game.hard": "Greu",
  "game.tagline": "Înlănțuie constelații de-a lungul granițelor IAU",
  "game.optimalHops": "optim {n} pași · ",
  "game.yourHops": "pașii tăi",
  "game.placeholder": "Scrie o constelație…",
  "game.borders": "se învecinează",
  "game.noBorder": "fără graniță",
  "game.forfeit": "Abandonează",
  "game.hop": "Sari",
  "game.loading": "Se încarcă cerul…",
  "game.err.noMatch": "Nicio constelație nu se potrivește cu acest nume.",
  "game.err.already": "{name} este deja în lanțul tău.",
  "game.err.notEasy": "{name} nu este disponibilă în modul Ușor.",

  "win.forfeited": "Joc abandonat",
  "win.optimalPath": "Drum optim",
  "win.complete": "Lanț complet",
  "win.hop": "pas",
  "win.hops": "pași",
  "win.ofOptimal": " / {n} optim",
  "win.notInChain": "Nu fac parte din lanțul tău: ",
  "win.youCrossed": "Ai traversat ",
  "win.solutionIs": "Soluția este ",
  "win.optimalWas": "Drumul optim avea {n} pași; un exemplu este ",
  "win.copy": "Copiază rezultatul",
  "win.solutionLabel": "Soluție",
  "win.optimalLabel": "Optim",
  "win.hopsShare": "pași",
  "win.optimalShare": "optim",

  "help.title": "Cum funcționează Constellio",
  "help.b1": "La începutul fiecărui joc primești 2 constelații;",
  "help.b2":
    "Scopul jocului este să conectezi constelații vecine de-a lungul granițelor lor IAU până formezi un lanț între cele 2 constelații primite;",
  "help.b3": "La începutul fiecărui joc ai 10 puncte;",
  "help.b4":
    "Trebuie să treci prin cât mai puține constelații. Pentru fiecare constelație în plus față de drumul cel mai scurt se scad 2 puncte. Se mai scade o jumătate de punct pentru fiecare constelație inutilă ghicită care nu a făcut parte nici din lanțul tău, nici din drumul cel mai scurt;",
  "help.b5": "Puzzle-ul are 2 dificultăți:",
  "help.easyName": "UȘOR",
  "help.easyText":
    "— folosește doar constelații vizibile de la latitudinea de 45° N, iar lanțul necesar nu poate depăși 3 pași, fără a număra constelațiile de start și de final.",
  "help.hardName": "GREU",
  "help.hardText":
    "— pot fi folosite toate constelațiile și nu există o limită superioară de pași.",
  "help.b6": "Un nou puzzle ușor și unul greu apar în fiecare zi la miezul nopții.",
};

const DICTS: Record<Lang, Record<TKey, string>> = { en, ro };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TKey, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ro" || stored === "en") setLangState(stored);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: TKey, vars?: Record<string, string | number>) => {
      let out = DICTS[lang][key] ?? en[key];
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          out = out.replaceAll(`{${k}}`, String(v));
        }
      }
      return out;
    },
    [lang],
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
