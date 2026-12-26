(function () {
  "use strict";

  const OBJECTS = [
    {
      id: "door13",
      name: "Door 13",
      x: 480,
      y: 365,
      promptY: 142,
      radius: 55,
      message:
        "The brass '13' is ice cold. A heavy deadbolt holds it shut from the other side.",
    },
    {
      id: "closet",
      name: "Boarded Door",
      x: 95,
      y: 395,
      promptY: 168,
      radius: 65,
      message:
        "Thick wooden planks are nailed across the frame. Something scratched the inside.",
    },
    {
      id: "bed",
      name: "Iron-Frame Bed",
      x: 255,
      y: 382,
      promptY: 278,
      radius: 65,
      message:
        "Damp, stained sheets. The mattress is still slightly indented.",
    },
    {
      id: "painting",
      name: "Crooked Painting",
      x: 345,
      y: 365,
      promptY: 170,
      radius: 50,
      message:
        "A faded portrait of an empty hallway. It feels like something is watching from it.",
    },
    {
      id: "tallies",
      name: "Wall Etchings",
      x: 576,
      y: 365,
      promptY: 198,
      radius: 48,
      message:
        "Five frantic lines scratched into the plaster. Whoever was here stopped counting.",
    },
    {
      id: "desk",
      name: "Wooden Desk",
      x: 690,
      y: 382,
      promptY: 248,
      radius: 68,
      message:
        "Dust coats the desk. The lamp cord has been cut cleanly at the base.",
    },
    {
      id: "papers",
      name: "Scattered Papers",
      x: 455,
      y: 420,
      promptY: 385,
      radius: 45,
      message:
        "Torn journal pages: 'Don't let the light go out. Stay away from Door 13.'",
    },
  ];

  let activeTarget = null;
  let activeMessage = null;
  let messageTimer = 0;

  function findNearestObject(px, py) {
    let best = null;
    let bestDist = Infinity;

    for (const obj of OBJECTS) {
      const dist = Math.hypot(px - obj.x, py - obj.y);
      if (dist <= obj.radius && dist < bestDist) {
        best = obj;
        bestDist = dist;
      }
    }
    return best;
  }

  window.Interactions = {
    update(dt, player) {
      activeTarget = findNearestObject(player.x, player.y);

      if (messageTimer > 0) {
        messageTimer -= dt;
        if (messageTimer <= 0) {
          activeMessage = null;
        }
      }

      if (window.Input.consumeInteract()) {
        if (activeTarget) {
          if (activeMessage && activeMessage.id === activeTarget.id) {
            activeMessage = null;
            messageTimer = 0;
          } else {
            activeMessage = activeTarget;
            messageTimer = 5.0;
          }
        } else {
          activeMessage = null;
          messageTimer = 0;
        }
      }
    },

    render(ctx, width, height) {
      // Interaction prompt above nearby object
      if (activeTarget) {
        const label = `[E] Inspect ${activeTarget.name}`;
        ctx.save();
        ctx.font = 'bold 12px "Courier New", Courier, monospace';
        const textWidth = ctx.measureText(label).width;
        const boxW = textWidth + 18;
        const boxH = 24;
        const bx = Math.max(12, Math.min(width - boxW - 12, activeTarget.x - boxW / 2));
        const by = activeTarget.promptY;

        ctx.fillStyle = "rgba(8, 8, 12, 0.86)";
        ctx.fillRect(bx, by, boxW, boxH);
        ctx.strokeStyle = "#7a141b";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, boxW, boxH);

        ctx.fillStyle = "#e2dcd0";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, bx + boxW / 2, by + boxH / 2 + 1);
        ctx.restore();
      }

      // Inspection message box at bottom
      if (activeMessage) {
        ctx.save();
        const boxW = Math.min(720, width - 60);
        const boxH = 74;
        const bx = (width - boxW) / 2;
        const by = height - boxH - 18;

        ctx.fillStyle = "rgba(7, 7, 10, 0.92)";
        ctx.fillRect(bx, by, boxW, boxH);
        ctx.strokeStyle = "#5c161b";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, by, boxW, boxH);

        ctx.fillStyle = "#b54249";
        ctx.font = 'bold 13px "Courier New", Courier, monospace';
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText(activeMessage.name.toUpperCase(), bx + 16, by + 12);

        ctx.fillStyle = "#d6d0c4";
        ctx.font = '14px "Courier New", Courier, monospace';
        ctx.fillText(activeMessage.message, bx + 16, by + 36);
        ctx.restore();
      }
    },
  };
})();
