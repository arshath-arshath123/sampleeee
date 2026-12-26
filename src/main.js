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
  }

  /**
   * Render the dark horror atmosphere and initial scene.
   * @param {CanvasRenderingContext2D} context
   */
  function render(context) {
    const { width, height, colors } = config;

    // Base darkness
    context.fillStyle = colors.background;
    context.fillRect(0, 0, width, height);

    // Subtle pulsing crimson/amber ambient light in the center
    const pulse = 0.85 + Math.sin(state.elapsed * 1.5) * 0.15;
    const glow = context.createRadialGradient(
      width / 2,
      height / 2,
      20,
      width / 2,
      height / 2,
      width * 0.45
    );
    glow.addColorStop(0, colors.ambientGlow);
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");

    context.save();
    context.globalAlpha = pulse * state.flickerAlpha;
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
    context.restore();

    // Vignette
    const vignette = context.createRadialGradient(
      width / 2,
      height / 2,
      height * 0.25,
      width / 2,
      height / 2,
      width * 0.65
    );
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, colors.vignetteEdge);
    context.fillStyle = vignette;
    context.fillRect(0, 0, width, height);

    // Title & status text
    context.save();
    context.textAlign = "center";
    context.textBaseline = "middle";

    context.globalAlpha = state.flickerAlpha;
    context.fillStyle = colors.textPrimary;
    context.font = 'bold 36px "Courier New", Courier, monospace';
    context.fillText("G0244: ROOM 13", width / 2, height / 2 - 14);

    context.globalAlpha = 0.75;
    context.fillStyle = colors.textMuted;
    context.font = '14px "Courier New", Courier, monospace';
    context.fillText("INITIALIZING...", width / 2, height / 2 + 24);
    context.restore();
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
