(function () {
  "use strict";

  let feedback = null; // { correct: boolean, text: string }
  let feedbackTimer = 0;

  function startNextCycle() {
    window.ClueSystem.generateCycle(3);
    const nextType = Math.random() < 0.5 ? "real" : "fake";
    window.RoomEnvironment.setRoomType(nextType);
  }

  window.RoomSelection = {
    update(dt) {
      if (feedbackTimer > 0) {
        feedbackTimer -= dt;
        if (feedbackTimer <= 0) {
          feedback = null;
          startNextCycle();
        }
        return;
      }

      const choice = window.Input.consumeChoice();
      if (choice) {
        const actual = window.RoomEnvironment.getRoomType();
        const correct = choice === actual;
        feedback = {
          correct,
          text: correct
            ? "CORRECT — You saw through the illusion."
            : "WRONG — Room 13 deceives your eyes.",
        };
        feedbackTimer = 2.4;
      }
    },

    render(ctx, width, height) {
      ctx.save();

      // Top-right choice HUD
      const boxW = 225;
      const boxH = 58;
      const bx = width - boxW - 14;
      const by = 14;

      ctx.fillStyle = "rgba(8, 8, 12, 0.78)";
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.strokeStyle = "#4a2024";
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, boxW, boxH);

      ctx.fillStyle = "#b8b0a4";
      ctx.font = 'bold 11px "Courier New", Courier, monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("IDENTIFY CURRENT VIEW:", bx + 12, by + 10);

      ctx.fillStyle = "#d6d0c4";
      ctx.font = '12px "Courier New", Courier, monospace';
      ctx.fillText("[1] Real Room   [2] Fake Room", bx + 12, by + 30);

      // Validation feedback banner
      if (feedback) {
        const bannerW = 460;
        const bannerH = 44;
        const rx = (width - bannerW) / 2;
        const ry = 76;

        ctx.fillStyle = "rgba(8, 8, 12, 0.92)";
        ctx.fillRect(rx, ry, bannerW, bannerH);
        ctx.strokeStyle = feedback.correct ? "#4e8a5c" : "#8c2229";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(rx, ry, bannerW, bannerH);

        ctx.fillStyle = feedback.correct ? "#9ad4a8" : "#e07b82";
        ctx.font = 'bold 14px "Courier New", Courier, monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(feedback.text, width / 2, ry + bannerH / 2);
      }

      ctx.restore();
    },
  };
})();
