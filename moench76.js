const MOENCH76_STATES = [
  // stein (01–08)
  { element: "stein", number: "01", label: "stein 01 – fundament" },
  { element: "stein", number: "02", label: "stein 02 – grenze" },
  { element: "stein", number: "03", label: "stein 03 – gewicht" },
  { element: "stein", number: "04", label: "stein 04 – struktur" },
  { element: "stein", number: "05", label: "stein 05 – starrheit" },
  { element: "stein", number: "06", label: "stein 06 – bröckeln" },
  { element: "stein", number: "07", label: "stein 07 – verdichtung" },
  { element: "stein", number: "08", label: "stein 08 – stillstand" },

  // wasser (01–08)
  { element: "wasser", number: "01", label: "wasser 01 – quelle" },
  { element: "wasser", number: "02", label: "wasser 02 – strömung" },
  { element: "wasser", number: "03", label: "wasser 03 – tiefe" },
  { element: "wasser", number: "04", label: "wasser 04 – flut" },
  { element: "wasser", number: "05", label: "wasser 05 – stau" },
  { element: "wasser", number: "06", label: "wasser 06 – sickerung" },
  { element: "wasser", number: "07", label: "wasser 07 – spiegel" },
  { element: "wasser", number: "08", label: "wasser 08 – ebbe" },

  // wind (01–08)
  { element: "wind", number: "01", label: "wind 01 – luftzug" },
  { element: "wind", number: "02", label: "wind 02 – richtungswechsel" },
  { element: "wind", number: "03", label: "wind 03 – durchzug" },
  { element: "wind", number: "04", label: "wind 04 – verwirbelung" },
  { element: "wind", number: "05", label: "wind 05 – windstille" },
  { element: "wind", number: "06", label: "wind 06 – gegenwind" },
  { element: "wind", number: "07", label: "wind 07 – weite" },
  { element: "wind", number: "08", label: "wind 08 – auflösung" },

  // feuer (01–08)
  { element: "feuer", number: "01", label: "feuer 01 – glut" },
  { element: "feuer", number: "02", label: "feuer 02 – feuer" },
  { element: "feuer", number: "03", label: "feuer 03 – funke" },
  { element: "feuer", number: "04", label: "feuer 04 – hitze" },
  { element: "feuer", number: "05", label: "feuer 05 – entzündung" },
  { element: "feuer", number: "06", label: "feuer 06 – rauch" },
  { element: "feuer", number: "07", label: "feuer 07 – asche" },
  { element: "feuer", number: "08", label: "feuer 08 – licht" }
];

function drawRandomMoenchState() {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  const index = array[0] % MOENCH76_STATES.length;
  return MOENCH76_STATES[index];
}
