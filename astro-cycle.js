// --- 1. ASTRONOMISCHE BERECHNUNG (OFFLINE IM BROWSER) ---

function toJulianDay(year, month, day, decimalHour) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (year + 4716)) +
    Math.floor(30.6001 * (month + 1)) +
    day +
    decimalHour / 24.0 +
    B -
    1524.5
  );
}

// Sonnenlänge in Grad (0..360) auf der Ekliptik (Meeus-Algorithmus)
function getSunLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) % 360;
  const Mrad = (M * Math.PI) / 180;

  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);

  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const apparentLong = trueLong - 0.00569 - 0.00478 * Math.sin((omega * Math.PI) / 180);

  return ((apparentLong % 360) + 360) % 360;
}

// Umrechnung Ekliptik-Grad in 64er-Segment und 6er-Linie (Startpunkt 313.25°)
function mapTo64Grid(sunDeg) {
  const offsetDeg = ((sunDeg - 313.25) % 360 + 360) % 360;
  const segmentSize = 360 / 64; // 5.625°
  const lineSize = segmentSize / 6; // 0.9375°

  const segment = Math.floor(offsetDeg / segmentSize) + 1;
  const line = Math.floor((offsetDeg % segmentSize) / lineSize) + 1;

  return {
    degree: sunDeg.toFixed(2),
    segment,
    line
  };
}

// Exakte Rückrechnung für das 88°-Delta (T2) per Bisektion
function find88DegreeDelta(birthJd) {
  const targetSun = ((getSunLongitude(birthJd) - 88) % 360 + 360) % 360;
  let low = birthJd - 92;
  let high = birthJd - 85;

  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2;
    const midSun = getSunLongitude(mid);
    let diff = ((targetSun - midSun + 540) % 360) - 180;
    if (diff > 0) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return getSunLongitude((low + high) / 2);
}

// --- 2. LEBENSABSCHNITT & ZEITZYKLUS (ENTSPIRITUALISIERT) ---

function getLifeStage(ageYears) {
  if (ageYears < 13) {
    return "kindheit (übernahme äußerer strukturen)";
  }
  if (ageYears < 21) {
    return "jugend (ablösung und erste abgrenzung)";
  }
  if (ageYears < 48) {
    return "erwachsenenalter (aufbau, rollen und anpassung)";
  }
  if (ageYears <= 52) {
    return "lebensmitte-übergang um 50 (neuordnung der maßstäbe)";
  }
  return "späteres erwachsenenalter (konsolidierung und beobachtung)";
}

// Zyklus-Taktung (120-jahre-modell in 9 abschnitten als nüchterne zeitfenster)
const CYCLE_PHASES = [
  { name: "takt 1 (umbruch / neuansatz)", years: 7 },
  { name: "takt 2 (ausgleich / beziehung)", years: 20 },
  { name: "takt 3 (fokus / bündelung)", years: 6 },
  { name: "takt 4 (wahrnehmung / innenraum)", years: 10 },
  { name: "takt 5 (durchsetzung / impuls)", years: 7 },
  { name: "takt 6 (beschleunigung / umbau)", years: 18 },
  { name: "takt 7 (erweiterung / ordnung)", years: 16 },
  { name: "takt 8 (verdichtung / grenze)", years: 19 },
  { name: "takt 9 (austausch / bewegung)", years: 17 }
];

function getCyclePhase(birthDateObj, refDateObj) {
  const diffMs = refDateObj - birthDateObj;
  const ageYears = diffMs / (1000 * 60 * 60 * 24 * 365.2425);
  const cyclePos = ((ageYears % 120) + 120) % 120;

  let elapsed = 0;
  for (const phase of CYCLE_PHASES) {
    const start = elapsed;
    const end = elapsed + phase.years;
    if (cyclePos >= start && cyclePos < end) {
      const progress = Math.round(((cyclePos - start) / phase.years) * 100);
      return {
        ageYears: ageYears.toFixed(1),
        phaseName: phase.name,
        progress
      };
    }
    elapsed = end;
  }
  return {
    ageYears: ageYears.toFixed(1),
    phaseName: CYCLE_PHASES[0].name,
    progress: 0
  };
}

// --- 3. OBERFLÄCHEN-STEUERUNG ---

let lockedResult = null;

document.addEventListener("DOMContentLoaded", () => {
  const refInput = document.getElementById("ref-date");
  const todayStr = new Date().toISOString().split("T")[0];
  refInput.value = todayStr;

  const timeMode = document.getElementById("time-mode");
  const windowField = document.getElementById("window-field");
  const exactField = document.getElementById("exact-field");

  timeMode.addEventListener("change", () => {
    windowField.classList.toggle("hidden", timeMode.value !== "window");
    exactField.classList.toggle("hidden", timeMode.value !== "exact");
  });

  const form = document.getElementById("system-form");
  const btnReset = document.getElementById("btn-reset");
  const btnCopy = document.getElementById("btn-copy");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (lockedResult) {
      alert("für diese sitzung liegt bereits ein ergebnis vor. bitte zuerst zurücksetzen, um neu zu berechnen.");
      return;
    }

    const birthDateVal = document.getElementById("birth-date").value;
    const refDateVal = document.getElementById("ref-date").value;
    if (!birthDateVal || !refDateVal) return;

    const [y, m, d] = birthDateVal.split("-").map(Number);

    let timeStr = "12:00";
    let precisionLabel = "ohne uhrzeit (tageswert / 12:00 utc – übergänge innerhalb des tages offen)";

    if (timeMode.value === "window") {
      timeStr = document.getElementById("time-window").value;
      precisionLabel = `grobes zeitfenster (${timeStr} utc – richtwert)`;
    } else if (timeMode.value === "exact") {
      timeStr = document.getElementById("birth-time").value || "12:00";
      precisionLabel = `zeitgenau (${timeStr} utc)`;
    }

    const [hh, mm] = timeStr.split(":").map(Number);
    const decimalHour = hh + mm / 60;

    const jdBirth = toJulianDay(y, m, d, decimalHour);
    const sunT1 = getSunLongitude(jdBirth);
    const sunT2 = find88DegreeDelta(jdBirth);

    const gridT1 = mapTo64Grid(sunT1);
    const gridT2 = mapTo64Grid(sunT2);

    const birthObj = new Date(Date.UTC(y, m - 1, d, hh, mm));
    const [ry, rm, rd] = refDateVal.split("-").map(Number);
    const refObj = new Date(Date.UTC(ry, rm - 1, rd, 12, 0));

    const cycleInfo = getCyclePhase(birthObj, refObj);
    const lifeStage = getLifeStage(Number(cycleInfo.ageYears));
    const moenchPair = drawMoenchStatePair();

    lockedResult = {
      lifeStage,
      cycleInfo,
      gridT1,
      gridT2,
      precisionLabel,
      moenchPair
    };

    renderResult(lockedResult, document.getElementById("situation").value.trim());
  });

  btnReset.addEventListener("click", () => {
    if (lockedResult && !confirm("aktuelle messung und systemzustände wirklich zurücksetzen?")) {
      return;
    }
    lockedResult = null;
    form.reset();
    refInput.value = todayStr;
    windowField.classList.add("hidden");
    exactField.classList.add("hidden");
    document.getElementById("result-section").classList.add("hidden");
    document.getElementById("copy-status").textContent = "";
  });

  btnCopy.addEventListener("click", () => {
    const promptEl = document.getElementById("ki-prompt");
    promptEl.select();
    navigator.clipboard.writeText(promptEl.value).then(() => {
      document.getElementById("copy-status").textContent = "kopiert.";
    });
  });
});

function renderResult(data, situationText) {
  document.getElementById("res-life-stage").textContent = data.lifeStage;
  document.getElementById("res-dasha").textContent = `${data.cycleInfo.phaseName} (${data.cycleInfo.progress}% durchlaufen)`;
  document.getElementById("res-age").textContent = `alter am stichtag: ${data.cycleInfo.ageYears} jahre`;

  document.getElementById("res-segment").textContent = `t1: segment ${data.gridT1.segment}.${data.gridT1.line} | t2 (88°): ${data.gridT2.segment}.${data.gridT2.line}`;
  document.getElementById("res-degree").textContent = `sonnenposition: ${data.gridT1.degree}° (basis t1)`;
  document.getElementById("res-precision").textContent = data.precisionLabel;

  document.getElementById("res-moench-1-title").textContent = data.moenchPair.primary.label;
  document.getElementById("res-moench-1-element").textContent = `bereich: ${data.moenchPair.primary.element} (${data.moenchPair.primary.dimension})`;

  document.getElementById("res-moench-2-title").textContent = data.moenchPair.secondary.label;
  document.getElementById("res-moench-2-element").textContent = `bereich: ${data.moenchPair.secondary.element} (${data.moenchPair.secondary.dimension})`;

  const situationLine = situationText
    ? `- aktuelle beobachtung: ${situationText}\n`
    : "";

  const promptText =
`übersetze die folgenden messwerte in eine schlichte, leicht verständliche momentaufnahme für den alltag.

nutze das bild einer brennenden kerze:
- die kerze brennt weiter, auch wenn man wegschaut; beim nächsten hinsehen zeigt sich schlicht, wie weit der abbrand bereits fortgeschritten ist – bis das material irgendwann endet. zudem hat keine kerze eine feste normgröße: durchmesser, materialvorrat und brenndauer unterscheiden sich je nach system. wegschauen gehört ebenso zum verlauf wie hinschauen.
- der zeitabschnitt und die bahn-/segmentkoordinate (markierung auf dem in 64 abschnitte und 6 unterabschnitte geteilten jahreskreis; t1 als ausgangspunkt, t2 als 88°-bezugspunkt) zeigen den stand im zeitlichen verlauf. erwähne bei fehlender uhrzeit nüchtern, dass die tagesgenaue koordinate ein zeitfenster abbildet.
- die beiden mönch 76 systemzustände geben zwei vergleichspunkte im aktuellen ausschnitt: zustand 1 (aktuell) zeigt das momentane geschehen, zustand 2 (basis / unterseite) bildet einen zweiten bezugspunkt für die beschaffenheit bzw. den rahmen im hintergrund.

regeln für deine antwort:
- schreibe in klarer, unkomplizierter alltagssprache ohne fach-jargon und erkläre die koordinate nicht mit esoterischen schlagworten.
- verzichte vollständig auf esoterische begriffe (kein karma, keine seelenaufgabe, keine heilung, kein schicksal).
- gib keine ratschläge, keine „du solltest“-sätze und keine psychologischen diagnosen.
- beschreibe nur, an welchem punkt im verlauf das system gerade steht und wie die werte zusammenpassen.

messwerte:
- lebensabschnitt: ${data.lifeStage}
- aktueller zeit-takt: ${data.cycleInfo.phaseName} (${data.cycleInfo.progress}% durchlaufen)
- bahn- & segmentkoordinate: t1 segment ${data.gridT1.segment}.${data.gridT1.line}, t2 (88°-delta) segment ${data.gridT2.segment}.${data.gridT2.line} (${data.precisionLabel})
- mönch 76 systemzustand 1 (aktuell): ${data.moenchPair.primary.label} (${data.moenchPair.primary.dimension})
- mönch 76 systemzustand 2 (basis / unterseite): ${data.moenchPair.secondary.label} (${data.moenchPair.secondary.dimension})
${situationLine}`;

  document.getElementById("ki-prompt").value = promptText;
  document.getElementById("result-section").classList.remove("hidden");
}
