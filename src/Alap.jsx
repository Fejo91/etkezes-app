import React, { useState } from "react";

/**
 * Étkezésenkénti nézet (Reggeli, Tízórai, Ebéd, Uzsonna, Vacsora)
 * - Fent tabok: étkezés választás
 * - Alatta 7 nap kártyában (Hétfő–Vasárnap) az adott étkezés menüje
 * Később könnyen bővíthető bevásárlólistával / szavatossággal.
 */

const MEALS = ["Reggeli", "Tízórai", "Ebéd", "Uzsonna", "Vacsora"];
const DAYS = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];

// --------- ADATOK: ÉTELAP ÉTKEZÉSENKÉNT ---------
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
      "Görög joghurt (150 g) + 1 marék dió vagy mandula",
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
      "Grillezett csirkemell (200 g)",
      "Barna rizs (100 g szárazon főzve)",
      "Párolt brokkoli + répa (200 g) + 1 ek olívaolaj",
    ],
    "Kedd": [
      "Pulykamell (200 g)",
      "Sült édesburgonya (200 g)",
      "Párolt zöldbab (150 g)",
    ],
    "Szerda": [
      "Lazacfilé (150–180 g)",
      "Sült édesburgonya (150 g)",
      "Vegyes grillezett zöldség (cukkini, padlizsán, paprika)",
    ],
    "Csütörtök": [
      "Marhahús (200 g sovány steak/pörkölt)",
      "Bulgur (80 g szárazon főzve)",
      "Párolt karfiol + gomba (200 g)",
    ],
    "Péntek": [
      "Tonhalsaláta (1 konzerv tonhal vízben + zöldsaláta, paradicsom, uborka, hagyma)",
      "1 főtt tojás + 1 szelet teljes kiőrlésű kenyér vagy pita",
    ],
    "Szombat": [
      "Csirkemell (200 g, fűszeresen sütve)",
      "Basmati rizs (80 g szárazon főzve)",
      "Párolt zöldborsó + répa (200 g)",
    ],
    "Vasárnap": [
      "Pulykafasírt (200 g darált pulykából sütve)",
      "Köles (80 g szárazon főzve)",
      "Párolt vegyes zöldség (brokkoli, karfiol, cukkini)",
    ],
  },

  Uzsonna: {
    "Hétfő": [
      "Túró-gyümölcsös pohárkrém (150 g túró + bogyós + 1 tk méz)",
      "5–6 szem dió vagy mandula",
    ],
    "Kedd": [
      "Protein shake (30 g whey) + 1 banán",
      "Fahéjjal megszórva",
    ],
    "Szerda": [
      "2 abonett teljes kiőrlésű szelet",
      "100 g cottage cheese + uborka/retkek",
    ],
    "Csütörtök": [
      "Görög joghurt (200 g, natúr)",
      "2 ek granola + 1 marék áfonya",
    ],
    "Péntek": [
      "2 főtt tojás",
      "Paprika és uborka hasábok",
    ],
    "Szombat": [
      "Zöld smoothie (spenót + ½ banán + ½ alma + kevés citromlé + víz)",
      "1 szelet teljes kiőrlésű pirítós avokádóval",
    ],
    "Vasárnap": [
      "Rizskeksz (2 db)",
      "1 ek mogyoróvaj + banánkarikák",
    ],
  },

  Vacsora: {
    "Hétfő": [
      "Grillezett csirkemell (180 g)",
      "Párolt brokkoli + répa (200 g)",
      "1 szelet teljes kiőrlésű kenyér",
    ],
    "Kedd": [
      "Tonhalsaláta (1 konzerv tonhal vízben + uborka + paradicsom + lilahagyma)",
      "1 főtt tojás",
    ],
    "Szerda": [
      "Tojásrántotta (3 tojás) + avokádó szeletek",
      "1 szelet teljes kiőrlésű kenyér",
    ],
    "Csütörtök": [
      "Pulykamell csíkok (180 g, serpenyőben)",
      "Párolt zöldbab + répa (200 g) + 1 tk olívaolaj",
    ],
    "Péntek": [
      "Túrókrém (200 g túró + 1 tk méz + fahéj)",
      "1 szelet teljes kiőrlésű pirítós",
    ],
    "Szombat": [
      "Lazacfilé (150 g, serpenyőben vagy sütőben)",
      "Párolt spenót + kevés citromlé",
      "1 főtt burgonya (150 g)",
    ],
    "Vasárnap": [
      "Csirkemellsonka szeletek (100 g) + Cottage cheese (150 g)",
      "Friss zöldség tál (uborka, paprika, paradicsom)",
    ],
  },
};

// --------- KIS UI SEGÉD ---------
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

// --------- APP KOMPONENS ---------
export default function App() {
  const [meal, setMeal] = useState("Reggeli"); // fő választó

  return (
    <div style={{ fontFamily: "Inter, system-ui, Arial", padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 10 }}>🍽️ Heti étlap – étkezésenként</h1>
      <p style={{ color: "#6b7280", marginTop: 0 }}>
        Válassz étkezést felül – alul a hét napja jelenik meg kártyákban.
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
          <div key={day} style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 14, background: "white" }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{day}</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {(MENU[meal][day] || []).map((line, i) => (
                <li key={i} style={{ marginBottom: 6 }}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, fontSize: 12, color: "#6b7280" }}>
        v0 – csak étlap. (Később: bevásárlólista, szavatosság, szerkesztés.)
      </div>
    </div>
  );
}
