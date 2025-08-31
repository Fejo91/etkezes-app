import React, { useState } from "react";

/**
 * Étkezésenkénti főnézet (Reggeli, Tízórai, Ebéd, Uzsonna, Vacsora)
 * - MIND az 5 étkezés kártyái KATTINTHATÓAK: felugróban 2 elkészítési mód / nap.
 */

const MEALS = ["Reggeli", "Tízórai", "Ebéd", "Uzsonna", "Vacsora"];
const DAYS = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];

// --------- ÉTLAP: mi jelenjen meg a kártyákon ---------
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
    "Kedd": [
      "2 főtt tojás + 1 alma",
      "2 puffasztott rizsszelet",
    ],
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
    "Szombat": [
      "Rizskeksz (3 db) + mogyoróvaj (20 g)",
      "1 banán szeletekre vágva rá",
    ],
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
    "Kedd": [
      "Protein shake (30 g whey) + 1 banán – fahéjjal",
    ],
    "Szerda": [
      "2 abonett + 100 g cottage cheese + uborka/retkek",
    ],
    "Csütörtök": [
      "Görög joghurt (200 g, natúr) + 2 ek granola + 1 marék áfonya",
    ],
    "Péntek": [
      "2 főtt tojás + paprika és uborka hasábok",
    ],
    "Szombat": [
      "Zöld smoothie (spenót + ½ banán + ½ alma + citromlé + víz) + 1 szelet TK pirítós avokádóval",
    ],
    "Vasárnap": [
      "Rizskeksz (2 db) + 1 ek mogyoróvaj + banánkarikák",
    ],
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

// --------- ELKÉSZÍTÉSI MÓDOK: mind az 5 étkezés ---------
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
    title:
      "Pulykamell (200 g) + sült édesburgonya (200 g) + párolt zöldbab (150 g)",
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
    title: "Túró-gyümölcsös pohárkrém (150 g túró + bogyós + 1 tk méz) + 5–6 szem dió/mandula",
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
    title: "Zöld smoothie (spenót + ½ banán + ½ alma + citromlé + víz) + 1 szelet TK pirítós avokádóval",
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
    title: "Grillezett csirkemell (180 g) + párolt brokkoli+répa (200 g) + 1 szelet TK kenyér",
    methods: [
      "Klasszikus: csirkemell serpenyőben vagy grillen, zöldségek párolva, kenyér külön.",
      "Wokos: csirkét csíkokra vágva wokban zöldségekkel átforgatva; a kenyeret pirítva mellé.",
    ],
  },
  "Kedd": {
    title: "Tonhalsaláta (tonhal + uborka + paradicsom + lilahagyma) + 1 főtt tojás",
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
    title: "Pulykamell csíkok (180 g) + párolt zöldbab+répa (200 g) + 1 tk olívaolaj",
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
    title: "Lazacfilé (150 g) + párolt spenót + citromlé + 1 főtt burgonya (150 g)",
    methods: [
      "Klasszikus: lazac serpenyőben/sütőben; mellé párolt spenót és főtt krumpli.",
      "Tepsis: lazac, spenót és krumpli együtt tepsiben kevés olajjal; citromlével meglocsolva.",
    ],
  },
  "Vasárnap": {
    title: "Csirkemellsonka (100 g) + cottage cheese (150 g) + friss zöldségtál",
    methods: [
      "Hidegtál: csirkemellsonka és cottage külön tálban; mellé friss zöldségek.",
      "Szendvicses: sonka + cottage TK kenyérre kenve; zöldségek szeletelve mellé.",
    ],
  },
};

// --------- KIS UI ELEMEK ---------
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

// --------- APP ---------
export default function App() {
  const [meal, setMeal] = useState("Reggeli");     // fő választó
  const [openPrep, setOpenPrep] = useState(null);  // { title, methods } vagy null

  const handleCardClick = (day) => {
    const prepMaps = {
      Reggeli: PREP_REGGELI,
      "Tízórai": PREP_TIZORAI,
      "Ebéd": PREP_EBED,
      "Uzsonna": PREP_UZSONNA,
      "Vacsora": PREP_VACSORA,
    };
    const prepMap = prepMaps[meal];
    if (!prepMap) return;
    const data = prepMap[day];
    if (data) setOpenPrep({ ...data });
  };

  return (
    <div style={{ fontFamily: "Inter, system-ui, Arial", padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 10 }}>🍽️ Heti étlap – étkezésenként</h1>
      <p style={{ color: "#6b7280", marginTop: 0 }}>
        Válassz étkezést – kattints bármely napi kártyára a <strong>két elkészítési módhoz</strong>.
      </p>

      {/* Étkezés tabok */}
      <div style={{ margin: "10px 0 20px" }}>
        {MEALS.map((m) => (
          <Pill key={m} active={m === meal} onClick={() => setMeal(m)}>
            {m}
          </Pill>
        ))}
      </div>

      {/* Napok kártyái */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        {DAYS.map((day) => (
          <div
            key={day}
            onClick={() => handleCardClick(day)}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 16,
              padding: 14,
              background: "white",
              cursor: "pointer",
              transition: "transform .06s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            title={"Kattints a 2 elkészítési módhoz"}
          >
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{day}</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {(MENU[meal][day] || []).map((line, i) => (
                <li key={i} style={{ marginBottom: 6 }}>{line}</li>
              ))}
            </ul>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 8 }}>Kattints részletekért</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, fontSize: 12, color: "#6b7280" }}>
        v1.4 – Minden étkezés részletezhető. (Következő: 🛒 bevásárlólista + 📦 szavatosság + ✏️ saját szerkesztés)
      </div>

      {/* Modal – elkészítési módok */}
      {openPrep && (
        <Modal title={`👩‍🍳 ${openPrep.title}`} onClose={() => setOpenPrep(null)}>
          <ol style={{ marginTop: 0, paddingLeft: 18 }}>
            {openPrep.methods.map((m, idx) => (
              <li key={idx} style={{ marginBottom: 8, lineHeight: 1.5 }}>{m}</li>
            ))}
          </ol>
        </Modal>
      )}
    </div>
  );
}
