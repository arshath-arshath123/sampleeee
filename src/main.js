(function () {
  "use strict";

  const config = window.GAME_CONFIG;
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = config.width;
  canvas.height = config.height;

  const state = {
    elapsed: 0,
    lastTimestamp: 0,
    flickerAlpha: 1,
    nextFlickerTime: 0.8,
  };

  /**
   * Update game state for the current frame.
   * @param {number} dt - Delta time in seconds.
   */
  function update(dt) {
    state.elapsed += dt;

    if (state.elapsed >= state.nextFlickerTime) {
      state.flickerAlpha = 0.72 + Math.random() * 0.28;
      state.nextFlickerTime = state.elapsed + 0.08 + Math.random() * 0.45;
    }

    window.Player.update(dt);
    window.Interactions.update(dt, window.Player);
    window.RoomComparison.update();
    window.RoomSelection.update(dt);
  }

  /**
   * Render the dark horror atmosphere and initial scene.
   * @param {CanvasRenderingContext2D} context
   */
  function render(context) {
    const { width, height, colors } = config;

    context.fillStyle = colors.background;
    context.fillRect(0, 0, width, height);

    window.RoomEnvironment.render(
      context,
      width,
      height,
      state.elapsed,
      state.flickerAlpha
    );

    window.Player.render(context);
    window.Interactions.render(context, width, height);
    window.RoomComparison.render(context, width, height, state.elapsed);
    window.ScoreSystem.render(context);
    window.RoomSelection.render(context, width, height);
  }

  /**
   * Main requestAnimationFrame loop.
   * @param {number} timestamp
   */
  function gameLoop(timestamp) {
    if (!state.lastTimestamp) {
      state.lastTimestamp = timestamp;
    }

    const rawDt = (timestamp - state.lastTimestamp) / 1000;
    const dt = Math.min(rawDt, config.maxDeltaSeconds);
    state.lastTimestamp = timestamp;

    update(dt);
    render(ctx);

    window.requestAnimationFrame(gameLoop);
  }

  window.requestAnimationFrame(gameLoop);
})();
