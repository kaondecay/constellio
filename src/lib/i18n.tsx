import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ro";

const STORAGE_KEY = "constellio:lang";

const en = {
  "nav.home": "Home",
  "nav.daily": "Daily Puzzles",
  "nav.resources": "Resources",
  "nav.problems": "Problem bank",
  "nav.contest": "Our contests",
  "nav.news": "Quiz",
  "nav.team": "Meet the team",
  "nav.contact": "Contact",
  "lang.label": "Change language",

  "home.orbit.resources": "Resources",
  "home.orbit.daily": "Daily puzzles",
  "home.orbit.news": "Quiz",
  "home.orbit.contact": "Contact",
  "home.orbit.contest": "Our Contests",
  "home.orbit.problems": "Problem Bank",
  "home.orbit.desc.problems": "Olympiad problems by chapter, with worked solutions",
  "home.orbit.desc.quiz": "Timed multiple-choice drills and a rated quiz",
  "home.orbit.desc.daily": "A new star-hopping and Messier puzzle every day",
  "home.orbit.desc.contest": "Olympiad-style online contests run by our team",
  "home.orbit.desc.resources": "Books and links we recommend, chapter by chapter",
  "home.orbit.desc.contact": "Questions, corrections or ideas? Write to us",
  "home.hero.headline": "A living cosmos of challenges — built to be played.",
  "home.hero.only": "only on",
  "home.hero.ctaProblems": "Explore Problem Bank",
  "home.hero.ctaQuiz": "Start a Quiz",
  "home.hero.ctaGames": "Play Daily Games",
  "home.system.label": "Site map: sections of Constellio orbiting its emblem",
  "home.mission.title": "What is Constellio?",
  "home.web.title": "A constellation of ideas",
  "home.web.n1.title": "A scattered sky",
  "home.web.n1.body":
    "Past olympiad problems sit in rigid PDFs spread across dozens of sites. Students deserve one place to learn from them.",
  "home.web.n2.title": "A living archive",
  "home.web.n2.body":
    "The first dynamic archive of the world's biggest astronomy olympiads, sorted by chapter and difficulty, with worked solutions.",
  "home.web.n2.link": "Browse problems",
  "home.web.n3.title": "Daily observing",
  "home.web.n3.body":
    "Train for the observational rounds the way you'd play Wordle: a new constellation and Messier puzzle every day.",
  "home.web.n3.link": "Play today's puzzles",
  "home.web.n4.title": "Hand-picked reading",
  "home.web.n4.body":
    "Books and online resources for every required topic, chosen so your time goes to the ones worth it.",
  "home.web.n4.link": "See resources",
  "home.web.n5.title": "Practice contests",
  "home.web.n5.body":
    "OJAA-Sim. and ONAA-Sim.: online rounds 1–2 weeks before the olympiad, in the real format, graded by our team if you wish.",
  "home.web.n5.link": "Meet the contests",

  "daily.log": "Sky log",
  "daily.intro": "Two instruments, one fresh sky every midnight UTC. Pick one and start observing.",
  "daily.next": "Next sky in {t}",
  "daily.constellio.kind": "Instrument I · Border hopping",
  "daily.constellio.desc":
    "Connect two given constellations each day using the borders of their neighbours in the sky!",
  "daily.constellio.meta": "Easy & Hard · IAU borders",
  "daily.constellio.cta": "Play Constellio",
  "daily.messier.kind": "Instrument II · Angular distance",
  "daily.messier.desc":
    "Guess today's Messier Object by using the angular distance from the solution to your guesses!",
  "daily.messier.meta": "110 deep-sky objects · degrees to target",
  "daily.messier.cta": "Find today's Messier",

  "res.title": "Resources",
  "res.intro":
    "A friendly, curated starting point for astronomy olympiad study. Start with problems, then dig into the books.",
  "res.entries": "{n} entries",
  "res.newTab": "opens in a new tab",
  "res.s1.title": "Strictly olympiad-related",
  "res.s1.intro":
    "The go-to places for real competition problems: past IOAA, IAO, USAAAO and ONAA papers, plus the legendary collections most Romanian students grow up with.",
  "res.s2.title": "Made for olympiad preparation",
  "res.s2.intro":
    "Curated books and problem sets written specifically to help students prepare for astronomy olympiads.",
  "res.s3.title": "Other useful books",
  "res.s3.intro":
    "Classic undergraduate texts that build the conceptual foundation behind the competition problems.",
  "res.tag.archive": "Archive",
  "res.tag.problems": "Problem book",
  "res.tag.textbook": "Textbook",
  "res.note.astroarena": "IOAA problems 2007–2019 and IAO problems 1996–2021.",
  "res.note.usaaao": "USAAAO problems 2014–2026.",
  "res.note.onaa": "ONAA 2003–2018 and 2021.",
  "res.note.sule": "Covers IOAA 2007–2012.",
  "res.note.surdin": "A great starting point for IAO preparation.",
  "res.note.sandu":
    "County, national, baraj and international problems from most of the last 20 years: the only place to find past Romanian selection baraje.",
  "res.note.romanian": "In Romanian.",
  "res.more.title": "More coming soon",
  "res.more.body":
    "We will keep expanding this list with notes, difficulty tags and direct links. If you have a favourite resource we should include, tell us through the Contact page.",

  "team.title": "Meet the team",
  "team.intro": "The people behind Constellio.",
  "contests.title": "Our contests",
  "contests.intro": "Two simulated astronomy olympiads, hosted by Constellio.",
  "contests.plate": "Plate {n}",
  "contests.when": "When",
  "contests.rounds": "Rounds",
  "contests.tbd": "TBD",
  "contests.logo": "{name} logo",
  "quiz.eyebrow": "Training deck",
  "quiz.title": "Quiz",
  "quiz.intro":
    "Timed practice tests from OJAA and ONAA papers, and a rated quiz that rewards harder questions and faster answers.",
  "quiz.tab.practice": "Practice test",
  "quiz.tab.rated": "Rated quiz",
  "quiz.signedIn": "Signed in",
  "quiz.error": "Something went wrong.",
  "auth.title.in": "Sign in",
  "auth.title.up": "Create an account",
  "auth.title.reset": "Reset your password",
  "auth.title.set": "Set a new password",
  "auth.lead": "Sign in to play. Everyone starts at a rating of 1000.",
  "auth.resetLead": "Enter your email and we'll send a link to set a new password.",
  "auth.setLead": "Choose a new password for your account.",
  "auth.email": "Email",
  "auth.password": "Password",
  "auth.newPassword": "New password",
  "auth.signIn": "Sign in",
  "auth.signUp": "Create account",
  "auth.sendReset": "Send reset link",
  "auth.save": "Save password",
  "auth.or": "or",
  "auth.google": "Continue with Google",
  "auth.toUp": "No account? Create one",
  "auth.toIn": "Have an account? Sign in",
  "auth.forgot": "Forgot password?",
  "auth.signOut": "Sign out",
  "auth.resetSent": "If that email has an account, a link to set a new password is on its way.",
  "auth.wrong":
    "Wrong email or password. If you first signed up with Google, or never confirmed your email, use “Forgot password?” to set one.",
  "auth.exists":
    "This email already has an account (perhaps through Google). Sign in, or use “Forgot password?” to set a password.",
  "auth.confirm": "Check your email and click the confirmation link, then sign in here.",
  "auth.googleLocal":
    "Google sign-in only works on the published or Lovable preview site. On localhost, use email and password.",
  "rated.mode.all": "Both",
  "rated.mode.gk": "General knowledge",
  "rated.mode.sp": "Short problems",
  "rated.cat.sp": "Short problem",
  "rated.category": "Category",
  "rated.yourRating": "Your rating",
  "rated.rating": "Rating {n}",
  "rated.tryAgain": "Try again",
  "rated.loading": "Loading…",
  "rated.empty": "No questions in this category yet.",
  "rated.correct": "Correct!",
  "rated.wrong": "Not quite.",
  "rated.delta": "You {you} · question {q}",
  "rated.next": "Next question",
  "rated.unavailable.title": "The rated quiz isn't available in local development.",
  "rated.unavailable.body":
    "Ratings are read and saved with the backend's service role key, which isn't in your local .env. Practice tests work locally; play the rated quiz on the published site, or add SUPABASE_SERVICE_ROLE_KEY to .env.local if you have it.",
  "pt.lead":
    "An unrated test of multiple-choice questions from OJAA and ONAA papers. Answer at your own pace; you see your score and every solution at the end.",
  "pt.contest": "Contest",
  "pt.all": "All",
  "pt.chapter": "Chapter",
  "pt.allChapters": "All chapters",
  "pt.difficulty": "Difficulty",
  "pt.mixed": "Mixed",
  "pt.questions": "Questions",
  "pt.timer": "Timer",
  "pt.untimed": "Untimed",
  "pt.minutes": "{n} min",
  "pt.custom": "Custom",
  "pt.customLabel": "Custom time limit in minutes",
  "pt.minUnit": "min",
  "pt.customInvalid": "1–{max} whole minutes",
  "pt.matching": "Matching",
  "pt.counting": "Counting questions…",
  "pt.none": "No questions match these filters.",
  "pt.testSize": "Test size: {n}",
  "pt.start": "Start test · {n}",
  "pt.preparing": "Preparing…",
  "pt.loadError": "Could not load questions.",
  "pt.questionOf": "Question {i} / {n}",
  "pt.answered": "{n} answered",
  "pt.timeLeft": "Time left",
  "pt.timeElapsed": "Time elapsed",
  "pt.prev": "Previous",
  "pt.next": "Next",
  "pt.quit": "Quit test",
  "pt.quitConfirm": "Leave this test? Your answers will be lost.",
  "pt.submit": "Submit test",
  "pt.submitConfirm": "Submit with {n} unanswered?",
  "pt.submitError": "Could not submit the test.",
  "pt.score": "Score",
  "pt.timeTaken": "Time taken",
  "pt.of": "of {t}",
  "pt.timedOut": "time ran out",
  "pt.unanswered": "Unanswered",
  "pt.byChapter": "By chapter",
  "pt.retry": "New test, same settings",
  "pt.change": "Change settings",
  "pt.breakdown": "Breakdown",
  "pt.showAll": "Show all solutions",
  "pt.hideAll": "Hide all solutions",
  "pt.correct": "Correct",
  "pt.wrong": "Wrong",
  "pt.yourAnswer": "your answer",
  "pt.notAnswered": "Not answered. Correct answer: {a}.",
  "pt.showSolution": "Show solution",
  "pt.hideSolution": "Hide solution",
  "pt.noSolution": "No worked solution for this question yet.",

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
  "nav.news": "Quiz",
  "nav.team": "Echipa",
  "nav.contact": "Contact",
  "lang.label": "Schimbă limba",

  "home.orbit.resources": "Resurse",
  "home.orbit.daily": "Puzzle-urile zilei",
  "home.orbit.news": "Quiz",
  "home.orbit.contact": "Contact",
  "home.orbit.contest": "Concursurile noastre",
  "home.orbit.problems": "Culegere",
  "home.orbit.desc.problems": "Probleme de olimpiadă pe capitole, cu soluții complete",
  "home.orbit.desc.quiz": "Teste grilă cronometrate și un quiz cu rating",
  "home.orbit.desc.daily": "Un nou puzzle cu constelații și obiecte Messier zilnic",
  "home.orbit.desc.contest": "Concursuri online în stilul olimpiadelor, organizate de noi",
  "home.orbit.desc.resources": "Cărți și resurse recomandate, pe capitole",
  "home.orbit.desc.contact": "Întrebări, corecturi sau idei? Scrie-ne",
  "home.hero.headline": "Un cosmos viu de provocări — creat să fie jucat.",
  "home.hero.only": "doar pe",
  "home.hero.ctaProblems": "Explorează culegerea",
  "home.hero.ctaQuiz": "Începe un quiz",
  "home.hero.ctaGames": "Jocuri zilnice",
  "home.system.label": "Harta site-ului: secțiunile Constellio pe orbită în jurul emblemei",
  "home.mission.title": "Ce este Constellio?",
  "home.web.title": "O constelație de idei",
  "home.web.n1.title": "Un cer împrăștiat",
  "home.web.n1.body":
    "Problemele din edițiile trecute stau în pdf-uri rigide, risipite pe zeci de site-uri. Elevii merită un singur loc din care să învețe.",
  "home.web.n2.title": "O arhivă vie",
  "home.web.n2.body":
    "Prima arhivă dinamică a celor mai mari olimpiade de astronomie din lume, pe capitole și dificultăți, cu soluții complete.",
  "home.web.n2.link": "Vezi problemele",
  "home.web.n3.title": "Observații zilnice",
  "home.web.n3.body":
    "Antrenează-te pentru probele observaționale cum ai juca Wordle: un nou puzzle cu constelații și obiecte Messier în fiecare zi.",
  "home.web.n3.link": "Joacă puzzle-urile de azi",
  "home.web.n4.title": "Lecturi alese",
  "home.web.n4.body":
    "Cărți și resurse online pentru fiecare temă cerută, alese ca timpul tău să meargă spre cele care merită.",
  "home.web.n4.link": "Vezi resursele",
  "home.web.n5.title": "Concursuri de antrenament",
  "home.web.n5.body":
    "OJAA-Sim. și ONAA-Sim.: runde online cu 1–2 săptămâni înainte de olimpiadă, în formatul real, corectate de echipa noastră dacă vrei.",
  "home.web.n5.link": "Vezi concursurile",

  "daily.log": "Jurnal de observație",
  "daily.intro":
    "Două instrumente, un cer nou la fiecare miezul nopții UTC. Alege unul și începe observația.",
  "daily.next": "Cerul următor în {t}",
  "daily.constellio.kind": "Instrumentul I · Salturi peste granițe",
  "daily.constellio.desc":
    "Conectează în fiecare zi două constelații date, trecând prin vecinele lor de pe cer!",
  "daily.constellio.meta": "Ușor și Greu · granițe IAU",
  "daily.constellio.cta": "Joacă Constellio",
  "daily.messier.kind": "Instrumentul II · Distanță unghiulară",
  "daily.messier.desc":
    "Ghicește obiectul Messier al zilei folosind distanța unghiulară dintre soluție și încercările tale!",
  "daily.messier.meta": "110 obiecte de cer adânc · grade până la țintă",
  "daily.messier.cta": "Găsește obiectul Messier de azi",

  "res.title": "Resurse",
  "res.intro":
    "Un punct de plecare prietenos pentru studiul olimpiadelor de astronomie. Începe cu problemele, apoi aprofundează cărțile.",
  "res.entries": "{n} intrări",
  "res.newTab": "se deschide într-o filă nouă",
  "res.s1.title": "Strict pentru olimpiadă",
  "res.s1.intro":
    "Locurile de bază pentru probleme reale de concurs: subiecte IOAA, IAO, USAAAO și ONAA din anii trecuți, plus culegerile legendare cu care cresc majoritatea elevilor din România.",
  "res.s2.title": "Create pentru pregătirea de olimpiadă",
  "res.s2.intro":
    "Cărți și culegeri scrise special pentru a-i ajuta pe elevi să se pregătească pentru olimpiadele de astronomie.",
  "res.s3.title": "Alte cărți utile",
  "res.s3.intro":
    "Manuale universitare clasice care construiesc fundamentul conceptual din spatele problemelor de concurs.",
  "res.tag.archive": "Arhivă",
  "res.tag.problems": "Culegere",
  "res.tag.textbook": "Manual",
  "res.note.astroarena": "Probleme IOAA 2007–2019 și IAO 1996–2021.",
  "res.note.usaaao": "Probleme USAAAO 2014–2026.",
  "res.note.onaa": "ONAA 2003–2018 și 2021.",
  "res.note.sule": "Acoperă IOAA 2007–2012.",
  "res.note.surdin": "Un punct de plecare excelent pentru pregătirea IAO.",
  "res.note.sandu":
    "Probleme de la județeană, națională, baraj și internațional din majoritatea ultimilor 20 de ani: singurul loc unde găsești barajele de selecție din trecut.",
  "res.note.romanian": "În limba română.",
  "res.more.title": "Urmează mai multe",
  "res.more.body":
    "Vom extinde lista cu note, etichete de dificultate și linkuri directe. Dacă ai o resursă preferată pe care ar trebui s-o includem, spune-ne prin pagina de Contact.",

  "team.title": "Cunoaște echipa",
  "team.intro": "Oamenii din spatele Constellio.",
  "contests.title": "Concursurile noastre",
  "contests.intro": "Două olimpiade de astronomie simulate, găzduite de Constellio.",
  "contests.plate": "Planșa {n}",
  "contests.when": "Când",
  "contests.rounds": "Probe",
  "contests.tbd": "De stabilit",
  "contests.logo": "Logo {name}",
  "quiz.eyebrow": "Puntea de antrenament",
  "quiz.title": "Quiz",
  "quiz.intro":
    "Teste de antrenament cronometrate din subiectele OJAA și ONAA, plus un quiz cu rating care răsplătește întrebările grele și răspunsurile rapide.",
  "quiz.tab.practice": "Test de antrenament",
  "quiz.tab.rated": "Quiz cu rating",
  "quiz.signedIn": "Conectat",
  "quiz.error": "Ceva n-a mers bine.",
  "auth.title.in": "Autentificare",
  "auth.title.up": "Creează un cont",
  "auth.title.reset": "Resetează parola",
  "auth.title.set": "Setează o parolă nouă",
  "auth.lead": "Autentifică-te ca să joci. Toată lumea pornește de la un rating de 1000.",
  "auth.resetLead": "Scrie-ți emailul și îți trimitem un link pentru a seta o parolă nouă.",
  "auth.setLead": "Alege o parolă nouă pentru contul tău.",
  "auth.email": "Email",
  "auth.password": "Parolă",
  "auth.newPassword": "Parolă nouă",
  "auth.signIn": "Autentifică-te",
  "auth.signUp": "Creează contul",
  "auth.sendReset": "Trimite linkul de resetare",
  "auth.save": "Salvează parola",
  "auth.or": "sau",
  "auth.google": "Continuă cu Google",
  "auth.toUp": "Nu ai cont? Creează unul",
  "auth.toIn": "Ai deja cont? Autentifică-te",
  "auth.forgot": "Ai uitat parola?",
  "auth.signOut": "Deconectare",
  "auth.resetSent":
    "Dacă există un cont cu acest email, îți trimitem un link pentru o parolă nouă.",
  "auth.wrong":
    "Email sau parolă greșită. Dacă te-ai înscris prin Google sau nu ți-ai confirmat emailul, folosește „Ai uitat parola?” ca să setezi una.",
  "auth.exists":
    "Acest email are deja un cont (poate prin Google). Autentifică-te sau folosește „Ai uitat parola?” ca să setezi o parolă.",
  "auth.confirm": "Verifică-ți emailul și apasă pe linkul de confirmare, apoi autentifică-te aici.",
  "auth.googleLocal":
    "Autentificarea cu Google funcționează doar pe site-ul publicat sau în previzualizarea Lovable. Pe localhost, folosește email și parolă.",
  "rated.mode.all": "Ambele",
  "rated.mode.gk": "Cultură generală",
  "rated.mode.sp": "Probleme scurte",
  "rated.cat.sp": "Problemă scurtă",
  "rated.category": "Categorie",
  "rated.yourRating": "Ratingul tău",
  "rated.rating": "Rating {n}",
  "rated.tryAgain": "Încearcă din nou",
  "rated.loading": "Se încarcă…",
  "rated.empty": "Încă nu există întrebări în această categorie.",
  "rated.correct": "Corect!",
  "rated.wrong": "Nu chiar.",
  "rated.delta": "Tu {you} · întrebarea {q}",
  "rated.next": "Următoarea întrebare",
  "rated.unavailable.title": "Quizul cu rating nu este disponibil în dezvoltarea locală.",
  "rated.unavailable.body":
    "Ratingurile sunt citite și salvate cu cheia de serviciu a backendului, care nu se află în .env-ul tău local. Testele de antrenament merg local; joacă quizul cu rating pe site-ul publicat sau adaugă SUPABASE_SERVICE_ROLE_KEY în .env.local dacă o ai.",
  "pt.lead":
    "Un test fără rating cu întrebări grilă din subiectele OJAA și ONAA. Răspunde în ritmul tău; la final vezi scorul și toate soluțiile.",
  "pt.contest": "Concurs",
  "pt.all": "Toate",
  "pt.chapter": "Capitol",
  "pt.allChapters": "Toate capitolele",
  "pt.difficulty": "Dificultate",
  "pt.mixed": "Mixt",
  "pt.questions": "Întrebări",
  "pt.timer": "Timp",
  "pt.untimed": "Fără limită",
  "pt.minutes": "{n} min",
  "pt.custom": "Personalizat",
  "pt.customLabel": "Limită de timp personalizată, în minute",
  "pt.minUnit": "min",
  "pt.customInvalid": "1–{max} minute întregi",
  "pt.matching": "Potrivite",
  "pt.counting": "Se numără întrebările…",
  "pt.none": "Nicio întrebare nu se potrivește filtrelor.",
  "pt.testSize": "Mărimea testului: {n}",
  "pt.start": "Începe testul · {n}",
  "pt.preparing": "Se pregătește…",
  "pt.loadError": "Nu s-au putut încărca întrebările.",
  "pt.questionOf": "Întrebarea {i} / {n}",
  "pt.answered": "{n} răspunse",
  "pt.timeLeft": "Timp rămas",
  "pt.timeElapsed": "Timp scurs",
  "pt.prev": "Înapoi",
  "pt.next": "Înainte",
  "pt.quit": "Renunță la test",
  "pt.quitConfirm": "Părăsești testul? Răspunsurile se vor pierde.",
  "pt.submit": "Predă testul",
  "pt.submitConfirm": "Predai cu {n} fără răspuns?",
  "pt.submitError": "Testul nu a putut fi trimis.",
  "pt.score": "Scor",
  "pt.timeTaken": "Timp folosit",
  "pt.of": "din {t}",
  "pt.timedOut": "timpul a expirat",
  "pt.unanswered": "Fără răspuns",
  "pt.byChapter": "Pe capitole",
  "pt.retry": "Test nou, aceleași setări",
  "pt.change": "Schimbă setările",
  "pt.breakdown": "Detalii",
  "pt.showAll": "Arată toate soluțiile",
  "pt.hideAll": "Ascunde toate soluțiile",
  "pt.correct": "Corect",
  "pt.wrong": "Greșit",
  "pt.yourAnswer": "răspunsul tău",
  "pt.notAnswered": "Fără răspuns. Răspunsul corect: {a}.",
  "pt.showSolution": "Arată soluția",
  "pt.hideSolution": "Ascunde soluția",
  "pt.noSolution": "Încă nu există o soluție pentru această întrebare.",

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

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
