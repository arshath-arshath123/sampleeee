(function () {
  "use strict";

  const BASE_POINTS = 100;
  const TIME_BONUS_PER_SEC = 5;

  const stats = {
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    lastPointsAwarded: 0,
  };

  window.ScoreSystem = {
    recordSuccess(timeRemaining) {
      const bonus = Math.ceil(Math.max(0, timeRemaining)) * TIME_BONUS_PER_SEC;
      const earned = BASE_POINTS + bonus;
      stats.score += earned;
      stats.correctCount += 1;
      stats.lastPointsAwarded = earned;
      return earned;
    },

    recordFailure() {
      stats.wrongCount += 1;
      stats.lastPointsAwarded = 0;
    },

    getStats() {
      return { ...stats };
    },

    render(ctx) {
      const cycle = window.ClueSystem ? window.ClueSystem.getCycleNumber() : 1;

      ctx.save();
      ctx.fillStyle = "rgba(8, 8, 12, 0.78)";
      ctx.fillRect(14, 62, 245, 28);
      ctx.strokeStyle = "#3a2528";
      ctx.lineWidth = 1;
      ctx.strokeRect(14, 62, 245, 28);

      ctx.fillStyle = "#d6d0c4";
      ctx.font = '11px "Courier New", Courier, monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(
        `SCORE:${stats.score}  OK:${stats.correctCount}  ERR:${stats.wrongCount}  #${cycle}`,
        24,
        76
      );
      ctx.restore();
    },
  };
})();
