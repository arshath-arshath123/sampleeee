(function () {
  "use strict";

  const PLAYER_STATES = {
    IDLE: "idle",
    WALKING: "walking",
  };

  const FOOT_RADIUS_X = 14;
  const FLOOR_TOP = 362;
  const FLOOR_BOTTOM = 526;

  // Furniture collision boxes around their floor footprints
  const OBSTACLES = [
    { x: 170, y: 345, w: 170, h: 32 }, // Iron-frame bed
    { x: 620, y: 345, w: 136, h: 32 }, // Wooden desk
    { x: 582, y: 335, w: 36, h: 30 },  // Crooked chair
  ];

  function getWallBoundsAtY(y) {
    const t = Math.max(0, Math.min(1, (y - 355) / (540 - 355)));
    const minX = 140 * (1 - t) + FOOT_RADIUS_X;
    const maxX = 820 + 140 * t - FOOT_RADIUS_X;
    return { minX, maxX };
  }

  function collidesWithObstacle(x, y) {
    const left = x - FOOT_RADIUS_X;
    const right = x + FOOT_RADIUS_X;
    const top = y - 10;
    const bottom = y + 4;

    for (const box of OBSTACLES) {
      if (
        right > box.x &&
        left < box.x + box.w &&
        bottom > box.y &&
        top < box.y + box.h
      ) {
        return true;
      }
    }
    return false;
  }

  const player = {
    x: 480,
    y: 415,
    width: 28,
    height: 58,
    speed: 155,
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
      const { dx, dy } = window.Input.getMoveVector();

      if (dx !== 0 || dy !== 0) {
        this.setState(PLAYER_STATES.WALKING);
        if (dx < 0) this.facing = "left";
        if (dx > 0) this.facing = "right";

        // Move X and resolve collisions
        const nextX = this.x + dx * this.speed * dt;
        const boundsX = getWallBoundsAtY(this.y);
        const clampedX = Math.max(boundsX.minX, Math.min(boundsX.maxX, nextX));
        if (!collidesWithObstacle(clampedX, this.y)) {
          this.x = clampedX;
        }

        // Move Y and resolve collisions
        const nextY = this.y + dy * this.speed * dt;
        const clampedY = Math.max(FLOOR_TOP, Math.min(FLOOR_BOTTOM, nextY));
        const boundsY = getWallBoundsAtY(clampedY);
        const safeX = Math.max(boundsY.minX, Math.min(boundsY.maxX, this.x));
        if (!collidesWithObstacle(safeX, clampedY)) {
          this.y = clampedY;
          this.x = safeX;
        }
      } else {
        this.setState(PLAYER_STATES.IDLE);
      }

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
