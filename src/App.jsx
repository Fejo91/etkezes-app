import React, { useMemo, useState } from "react";

/**
 * v1.8 – „Saccolt teáskanál” kijelzés a bevásárlólistában
 * - A kosár listában a grammos tételeknél (pl. Méz, Fahéj, Olívaolaj) megjelenik: ≈ X tk
 * - Megmarad: 2 elkészítési mód (modal) + hozzávalók + szavatosság badge + kosár normalizálás
 */

const MEALS = ["Reggeli", "Tízórai", "Ebéd", "Uzsonna", "Vacsora"];
const DAYS = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];

// ===== Menük a kártyán (rövid leírás) =====
const MENU = {
  Reggeli: {
    "Hétfő": [
      "Zabkása (60 g zabpehely + 1 adag whey + 1 banán, fahéj)",
      "Multivitamin + D3 + Omega-3",
    ],
    "Kedd": [
      "3 tojás (2 egész + 1 fehérje) omlett spenóttal és paprikával",
      "1 szelet teljes kiőrlésű kenyér",
    ],
    "Szerda": [
      "Cottage cheese (200 g) + paradicsom, uborka",
      "2 puffasztott rizsszelet vagy abonett",
    ],
    "Csütörtök": [
      "Protein shake (1 adag whey + mandulatej)",
      "1 marék mandula + 1 alma",
    ],
    "Péntek": [
      "Görög joghurt (200 g) + 40 g zabpehely + 1 marék bogyós gyümölcs",
      "1 teáskanál méz",
    ],
    "Szombat": [
      "Túrókrém (250 g túró + 1 adag whey + fahéj)",
      "1 szelet teljes kiőrlésű pirítós",
    ],
    "Vasárnap": [
      "Tojásrántotta (3 tojás)",
      "Avokádó szeletek + 1 szelet teljes kiőrlésű kenyér",
    ],
  },
  Tízórai: {
    "Hétfő": [
      "Cottage cheese (200 g) + paprika + uborka",
      "1 szelet teljes kiőrlésű kenyér",
    ],
    "Kedd": ["2 főtt tojás + 1 alma", "2 puffasztott rizsszelet"],
    "Szerda": [
      "Pulykasonka (100 g) zöldséghasábokkal (répa, uborka, paprika)",
      "1 szelet teljes kiőrlésű kenyér",
    ],
    "Csütörtök": [
      "Kefir (200 ml) + 30 g zabpehely + fahéj",
      "1 kisebb banán",
    ],
    "Péntek": [
      "Görög joghurt (150 g) + 1 marék dió/mandula",
      "1 kisebb körte",
    ],
    "Szombat": ["Rizskeksz (3 db) + mogyoróvaj (20 g)", "1 banán szeletekre vágva rá"],
    "Vasárnap": [
      "Avokádós pirítós (½ avokádó + 1 szelet teljes kiőrlésű kenyér)",
      "1 főtt tojás",
    ],
  },
  Ebéd: {
    "Hétfő": [
      "Grillezett csirkemell (200 g) + barna rizs (100 g szárazon)",
      "Párolt brokkoli + répa (200 g) + 1 ek olívaolaj",
    ],
    "Kedd": [
      "Pulykamell (200 g) + sült édesburgonya (200 g) + párolt zöldbab (150 g)",
    ],
    "Szerda": [
      "Lazacfilé (150–180 g) + sült édesburgonya (150 g) + grillezett zöldség (cukkini, padlizsán, paprika)",
    ],
    "Csütörtök": [
      "Marhahús (200 g steak/pörkölt) + bulgur (80 g szárazon) + párolt karfiol + gomba (200 g)",
    ],
    "Péntek": [
      "Tonhalsaláta (tonhal vízben + saláta, paradicsom, uborka, hagyma) + 1 főtt tojás + 1 szelet TK kenyér/pita",
    ],
    "Szombat": [
      "Csirkemell (200 g, fűszeresen sütve) + basmati rizs (80 g szárazon) + párolt zöldborsó+répa (200 g)",
    ],
    "Vasárnap": [
      "Pulykafasírt (200 g darált pulyka) + köles (80 g szárazon) + párolt vegyes zöldség (brokkoli, karfiol, cukkini)",
    ],
  },
  Uzsonna: {
    "Hétfő": [
      "Túró-gyümölcsös pohárkrém (150 g túró + bogyós + 1 tk méz) + 5–6 szem dió/mandula",
    ],
    "Kedd": ["Protein shake (30 g whey) + 1 banán – fahéjjal"],
    "Szerda": ["2 abonett + 100 g cottage cheese + uborka/retkek"],
    "Csütörtök": [
      "Görög joghurt (200 g, natúr) + 2 ek granola + 1 marék áfonya",
    ],
    "Péntek": ["2 főtt tojás + paprika és uborka hasábok"],
    "Szombat": [
      "Zöld smoothie (spenót + ½ banán + ½ alma + citromlé + víz) + 1 szelet TK pirítós avokádóval",
    ],
    "Vasárnap": ["Rizskeksz (2 db) + 1 ek mogyoróvaj + banánkarikák"],
  },
  Vacsora: {
    "Hétfő": [
      "Grillezett csirkemell (180 g) + párolt brokkoli + répa (200 g) + 1 szelet TK kenyér",
    ],
    "Kedd": [
      "Tonhalsaláta (tonhal + uborka + paradicsom + lilahagyma) + 1 főtt tojás",
    ],
    "Szerda": [
      "Tojásrántotta (3 tojás) + avokádó szeletek + 1 szelet TK kenyér",
    ],
    "Csütörtök": [
      "Pulykamell csíkok (180 g) + párolt zöldbab+répa (200 g) + 1 tk olívaolaj",
    ],
    "Péntek": [
      "Túrókrém (200 g túró + 1 tk méz + fahéj) + 1 szelet TK pirítós",
    ],
    "Szombat": [
      "Lazacfilé (150 g) + párolt spenót + citromlé + 1 főtt burgonya (150 g)",
    ],
    "Vasárnap": [
      "Csirkemellsonka (100 g) + Cottage cheese (150 g) + friss zöldségtál",
    ],
  },
};

// ===== 2 elkészítési mód (változatlan a régebbihez képest) =====
const PREP_REGGELI = {
  "Hétfő": {
    title: "Zabkása (60 g zab + whey + 1 banán, fahéj)",
    methods: [
      "Klasszikus főzött: 200 ml víz/tejben főzd a zabot, a végén keverd bele a fehérjeport. Banán rá, fahéj a tetejére.",
      "Overnight oats: este keverd össze a zabot, fehérjeport, banánt, kevés fahéjat tejjel/joghurttal; reggelig hűtő.",
    ],
  },
  "Kedd": {
    title: "Omlett (2 egész + 1 fehérje) + spenót, paprika + 1 szelet TK kenyér",
    methods: [
      "Serpenyős: tojást felver, só-bors, aprított spenót+paprika, serpenyőben megsüt.",
      "Tojásmuffin: keverék muffin formába, 180°C 15–20 perc – előre készíthető.",
    ],
  },
  "Szerda": {
    title: "Cottage cheese (200 g) + paradicsom, uborka + 2 puffasztott rizsszelet",
    methods: [
      "Sós: cottage + só, bors, aprított zöldség; kend a rizsszeletre/abonettre.",
      "Édes: cottage + édesítő/méz + kevés fahéj/vanília; mellé gyümölcs.",
    ],
  },
  "Csütörtök": {
    title: "Protein shake (whey + mandulatej) + mandula + alma",
    methods: [
      "Shake: whey + 250 ml mandulatej shakerben; az almát és mandulát külön eszed.",
      "Smoothie: whey + mandulatej + alma + fahéj + jég turmixban; tetejére mandula ropogósnak.",
    ],
  },
  "Péntek": {
    title: "Görög joghurt + 40 g zabpehely + bogyós + 1 tk méz",
    methods: [
      "Klasszikus tál: joghurtra zab, gyümölcs, majd méz.",
      "Parfait: rétegek – joghurt → zab → gyümölcs → joghurt → gyümölcs; tetejére kevés méz.",
    ],
  },
  "Szombat": {
    title: "Túrókrém (250 g túró + whey + fahéj) + 1 szelet TK pirítós",
    methods: [
      "Krémes: túró + whey + kevés víz/joghurt simára; kend a pirítósra, fahéj a tetejére.",
      "Desszert pohár: túrókrém rétegezve puffasztott rizzsel/zabkeksszel; fahéj a tetején.",
    ],
  },
  "Vasárnap": {
    title: "Tojásrántotta (3 tojás) + avokádó + 1 szelet TK kenyér",
    methods: [
      "Serpenyős rántotta: tojást felverve kevés olajon megsüt; mellé avokádó és kenyér.",
      "Avokádós-toast: avokádó villával törve, só+citromlé, pirítósra kenve; rá rántotta vagy tükörtojás.",
    ],
  },
};

const PREP_TIZORAI = {
  "Hétfő": {
    title: "Cottage cheese (200 g) + paprika + uborka + 1 szelet TK kenyér",
    methods: [
      "Klasszikus szendvics: cottage-t kend a kenyérre, mellé paprika, uborka szeletek.",
      "Zöldséges krém: cottage kevés sóval, fokhagymával turmixolva; krémként a kenyérre.",
    ],
  },
  "Kedd": {
    title: "2 főtt tojás + 1 alma + 2 puffasztott rizsszelet",
    methods: [
      "Klasszikus: tojás külön, alma mellé, rizsszelet simán.",
      "Tojáskrémes rizsszelet: főtt tojás kevés mustárral/joghurttal; kend a rizsre, alma külön.",
    ],
  },
  "Szerda": {
    title: "Pulykasonka (100 g) zöldséghasábokkal + 1 szelet TK kenyér",
    methods: [
      "Hidegtál: szeletelt sonka, répa/uborka/paprika hasábokkal, kenyér külön.",
      "Wrap-szerű: sonkaszeletekbe tekerd a zöldséghasábokat; a kenyeret külön fogyaszd.",
    ],
  },
  "Csütörtök": {
    title: "Kefir (200 ml) + 30 g zabpehely + fahéj + 1 kisebb banán",
    methods: [
      "Ital: kefir+zab+fahéj+banánkarika összekeverve; pohárból (kanállal).",
      "Smoothie: kefir+banán+zab+fahéj turmixban; sűrű, iható verzió.",
    ],
  },
  "Péntek": {
    title: "Görög joghurt (150 g) + 1 marék dió/mandula + 1 körte",
    methods: [
      "Tál: joghurtra szórd a diót/mandulát; a körte külön.",
      "Réteges: pohárban joghurt → körtedarabok → dió/mandula → joghurt.",
    ],
  },
  "Szombat": {
    title: "Rizskeksz (3 db) + mogyoróvaj (20 g) + banán szeletek",
    methods: [
      "Klasszikus: mogyoróvaj a rizskekszre, rá banánszeletek.",
      "Mini szendvics: két rizskeksz közé mogyoróvaj + banán – ropogós.",
    ],
  },
  "Vasárnap": {
    title: "Avokádós pirítós (½ avokádó + 1 szelet TK kenyér) + 1 főtt tojás",
    methods: [
      "Klasszikus: pirítósra avokádó; mellé a főtt tojás külön.",
      "Avokádós-tojásos toast: avokádót törd össze, kend a pirítósra; rá karikázott főtt tojás.",
    ],
  },
};

const PREP_EBED = {
  "Hétfő": {
    title:
      "Grillezett csirkemell (200 g) + barna rizs (100 g szárazon) + párolt brokkoli+répa (200 g) + 1 ek olívaolaj",
    methods: [
      "Klasszikus: csirkemell só-bors-fokhagyma, serpenyő/grill; rizs főzve; zöldség párolva.",
      "Wokos: kockázott csirke wokban kevés olajon; hozzá brokkoli, répa, főtt rizs – együtt átforgatva.",
    ],
  },
  "Kedd": {
    title: "Pulykamell (200 g) + sült édesburgonya (200 g) + párolt zöldbab (150 g)",
    methods: [
      "Klasszikus: pulykamell sütő/serpenyő, édesburgonya hasábok sütőben, zöldbab párolva.",
      "Tál stílus: pulykát csíkokra vágva serpenyőben; édesburgonya püré; mellé párolt zöldbab – fitness bowl.",
    ],
  },
  "Szerda": {
    title:
      "Lazacfilé (150–180 g) + sült édesburgonya (150 g) + grillezett zöldség (cukkini, padlizsán, paprika)",
    methods: [
      "Klasszikus: lazac só+csepp citrom+kevés olaj, serpenyő; édesburgonya sütve; zöldség grillen.",
      "Alufóliás: lazac, édesburgonya, zöldségek egy tepsiben, fóliába csomagolva együtt sül – szaftos, egyszerű.",
    ],
  },
  "Csütörtök": {
    title:
      "Marhahús (200 g steak/pörkölt) + bulgur (80 g szárazon) + párolt karfiol + gomba (200 g)",
    methods: [
      "Steak: marhahús serpenyőben/grillen; bulgur főzve; karfiol és gomba párolva.",
      "Pörkölt: marha kockázva pörköltnek; bulgur köret; mellé párolt karfiol és gomba.",
    ],
  },
  "Péntek": {
    title:
      "Tonhalsaláta (1 konzerv tonhal + saláta, paradicsom, uborka, hagyma) + 1 főtt tojás + 1 szelet TK kenyér/pita",
    methods: [
      "Klasszikus saláta: tonhal friss zöldségekkel; mellé főtt tojás, kenyér.",
      "Wrap: tonhal+zöldségek teljes kiőrlésű tortillában/pitában; a főtt tojás külön.",
    ],
  },
  "Szombat": {
    title:
      "Csirkemell (200 g, fűszeresen sütve) + basmati rizs (80 g szárazon) + párolt zöldborsó+répa (200 g)",
    methods: [
      "Klasszikus: csirke serpenyő/grill; rizs főzve; zöldborsó+répa párolva.",
      "Rizottó: főtt rizshez hozzákevered a párolt borsót+répát és a kockázott sült csirkét – átforgatva.",
    ],
  },
  "Vasárnap": {
    title:
      "Pulykafasírt (200 g darált pulyka) + köles (80 g szárazon) + párolt vegyes zöldség (brokkoli, karfiol, cukkini)",
    methods: [
      "Klasszikus: fasírt darált pulykából (kevés zsemlemorzsa/zab, tojás, fűszerek); köles főzve; zöldség párolva.",
      "Tepsis: fasírt helyett fűszeres darált pulyka tepsiben „pogácsa” stílusban; mellé köles és zöldség.",
    ],
  },
};

const PREP_UZSONNA = {
  "Hétfő": {
    title:
      "Túró-gyümölcsös pohárkrém (150 g túró + bogyós + 1 tk méz) + 5–6 szem dió/mandula",
    methods: [
      "Klasszikus pohárkrém: túrót keverd a mézzel, rétegezd gyümölccsel, tetejére dió/mandula.",
      "Turmix verzió: túró+gyümölcs+méz turmixolva – krémes smoothie; dió/mandula mellé ropogtatni.",
    ],
  },
  "Kedd": {
    title: "Protein shake (30 g whey + 1 banán, fahéjjal)",
    methods: [
      "Shake: fehérje vízzel/tejjel, banán külön; fahéj a shake tetejére.",
      "Smoothie: whey + banán + (mandula)tej + jég – turmixban krémes, hideg ital.",
    ],
  },
  "Szerda": {
    title: "2 abonett + 100 g cottage cheese + uborka/retkek",
    methods: [
      "Szendvics: abonettet kend meg cottage cheese-szel, rá uborka/retkek karikák.",
      "Krémsaláta: cottage apróra vágott ubival/retkekkel keverve; az abonett mellé ropogtatni.",
    ],
  },
  "Csütörtök": {
    title: "Görög joghurt (200 g, natúr) + 2 ek granola + 1 marék áfonya",
    methods: [
      "Tál: joghurtra granola, tetejére áfonya.",
      "Parfait: rétegek – joghurt → granola → áfonya (ismételve).",
    ],
  },
  "Péntek": {
    title: "2 főtt tojás + paprika és uborka hasábok",
    methods: [
      "Klasszikus: tojás külön, mellé zöldséghasábok.",
      "Tojáskrémes mártogatós: tojás villával + kevés mustár/joghurt; zöldségekkel mártogatva.",
    ],
  },
  "Szombat": {
    title:
      "Zöld smoothie (spenót + ½ banán + ½ alma + citromlé + víz) + 1 szelet TK pirítós avokádóval",
    methods: [
      "Klasszikus: smoothie külön; pirítós avokádóval.",
      "Szendvicses: avokádós pirítósra kevés csíra vagy rukola; smoothie változatlan.",
    ],
  },
  "Vasárnap": {
    title: "Rizskeksz (2 db) + 1 ek mogyoróvaj + banánkarikák",
    methods: [
      "Klasszikus: rizskekszre mogyoróvaj, rá banánkarikák.",
      "Mini szendvics: két rizskeksz közé mogyoróvaj + banán – ropogós.",
    ],
  },
};

const PREP_VACSORA = {
  "Hétfő": {
    title:
      "Grillezett csirkemell (180 g) + párolt brokkoli+répa (200 g) + 1 szelet TK kenyér",
    methods: [
      "Klasszikus: csirkemell serpenyőben vagy grillen, zöldségek párolva, kenyér külön.",
      "Wokos: csirkét csíkokra vágva wokban zöldségekkel átforgatva; a kenyeret pirítva mellé.",
    ],
  },
  "Kedd": {
    title:
      "Tonhalsaláta (tonhal + uborka + paradicsom + lilahagyma) + 1 főtt tojás",
    methods: [
      "Klasszikus saláta: tonhal a zöldségekkel keverve, mellé főtt tojás.",
      "Töltött pita: tonhalas salátát pitába/TK kenyérbe töltve; főtt tojás szeletek külön.",
    ],
  },
  "Szerda": {
    title: "Tojásrántotta (3 tojás) + avokádó szeletek + 1 szelet TK kenyér",
    methods: [
      "Klasszikus: tojásrántotta serpenyőben; mellé avokádó és kenyér.",
      "Avokádós toast: avokádó pépesítve a pirítósra; rá a tojás (rántotta/tükör).",
    ],
  },
  "Csütörtök": {
    title:
      "Pulykamell csíkok (180 g) + párolt zöldbab+répa (200 g) + 1 tk olívaolaj",
    methods: [
      "Serpenyős: pulykacsíkok olajon sütve; mellé párolt zöldbab+répa.",
      "Tál verzió: pulykacsíkokat wokban átforgatod a párolt zöldségekkel; olívaolajat a végén rá.",
    ],
  },
  "Péntek": {
    title: "Túrókrém (200 g túró + 1 tk méz + fahéj) + 1 szelet TK pirítós",
    methods: [
      "Klasszikus krém: túrót mézzel, fahéjjal elkeverve; kend a pirítósra.",
      "Desszertes: túró+méz+fahéj pohárban; a pirítóst külön fogyasztva.",
    ],
  },
  "Szombat": {
    title:
      "Lazacfilé (150 g) + párolt spenót + citromlé + 1 főtt burgonya (150 g)",
    methods: [
      "Klasszikus: lazac serpenyőben/sütőben; mellé párolt spenót és főtt krumpli.",
      "Tepsis: lazac, spenót és krumpli együtt tepsiben kevés olajjal; citromlével meglocsolva.",
    ],
  },
  "Vasárnap": {
    title:
      "Csirkemellsonka (100 g) + cottage cheese (150 g) + friss zöldségtál",
    methods: [
      "Hidegtál: csirkemellsonka és cottage külön tálban; mellé friss zöldségek.",
      "Szendvicses: sonka + cottage TK kenyérre kenve; zöldségek szeletelve mellé.",
    ],
  },
};

// ===== Helyes egységek + konverziók a kosárhoz =====
const U = { G: "g", ML: "ml", DB: "db", TK: "tk", EK: "ek", SZELET: "szelet" };
const asQty = (qty, unit) => ({ qty, unit });

const CONVERT_RULES = {
  "Fahéj": { from: U.TK, to: U.G, factor: 2.6 },   // 1 tk ≈ 2.6 g
  "Méz": { from: U.TK, to: U.G, factor: 7 },       // 1 tk ≈ 7 g
  "Olívaolaj": { from: U.EK, to: U.G, factor: 14 } // 1 ek ≈ 14 g
};

// Visszaszámítás teáskanálra a kosár kijelzéshez (g → tk)
const TK_FROM_G = {
  "Fahéj": 2.6,
  "Méz": 7,
  // 1 ek ≈ 3 tk → 14 g / 3 ≈ 4.7 g / tk
  "Olívaolaj": 4.6667,
};

function normalizeForCart(ing) {
  const rule = CONVERT_RULES[ing.item];
  if (rule && ing.unit === rule.from) {
    return { item: ing.item, qty: ing.qty * rule.factor, unit: rule.to };
  }
  return { item: ing.item, qty: ing.qty, unit: ing.unit };
}

// ===== Szavatosság (badge) =====
const INGREDIENT_INFO = {
  "Tojás": { storage: "hűtő", opened: "7 nap", unopened: "3–4 hét" },
  "Cottage cheese": { storage: "hűtő", opened: "1–2 nap", unopened: "7–10 nap" },
  "Túró": { storage: "hűtő", opened: "1–2 nap", unopened: "7–10 nap" },
  "Túrókrém": { storage: "hűtő", opened: "2–3 nap", unopened: "7–10 nap" },
  "Görög joghurt": { storage: "hűtő", opened: "3–5 nap", unopened: "2–3 hét" },
  "Kefir": { storage: "hűtő", opened: "3–5 nap", unopened: "2–3 hét" },
  "Whey protein": { storage: "száraz/hűvös", opened: "6–12 hó", unopened: "1–2 év" },
  "Pulykasonka": { storage: "hűtő", opened: "2–3 nap", unopened: "1–2 hét" },
  "Csirkemell": { storage: "hűtő", opened: "1–2 nap (nyersen)", unopened: "1–2 nap" },
  "Pulykamell": { storage: "hűtő", opened: "1–2 nap", unopened: "1–2 nap" },
  "Marhahús": { storage: "hűtő", opened: "1–2 nap", unopened: "1–2 nap" },
  "Lazac": { storage: "hűtő", opened: "1–2 nap (nyersen)", unopened: "1–2 nap" },
  "Tonhalkonzerv": { storage: "kamra", opened: "3–4 nap (hűtő)", unopened: "≥12 hó" },
  "Barna rizs (száraz)": { storage: "kamra", opened: "6 hó", unopened: "12 hó" },
  "Basmati rizs (száraz)": { storage: "kamra", opened: "6 hó", unopened: "12 hó" },
  "Bulgur (száraz)": { storage: "kamra", opened: "6 hó", unopened: "12 hó" },
  "Köles (száraz)": { storage: "kamra", opened: "6 hó", unopened: "12 hó" },
  "Teljes kiőrlésű kenyér": { storage: "szobahő/hűtő", opened: "2–3 nap", unopened: "2–3 nap" },
  "Puffasztott rizsszelet": { storage: "kamra", opened: "1–2 hét", unopened: "3–6 hó" },
  "Abonett": { storage: "kamra", opened: "≈2 hét", unopened: "3–6 hó" },
  "Rizskeksz": { storage: "kamra", opened: "1–2 hét", unopened: "3–6 hó" },
  "Granola": { storage: "kamra", opened: "2–3 hét", unopened: "3–6 hó" },
  "Olívaolaj": { storage: "kamra", opened: "6–12 hó", unopened: "18+ hó" },
  "Méz": { storage: "kamra", opened: "1–2 év+", unopened: "gyakorlatilag korlátlan" },
  "Fahéj": { storage: "kamra", opened: "6–12 hó (aroma csökken)", unopened: "1–2 év" },
  "Mandulatej (UHT)": { storage: "kamra/hűtő", opened: "7–10 nap (hűtő)", unopened: "6–9 hó" },
  "Banán": { storage: "pult/hűtő", opened: "—", unopened: "3–5 nap" },
  "Alma": { storage: "hűtő", opened: "—", unopened: "2–4 hét" },
  "Körte": { storage: "pult/hűtő", opened: "—", unopened: "3–7 nap" },
  "Avokádó": { storage: "pult/hűtő", opened: "—", unopened: "2–4 nap éretten" },
  "Bogyós mix": { storage: "hűtő/fagyasztó", opened: "2–3 nap (hűtő)", unopened: "2–3 nap (friss) / fagy. 3–6 hó" },
  "Áfonya": { storage: "hűtő", opened: "5–7 nap", unopened: "5–7 nap" },
  "Paprika": { storage: "hűtő", opened: "—", unopened: "5–7 nap" },
  "Uborka": { storage: "hűtő", opened: "—", unopened: "5–7 nap" },
  "Paradicsom": { storage: "pult/hűtő", opened: "—", unopened: "3–5 nap" },
  "Lilahagyma": { storage: "kamra", opened: "—", unopened: "2–4 hét" },
  "Spenót": { storage: "hűtő", opened: "—", unopened: "2–3 nap" },
  "Zöldbab": { storage: "hűtő", opened: "—", unopened: "3–4 nap" },
  "Zöldborsó": { storage: "hűtő/fagyasztó", opened: "—", unopened: "2–3 nap (friss)" },
  "Brokkoli": { storage: "hűtő", opened: "—", unopened: "3–5 nap" },
  "Répa": { storage: "hűtő", opened: "—", unopened: "2–4 hét" },
  "Karfiol": { storage: "hűtő", opened: "—", unopened: "5–7 nap" },
  "Gomba": { storage: "hűtő", opened: "—", unopened: "3–5 nap" },
  "Cukkini": { storage: "hűtő", opened: "—", unopened: "3–5 nap" },
  "Padlizsán": { storage: "hűtő", opened: "—", unopened: "3–5 nap" },
  "Citrom": { storage: "hűtő", opened: "—", unopened: "1–2 hét" },
  "Mandula": { storage: "kamra", opened: "2–3 hó", unopened: "6–12 hó" },
  "Dió": { storage: "kamra", opened: "2–3 hó", unopened: "6–12 hó" },
  "Mogyoróvaj": { storage: "kamra", opened: "2–3 hó", unopened: "6–12 hó" },
};

// ===== PLAN: hozzávalók helyes egységekkel =====
const PLAN = {
  Reggeli: {
    "Hétfő": { ingredients: [
      { item: "Zabpehely", qty: 60, unit: "g" },
      { item: "Whey protein", qty: 30, unit: "g" },
      { item: "Banán", qty: 1, unit: "db" },
      { item: "Fahéj", qty: 0.5, unit: "tk" },
    ] },
    "Kedd": { ingredients: [
      { item: "Tojás", qty: 3, unit: "db" },
      { item: "Spenót", qty: 50, unit: "g" },
      { item: "Paprika", qty: 80, unit: "g" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Szerda": { ingredients: [
      { item: "Cottage cheese", qty: 200, unit: "g" },
      { item: "Paradicsom", qty: 80, unit: "g" },
      { item: "Uborka", qty: 80, unit: "g" },
      { item: "Puffasztott rizsszelet", qty: 2, unit: "db" },
    ] },
    "Csütörtök": { ingredients: [
      { item: "Whey protein", qty: 30, unit: "g" },
      { item: "Mandulatej (UHT)", qty: 250, unit: "ml" },
      { item: "Mandula", qty: 25, unit: "g" },
      { item: "Alma", qty: 1, unit: "db" },
    ] },
    "Péntek": { ingredients: [
      { item: "Görög joghurt", qty: 200, unit: "g" },
      { item: "Zabpehely", qty: 40, unit: "g" },
      { item: "Bogyós mix", qty: 50, unit: "g" },
      { item: "Méz", qty: 1, unit: "tk" },
    ] },
    "Szombat": { ingredients: [
      { item: "Túró", qty: 250, unit: "g" },
      { item: "Whey protein", qty: 30, unit: "g" },
      { item: "Fahéj", qty: 0.5, unit: "tk" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Vasárnap": { ingredients: [
      { item: "Tojás", qty: 3, unit: "db" },
      { item: "Avokádó", qty: 0.5, unit: "db" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
  },

  Tízórai: {
    "Hétfő": { ingredients: [
      { item: "Cottage cheese", qty: 200, unit: "g" },
      { item: "Paprika", qty: 100, unit: "g" },
      { item: "Uborka", qty: 100, unit: "g" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Kedd": { ingredients: [
      { item: "Tojás", qty: 2, unit: "db" },
      { item: "Alma", qty: 1, unit: "db" },
      { item: "Puffasztott rizsszelet", qty: 2, unit: "db" },
    ] },
    "Szerda": { ingredients: [
      { item: "Pulykasonka", qty: 100, unit: "g" },
      { item: "Répa", qty: 80, unit: "g" },
      { item: "Uborka", qty: 80, unit: "g" },
      { item: "Paprika", qty: 80, unit: "g" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Csütörtök": { ingredients: [
      { item: "Kefir", qty: 200, unit: "ml" },
      { item: "Zabpehely", qty: 30, unit: "g" },
      { item: "Fahéj", qty: 0.25, unit: "tk" },
      { item: "Banán", qty: 1, unit: "db" },
    ] },
    "Péntek": { ingredients: [
      { item: "Görög joghurt", qty: 150, unit: "g" },
      { item: "Mandula", qty: 25, unit: "g" },
      { item: "Körte", qty: 1, unit: "db" },
    ] },
    "Szombat": { ingredients: [
      { item: "Rizskeksz", qty: 3, unit: "db" },
      { item: "Mogyoróvaj", qty: 20, unit: "g" },
      { item: "Banán", qty: 1, unit: "db" },
    ] },
    "Vasárnap": { ingredients: [
      { item: "Avokádó", qty: 0.5, unit: "db" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
      { item: "Tojás", qty: 1, unit: "db" },
    ] },
  },

  Ebéd: {
    "Hétfő": { ingredients: [
      { item: "Csirkemell", qty: 200, unit: "g" },
      { item: "Barna rizs (száraz)", qty: 100, unit: "g" },
      { item: "Brokkoli", qty: 120, unit: "g" },
      { item: "Répa", qty: 80, unit: "g" },
      { item: "Olívaolaj", qty: 1, unit: "ek" },
    ] },
    "Kedd": { ingredients: [
      { item: "Pulykamell", qty: 200, unit: "g" },
      { item: "Édesburgonya", qty: 200, unit: "g" },
      { item: "Zöldbab", qty: 150, unit: "g" },
    ] },
    "Szerda": { ingredients: [
      { item: "Lazac", qty: 170, unit: "g" },
      { item: "Édesburgonya", qty: 150, unit: "g" },
      { item: "Cukkini", qty: 120, unit: "g" },
      { item: "Padlizsán", qty: 120, unit: "g" },
      { item: "Paprika", qty: 80, unit: "g" },
    ] },
    "Csütörtök": { ingredients: [
      { item: "Marhahús", qty: 200, unit: "g" },
      { item: "Bulgur (száraz)", qty: 80, unit: "g" },
      { item: "Karfiol", qty: 120, unit: "g" },
      { item: "Gomba", qty: 80, unit: "g" },
    ] },
    "Péntek": { ingredients: [
      { item: "Tonhalkonzerv", qty: 1, unit: "db" },
      { item: "Paradicsom", qty: 100, unit: "g" },
      { item: "Uborka", qty: 100, unit: "g" },
      { item: "Lilahagyma", qty: 40, unit: "g" },
      { item: "Tojás", qty: 1, unit: "db" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Szombat": { ingredients: [
      { item: "Csirkemell", qty: 200, unit: "g" },
      { item: "Basmati rizs (száraz)", qty: 80, unit: "g" },
      { item: "Zöldborsó", qty: 120, unit: "g" },
      { item: "Répa", qty: 80, unit: "g" },
    ] },
    "Vasárnap": { ingredients: [
      { item: "Pulykamell", qty: 200, unit: "g" },
      { item: "Köles (száraz)", qty: 80, unit: "g" },
      { item: "Brokkoli", qty: 80, unit: "g" },
      { item: "Karfiol", qty: 80, unit: "g" },
      { item: "Cukkini", qty: 80, unit: "g" },
    ] },
  },

  Uzsonna: {
    "Hétfő": { ingredients: [
      { item: "Túró", qty: 150, unit: "g" },
      { item: "Bogyós mix", qty: 80, unit: "g" },
      { item: "Méz", qty: 1, unit: "tk" },
      { item: "Mandula", qty: 15, unit: "g" },
    ] },
    "Kedd": { ingredients: [
      { item: "Whey protein", qty: 30, unit: "g" },
      { item: "Banán", qty: 1, unit: "db" },
      { item: "Mandulatej (UHT)", qty: 200, unit: "ml" },
      { item: "Fahéj", qty: 0.25, unit: "tk" },
    ] },
    "Szerda": { ingredients: [
      { item: "Abonett", qty: 2, unit: "db" },
      { item: "Cottage cheese", qty: 100, unit: "g" },
      { item: "Uborka", qty: 80, unit: "g" },
      { item: "Retek", qty: 80, unit: "g" },
    ] },
    "Csütörtök": { ingredients: [
      { item: "Görög joghurt", qty: 200, unit: "g" },
      { item: "Granola", qty: 30, unit: "g" },
      { item: "Áfonya", qty: 60, unit: "g" },
    ] },
    "Péntek": { ingredients: [
      { item: "Tojás", qty: 2, unit: "db" },
      { item: "Paprika", qty: 80, unit: "g" },
      { item: "Uborka", qty: 80, unit: "g" },
    ] },
    "Szombat": { ingredients: [
      { item: "Spenót", qty: 50, unit: "g" },
      { item: "Banán", qty: 0.5, unit: "db" },
      { item: "Alma", qty: 0.5, unit: "db" },
      { item: "Citrom", qty: 0.25, unit: "db" },
      { item: "Víz", qty: 250, unit: "ml" },
      { item: "Avokádó", qty: 0.5, unit: "db" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Vasárnap": { ingredients: [
      { item: "Rizskeksz", qty: 2, unit: "db" },
      { item: "Mogyoróvaj", qty: 15, unit: "g" },
      { item: "Banán", qty: 0.5, unit: "db" },
    ] },
  },

  Vacsora: {
    "Hétfő": { ingredients: [
      { item: "Csirkemell", qty: 180, unit: "g" },
      { item: "Brokkoli", qty: 120, unit: "g" },
      { item: "Répa", qty: 80, unit: "g" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Kedd": { ingredients: [
      { item: "Tonhalkonzerv", qty: 1, unit: "db" },
      { item: "Uborka", qty: 100, unit: "g" },
      { item: "Paradicsom", qty: 100, unit: "g" },
      { item: "Lilahagyma", qty: 40, unit: "g" },
      { item: "Tojás", qty: 1, unit: "db" },
    ] },
    "Szerda": { ingredients: [
      { item: "Tojás", qty: 3, unit: "db" },
      { item: "Avokádó", qty: 0.5, unit: "db" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Csütörtök": { ingredients: [
      { item: "Pulykamell", qty: 180, unit: "g" },
      { item: "Zöldbab", qty: 120, unit: "g" },
      { item: "Répa", qty: 80, unit: "g" },
      { item: "Olívaolaj", qty: 1, unit: "ek" },
    ] },
    "Péntek": { ingredients: [
      { item: "Túró", qty: 200, unit: "g" },
      { item: "Méz", qty: 1, unit: "tk" },
      { item: "Fahéj", qty: 0.5, unit: "tk" },
      { item: "Teljes kiőrlésű kenyér", qty: 1, unit: "szelet" },
    ] },
    "Szombat": { ingredients: [
      { item: "Lazac", qty: 150, unit: "g" },
      { item: "Spenót", qty: 80, unit: "g" },
      { item: "Burgonya", qty: 150, unit: "g" },
      { item: "Citrom", qty: 0.25, unit: "db" },
    ] },
    "Vasárnap": { ingredients: [
      { item: "Pulykasonka", qty: 100, unit: "g" },
      { item: "Cottage cheese", qty: 150, unit: "g" },
      { item: "Uborka", qty: 80, unit: "g" },
      { item: "Paprika", qty: 80, unit: "g" },
      { item: "Paradicsom", qty: 80, unit: "g" },
    ] },
  },
};

// ===== Mini UI komponensek =====
const Pill = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: "8px 12px",
      margin: "4px",
      borderRadius: "999px",
      border: "1px solid #ddd",
      background: active ? "#0ea5e9" : "#f3f4f6",
      color: active ? "white" : "#111827",
      cursor: "pointer",
    }}
  >
    {children}
  </button>
);

// === Helper: szövegből napokra ===
function parseDurationToDays(s) {
  if (!s || s === "—" || s.toLowerCase() === "n/a") return Infinity;
  const txt = String(s).replaceAll(" ", "").toLowerCase();
  const m = txt.match(/(\d+(?:[.,]\d+)?)(?:[–-](\d+(?:[.,]\d+)?))?/);
  if (!m) return Infinity;
  const a = parseFloat(m[1].replace(",", "."));
  const b = m[2] ? parseFloat(m[2].replace(",", ".")) : a;
  const minNum = Math.min(a, b);

  if (txt.includes("nap")) return minNum;
  if (txt.includes("hét")) return minNum * 7;
  if (txt.includes("hó") || txt.includes("honap") || txt.includes("hónap")) return minNum * 30;
  if (txt.includes("év") || txt.includes("ev")) return minNum * 365;
  return Infinity;
}

function minShelfDays(info) {
  if (!info) return Infinity;
  const o = parseDurationToDays(info.opened);
  const u = parseDurationToDays(info.unopened);
  return Math.min(o, u);
}

const SmallTag = ({ children, tone = "info" }) => {
  const colors = {
    info:   { bg: "#eef2ff", fg: "#3730a3", border: "rgba(0,0,0,0.06)" }, // kékes
    warn:   { bg: "#fff7ed", fg: "#9a3412", border: "rgba(0,0,0,0.06)" }, // narancs
    ok:     { bg: "#ecfdf5", fg: "#065f46", border: "rgba(0,0,0,0.06)" }, // zöld
    danger: { bg: "#fee2e2", fg: "#991b1b", border: "rgba(153,27,27,0.25)" }, // piros
  }[tone];

  return (
    <span
      style={{
        fontSize: 12,
        padding: "2px 6px",
        borderRadius: 8,
        background: colors.bg,
        color: colors.fg,
        border: `1px solid ${colors.border}`,
      }}
    >
      {children}
    </span>
  );
};


const ShelfBadge = ({ item }) => {
  const info = INGREDIENT_INFO[item];
  if (!info) return <SmallTag tone="info">tárolás: n/a</SmallTag>;

  const days = minShelfDays(info);
  const soon = Number.isFinite(days) && days <= 7;

  return (
    <SmallTag tone={soon ? "danger" : "info"}>
      {soon ? "⚠️ " : ""}{info.storage} • bontatlan: {info.unopened} • bontott: {info.opened}
    </SmallTag>
  );
};


const Modal = ({ title, children, onClose }) => (
  <div
    onClick={onClose}
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.35)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      zIndex: 1000,
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        background: "white",
        borderRadius: 16,
        maxWidth: 640,
        width: "100%",
        padding: 20,
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <button onClick={onClose} style={{ border: "none", background: "transparent", fontSize: 22, cursor: "pointer" }}>×</button>
      </div>
      {children}
    </div>
  </div>
);

// ===== Kosár (összegzés + „≈ tk”) =====
function useCart() {
  const [cart, setCart] = useState({}); // key=item__unit -> { item, qty, unit, sources:Set }

  const addIngredients = (meal, day) => {
    const entry = PLAN[meal]?.[day];
    if (!entry) return;
    setCart(prev => {
      const next = { ...prev };
      entry.ingredients.forEach(ing => {
        const norm = normalizeForCart(ing);
        const key = `${norm.item}__${norm.unit}`;
        if (!next[key]) next[key] = { item: norm.item, qty: 0, unit: norm.unit, sources: new Set() };
        next[key] = {
          ...next[key],
          qty: (next[key].qty || 0) + norm.qty,
          sources: new Set([...(next[key].sources || []), `${meal} ${day}`]),
        };
      });
      return next;
    });
  };

  const items = useMemo(() => {
    return Object.values(cart).map(v => ({
      item: v.item,
      qty: Math.round(v.qty * 100) / 100,
      unit: v.unit,
      count: v.sources.size,
      sources: Array.from(v.sources).sort(),
    })).sort((a,b)=> a.item.localeCompare(b.item));
  }, [cart]);

  const clear = () => setCart({});

  return { addIngredients, items, clear };
}

// ===== APP =====
export default function App() {
  const [meal, setMeal] = useState("Reggeli");
  const [openPrep, setOpenPrep] = useState(null); // { title, methods }
  const [showCart, setShowCart] = useState(false);
  const cart = useCart();

  const handleCardClick = (day) => {
    const prepMaps = { Reggeli: PREP_REGGELI, "Tízórai": PREP_TIZORAI, "Ebéd": PREP_EBED, "Uzsonna": PREP_UZSONNA, "Vacsora": PREP_VACSORA };
    const data = prepMaps[meal]?.[day];
    if (data) setOpenPrep({ ...data });
  };

  // kis helper a „≈ tk” badge-hez
  const approxTeaspoons = (row) => {
    if (row.unit !== "g") return null;
    const perTk = TK_FROM_G[row.item];
    if (!perTk) return null;
    const tk = row.qty / perTk;
    const rounded = Math.round(tk * 10) / 10; // 1 tizedes
    return `≈ ${rounded} tk`;
    // ha inkább egészre szeretnéd: Math.round(tk)
  };

  return (
    <div style={{ fontFamily: "Inter, system-ui, Arial", padding: 20, maxWidth: 1080, margin: "0 auto" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0 }}>🍽️ Heti étlap – elkészítés + hozzávalók</h1>
          <p style={{ color: "#6b7280", margin: "6px 0" }}>
            Kattints a napi kártyára a <strong>2 elkészítési módhoz</strong>. Alul a hozzávalók helyes egységgel + szavatossággal.
          </p>
        </div>
        <button onClick={() => setShowCart(s => !s)} style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #ddd", background: "#111", color: "#fff" }}>
          🛒 Bevásárlólista ({cart.items.length})
        </button>
      </header>

      {/* Étkezés tabok */}
      <div style={{ margin: "12px 0 20px" }}>
        {MEALS.map((m) => (
          <Pill key={m} active={m === meal} onClick={() => setMeal(m)}>
            {m}
          </Pill>
        ))}
      </div>

      {/* Napok kártyái */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {DAYS.map((day) => {
          const entry = PLAN[meal]?.[day];
          const short = MENU[meal][day] || [];
          return (
            <div
              key={day}
              onClick={() => handleCardClick(day)}
              style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 14, background: "white", cursor: "pointer", transition: "transform .06s ease" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              title={"Kattints a 2 elkészítési módhoz"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>{day}</div>
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {short.map((line, i) => (<li key={i} style={{ marginBottom: 6 }}>{line}</li>))}
                  </ul>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); cart.addIngredients(meal, day); }}
                  title="Hozzávalók kosárba"
                  style={{ padding: "6px 10px", borderRadius: 10, border: "1px solid #ddd", background: "#0ea5e9", color: "#fff", whiteSpace: "nowrap" }}
                >
                  ➕ Kosárba
                </button>
              </div>

              {/* Hozzávalók + szavatosság */}
              <div style={{ marginTop: 10, borderTop: "1px dashed #e5e7eb", paddingTop: 10 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Hozzávalók</div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {entry?.ingredients.map((ing, i) => (
                    <li key={i} style={{ marginBottom: 6 }}>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                        <span>{ing.item}</span>
                        <SmallTag tone="ok">{ing.qty} {ing.unit}</SmallTag>
                        <ShelfBadge item={ing.item} />
                      </div>
                    </li>
                  ))}
                </ul>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>Tipp: katt a kártyára a 2 elkészítési módhoz.</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 24, fontSize: 12, color: "#6b7280" }}>
        v1.8 – Kosár: saccolt „≈ teáskanál” kijelzés a megfelelő tételeknél.
      </div>

      {/* Modal – elkészítési módok */}
      {openPrep && (
        <Modal title={`👩‍🍳 ${openPrep.title}`} onClose={() => setOpenPrep(null)}>
          <ol style={{ marginTop: 0, paddingLeft: 18 }}>
            {openPrep.methods.map((m, idx) => (<li key={idx} style={{ marginBottom: 8, lineHeight: 1.5 }}>{m}</li>))}
          </ol>
        </Modal>
      )}

      {/* Bevásárlólista panel */}
      {showCart && (
        <div style={{ position: "fixed", right: 16, bottom: 16, top: 16, width: 400, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: 14, boxShadow: "0 10px 30px rgba(0,0,0,.15)", overflow: "auto", zIndex: 50 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>🛒 Bevásárlólista (összesítve)</h3>
            <button onClick={() => setShowCart(false)} style={{ border: "none", background: "transparent", fontSize: 22, cursor: "pointer" }}>×</button>
          </div>
          <p style={{ color: "#6b7280", marginTop: 0 }}>
            Azonos hozzávalók összeadva. A vonatkozó tételeknél „<em>≈ teáskanál</em>” becslést is mutatok.
          </p>
          <ul style={{ paddingLeft: 18 }}>
            {cart.items.map((row, i) => (
              <li key={i} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <span>{row.item}</span>
                  <strong>{row.qty} {row.unit}</strong>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginTop: 2 }}>
                  {row.count > 1 && <SmallTag tone="warn">Átfedés: {row.count} étel</SmallTag>}
                  <ShelfBadge item={row.item} />
                  {approxTeaspoons(row) && <SmallTag tone="ok">{approxTeaspoons(row)}</SmallTag>}
                </div>
                {row.sources?.length > 0 && (
                  <div style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>források: {row.sources.join(", ")}</div>
                )}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => navigator.clipboard.writeText(cart.items.map(r=>{
                const approx = (r.unit==="g" && TK_FROM_G[r.item]) ? ` (≈ ${Math.round((r.qty/TK_FROM_G[r.item])*10)/10} tk)` : "";
                return `${r.item}: ${r.qty} ${r.unit}${approx}`;
              }).join("\n"))}
              style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", background: "#f3f4f6" }}
            >
              Másolás 📋
            </button>
            <button
              onClick={cart.clear}
              style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", background: "#fee2e2", color: "#991b1b" }}
            >
              Törlés
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
