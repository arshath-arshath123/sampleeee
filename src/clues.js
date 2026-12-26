(function () {
  "use strict";

  const ALL_CLUES = [
    {
      id: "moving_paper",
      label: "Moving Object",
      x: 495,
      y: 435,
    },
    {
      id: "unusual_reflection",
      label: "Unusual Reflection",
      x: 718,
      y: 235,
    },
    {
      id: "furniture_placement",
      label: "Inconsistent Furniture",
      x: 590,
      y: 342,
    },
    {
      id: "flickering_light",
      label: "Flickering Light",
      x: 480,
      y: 68,
    },
    {
      id: "distorted_wall",
      label: "Distorted Decoration",
      x: 345,
      y: 205,
    },
  ];

  let activeClues = [];
  let cycleNumber = 0;

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  window.ClueSystem = {
    generateCycle(count = 3) {
      cycleNumber += 1;
      const clampedCount = Math.max(2, Math.min(ALL_CLUES.length, count));
      activeClues = shuffle(ALL_CLUES).slice(0, clampedCount);
      return activeClues;
    },

    getCycleNumber() {
      return cycleNumber;
    },

    getActiveClues() {
      return activeClues;
    },

    isClueActive(id) {
      return activeClues.some((clue) => clue.id === id);
    },
  };

  // Initialize first cycle on load
  window.ClueSystem.generateCycle(3);
})();
