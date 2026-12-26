(function () {
  "use strict";

  const PLAYER_STATES = {
    IDLE: "idle",
    WALKING: "walking",
  };

  const player = {
    x: 480,
    y: 415,
    width: 28,
    height: 58,
    speed: 145,
    state: PLAYER_STATES.IDLE,
    facing: "right",
    animTime: 0,

    setState(nextState) {
      if (this.state !== nextState) {
        this.state = nextState;
        this.animTime = 0;
      }
    },

    update(dt) {
      this.animTime += dt;
    },

    render(ctx) {
      const isWalking = this.state === PLAYER_STATES.WALKING;
      const walkCycle = isWalking ? Math.sin(this.animTime * 10) : 0;
      const idleBob = isWalking ? Math.abs(walkCycle) * -2.5 : Math.sin(this.animTime * 2.4) * 1.2;

      ctx.save();
      ctx.translate(this.x, this.y);

      // Ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 16, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Flip horizontally when facing left
      if (this.facing === "left") {
        ctx.scale(-1, 1);
      }

      ctx.translate(0, idleBob);

      // Legs
      const leftLegAngle = walkCycle * 0.45;
      const rightLegAngle = -walkCycle * 0.45;

      ctx.strokeStyle = "#1a1b22";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";

      ctx.save();
      ctx.translate(-4, -18);
      ctx.rotate(leftLegAngle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 17);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(4, -18);
      ctx.rotate(rightLegAngle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 17);
      ctx.stroke();
      ctx.restore();

      // Torso / Coat
      ctx.fillStyle = "#2b2d38";
      ctx.beginPath();
      ctx.roundRect(-10, -42, 20, 26, 4);
      ctx.fill();

      // Coat collar / scarf
      ctx.fillStyle = "#4d1a1f";
      ctx.fillRect(-8, -42, 16, 5);

      // Back arm
      ctx.save();
      ctx.translate(-8, -38);
      ctx.rotate(-walkCycle * 0.35);
      ctx.strokeStyle = "#23252e";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 15);
      ctx.stroke();
      ctx.restore();

      // Front arm
      ctx.save();
      ctx.translate(8, -38);
      ctx.rotate(walkCycle * 0.35);
      ctx.strokeStyle = "#323542";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 15);
      ctx.stroke();
      ctx.restore();

      // Head
      ctx.fillStyle = "#c9b8a6";
      ctx.beginPath();
      ctx.arc(0, -50, 8.5, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = "#181516";
      ctx.beginPath();
      ctx.arc(0, -52, 8.8, Math.PI, Math.PI * 2);
      ctx.fill();

      // Eye (facing direction)
      ctx.fillStyle = "#141418";
      ctx.beginPath();
      ctx.arc(3.5, -50, 1.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    },
  };

  window.PLAYER_STATES = PLAYER_STATES;
  window.Player = player;
})();
