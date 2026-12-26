(function () {
  "use strict";

  const keys = new Set();
  let interactPressed = false;
  let comparePressed = false;

  const MOVE_KEYS = new Set([
    "KeyW",
    "KeyA",
    "KeyS",
    "KeyD",
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
  ]);

  const INTERACT_KEYS = new Set(["KeyE", "Space", "Enter"]);
  const COMPARE_KEYS = new Set(["Tab", "KeyQ"]);

  window.addEventListener("keydown", (event) => {
    if (MOVE_KEYS.has(event.code)) {
      event.preventDefault();
      keys.add(event.code);
    } else if (INTERACT_KEYS.has(event.code) && !event.repeat) {
      event.preventDefault();
      interactPressed = true;
    } else if (COMPARE_KEYS.has(event.code) && !event.repeat) {
      event.preventDefault();
      comparePressed = true;
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
  });

  window.addEventListener("blur", () => {
    keys.clear();
    interactPressed = false;
    comparePressed = false;
  });

  window.Input = {
    consumeInteract() {
      if (interactPressed) {
        interactPressed = false;
        return true;
      }
      return false;
    },

    consumeCompare() {
      if (comparePressed) {
        comparePressed = false;
        return true;
      }
      return false;
    },

    getMoveVector() {
      let dx = 0;
      let dy = 0;

      if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;
      if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;

      if (dx !== 0 && dy !== 0) {
        const inv = 1 / Math.SQRT2;
        dx *= inv;
        dy *= inv;
      }

      return { dx, dy };
    },
  };
})();
