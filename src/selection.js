(function () {
  "use strict";

  const CYCLE_DURATION = 30;

  let feedback = null; // { correct: boolean, text: string }
  let feedbackTimer = 0;
  let timeRemaining = CYCLE_DURATION;

  function startNextCycle() {
    window.ClueSystem.generateCycle(3);
    const nextType = Math.random() < 0.5 ? "real" : "fake";
    window.RoomEnvironment.setRoomType(nextType);
    timeRemaining = CYCLE_DURATION;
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

      timeRemaining = Math.max(0, timeRemaining - dt);
      if (timeRemaining <= 0) {
        if (window.ScoreSystem) window.ScoreSystem.recordFailure();
        feedback = {
          correct: false,
          text: "TIME'S UP — Room 13 shifts around you.",
        };
        feedbackTimer = 2.0;
        return;
      }

      const choice = window.Input.consumeChoice();
      if (choice) {
        const actual = window.RoomEnvironment.getRoomType();
        const correct = choice === actual;
        if (correct) {
          const earned = window.ScoreSystem
            ? window.ScoreSystem.recordSuccess(timeRemaining)
            : 100;
          feedback = {
            correct: true,
            text: `CORRECT (+${earned} pts) — You saw through the illusion.`,
          };
        } else {
          if (window.ScoreSystem) window.ScoreSystem.recordFailure();
          feedback = {
            correct: false,
            text: "WRONG — Room 13 deceives your eyes.",
          };
        }
        feedbackTimer = 2.4;
      }
    },

    render(ctx, width, height) {
      ctx.save();

      // Top-center countdown timer HUD
      const secondsLeft = Math.ceil(timeRemaining);
      const isUrgent = secondsLeft <= 8;
      const timerW = 130;
      const timerH = 38;
      const tx = (width - timerW) / 2;
      const ty = 14;

      ctx.fillStyle = "rgba(8, 8, 12, 0.82)";
      ctx.fillRect(tx, ty, timerW, timerH);
      ctx.strokeStyle = isUrgent ? "#8c2229" : "#4a2024";
      ctx.lineWidth = 1;
      ctx.strokeRect(tx, ty, timerW, timerH);

      ctx.fillStyle = isUrgent ? "#e06b72" : "#d6d0c4";
      ctx.font = 'bold 15px "Courier New", Courier, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`TIME: ${String(secondsLeft).padStart(2, "0")}s`, width / 2, ty + timerH / 2 + 1);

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
