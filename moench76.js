const MOENCH76_STATES = [
  // stein (01–08)
  { element: "stein", number: "01", id: "stein-01", label: "stein 01 – fest" },
  { element: "stein", number: "02", id: "stein-02", label: "stein 02 – bruch" },
  { element: "stein", number: "03", id: "stein-03", label: "stein 03 – erosion" },
  { element: "stein", number: "04", id: "stein-04", label: "stein 04 – verdichtung" },
  { element: "stein", number: "05", id: "stein-05", label: "stein 05 – starre" },
  { element: "stein", number: "06", id: "stein-06", label: "stein 06 – bröckeln" },
  { element: "stein", number: "07", id: "stein-07", label: "stein 07 – schmelze" },
  { element: "stein", number: "08", id: "stein-08", label: "stein 08 – hohlraum" },

  // wasser (01–08)
  { element: "wasser", number: "01", id: "wasser-01", label: "wasser 01 – fluss" },
  { element: "wasser", number: "02", id: "wasser-02", label: "wasser 02 – stau" },
  { element: "wasser", number: "03", id: "wasser-03", label: "wasser 03 – dürre" },
  { element: "wasser", number: "04", id: "wasser-04", label: "wasser 04 – flut" },
  { element: "wasser", number: "05", id: "wasser-05", label: "wasser 05 – wirbel" },
  { element: "wasser", number: "06", id: "wasser-06", label: "wasser 06 – versickern" },
  { element: "wasser", number: "07", id: "wasser-07", label: "wasser 07 – gefrieren" },
  { element: "wasser", number: "08", id: "wasser-08", label: "wasser 08 – leeres bett" },

  // wind (01–08)
  { element: "wind", number: "01", id: "wind-01", label: "wind 01 – klarheit" },
  { element: "wind", number: "02", id: "wind-02", label: "wind 02 – sturm" },
  { element: "wind", number: "03", id: "wind-03", label: "wind 03 – nebel" },
  { element: "wind", number: "04", id: "wind-04", label: "wind 04 – flaute" },
  { element: "wind", number: "05", id: "wind-05", label: "wind 05 – turbulenz" },
  { element: "wind", number: "06", id: "wind-06", label: "wind 06 – stockung" },
  { element: "wind", number: "07", id: "wind-07", label: "wind 07 – durchbruch" },
  { element: "wind", number: "08", id: "wind-08", label: "wind 08 – vakuum" },

  // feuer (01–08)
  { element: "feuer", number: "01", id: "feuer-01", label: "feuer 01 – glut" },
  { element: "feuer", number: "02", id: "feuer-02", label: "feuer 02 – brand" },
  { element: "feuer", number: "03", id: "feuer-03", label: "feuer 03 – funke" },
  { element: "feuer", number: "04", id: "feuer-04", label: "feuer 04 – asche" },
  { element: "feuer", number: "05", id: "feuer-05", label: "feuer 05 – entzündung" },
  { element: "feuer", number: "06", id: "feuer-06", label: "feuer 06 – ersticken" },
  { element: "feuer", number: "07", id: "feuer-07", label: "feuer 07 – glimmen" },
  { element: "feuer", number: "08", id: "feuer-08", label: "feuer 08 – kälte" }
];

function drawRandomMoenchState() {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  const index = array[0] % MOENCH76_STATES.length;
  return MOENCH76_STATES[index];
}
