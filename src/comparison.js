(function () {
  "use strict";

  // Subtle observation hotspots (visual clues without revealing which room is real)
  const CLUE_SPOTS = [
    { x: 345, y: 205 }, // Crooked painting
    { x: 576, y: 220 }, // Wall etchings
    { x: 590, y: 342 }, // Crooked chair
    { x: 480, y: 365 }, // Door 13 threshold
    { x: 495, y: 435 }, // Second floor paper
  ];

  let viewingAlternate = false;

  window.RoomComparison = {
    isViewingAlternate() {
      return viewingAlternate;
    },

    update() {
      if (window.Input.consumeCompare()) {
        viewingAlternate = !viewingAlternate;
        window.RoomEnvironment.toggleRoomType();
      }
    },

    render(ctx, width, height, elapsed) {
      // Subtle pulsing observation glints on suspicious details
      const pulse = 0.25 + Math.sin(elapsed * 2.6) * 0.15;
      ctx.save();
      for (const spot of CLUE_SPOTS) {
        ctx.strokeStyle = `rgba(190, 175, 145, ${pulse})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(spot.x, spot.y, 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Faint alternate-view border tint
      if (viewingAlternate) {
        ctx.strokeStyle = "rgba(110, 140, 115, 0.35)";
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, width - 6, height - 6);
      }

      // Minimal HUD indicator
      ctx.fillStyle = "rgba(8, 8, 12, 0.78)";
      ctx.fillRect(14, 14, 245, 42);
      ctx.strokeStyle = viewingAlternate ? "#4a6650" : "#4a2024";
      ctx.lineWidth = 1;
      ctx.strokeRect(14, 14, 245, 42);

      ctx.fillStyle = viewingAlternate ? "#a8c4ad" : "#d6d0c4";
      ctx.font = 'bold 12px "Courier New", Courier, monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(
        viewingAlternate ? "VIEW: ROOM B (ALTERNATE)" : "VIEW: ROOM A (CURRENT)",
        24,
        22
      );

      ctx.fillStyle = "#8a8278";
      ctx.font = '11px "Courier New", Courier, monospace';
      ctx.fillText("[TAB / Q] Compare Rooms", 24, 38);
      ctx.restore();
    },
  };
})();
