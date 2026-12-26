(function () {
  "use strict";

  const WALL_TOP = 88;
  const WALL_BOTTOM = 355;
  const WALL_LEFT = 140;
  const WALL_RIGHT = 820;

  let roomType = "real"; // "real" | "fake"

  const dustMotes = Array.from({ length: 28 }, (_, i) => ({
    x: 120 + ((i * 97) % 720),
    y: 90 + ((i * 53) % 360),
    r: 0.8 + (i % 3) * 0.5,
    speedY: 4 + (i % 5) * 1.8,
    drift: (i % 2 === 0 ? 1 : -1) * (3 + (i % 4)),
    phase: i * 0.7,
  }));

  function drawWallsAndFloor(ctx, width, height) {
    // Ceiling
    ctx.fillStyle = "#09090d";
    ctx.fillRect(0, 0, width, WALL_TOP);

    // Back wall
    const wallGrad = ctx.createLinearGradient(0, WALL_TOP, 0, WALL_BOTTOM);
    wallGrad.addColorStop(0, "#141318");
    wallGrad.addColorStop(0.65, "#1a181e");
    wallGrad.addColorStop(1, "#100f13");
    ctx.fillStyle = wallGrad;
    ctx.fillRect(WALL_LEFT, WALL_TOP, WALL_RIGHT - WALL_LEFT, WALL_BOTTOM - WALL_TOP);

    // Left angled wall
    ctx.fillStyle = "#100f14";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(WALL_LEFT, WALL_TOP);
    ctx.lineTo(WALL_LEFT, WALL_BOTTOM);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Right angled wall
    ctx.fillStyle = "#0e0d12";
    ctx.beginPath();
    ctx.moveTo(width, 0);
    ctx.lineTo(WALL_RIGHT, WALL_TOP);
    ctx.lineTo(WALL_RIGHT, WALL_BOTTOM);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Old wooden floor
    const floorGrad = ctx.createLinearGradient(0, WALL_BOTTOM, 0, height);
    floorGrad.addColorStop(0, "#171311");
    floorGrad.addColorStop(0.5, "#120e0c");
    floorGrad.addColorStop(1, "#080605");
    ctx.fillStyle = floorGrad;
    ctx.beginPath();
    ctx.moveTo(WALL_LEFT, WALL_BOTTOM);
    ctx.lineTo(WALL_RIGHT, WALL_BOTTOM);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Floorboards perspective lines
    ctx.strokeStyle = "rgba(0, 0, 0, 0.55)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const topX = WALL_LEFT + (WALL_RIGHT - WALL_LEFT) * t;
      const botX = width * t;
      ctx.beginPath();
      ctx.moveTo(topX, WALL_BOTTOM);
      ctx.lineTo(botX, height);
      ctx.stroke();
    }

    // Horizontal plank seams
    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    for (let y = WALL_BOTTOM + 28; y < height; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Baseboard trim
    ctx.fillStyle = "#0b090a";
    ctx.fillRect(WALL_LEFT, WALL_BOTTOM - 10, WALL_RIGHT - WALL_LEFT, 10);

    // Damp/mold stains on back wall
    ctx.fillStyle = "rgba(8, 12, 9, 0.35)";
    ctx.beginPath();
    ctx.ellipse(250, 210, 42, 65, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(690, 165, 34, 52, -0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawDoors(ctx) {
    // Main mysterious Door 13 on back wall
    const doorX = 435;
    const doorY = 155;
    const doorW = 90;
    const doorH = 190;

    // Frame
    ctx.fillStyle = "#0a0808";
    ctx.fillRect(doorX - 6, doorY - 6, doorW + 12, doorH + 6);

    // Door body
    ctx.fillStyle = "#221916";
    ctx.fillRect(doorX, doorY, doorW, doorH);

    // Door panels
    ctx.strokeStyle = "#130d0b";
    ctx.lineWidth = 2;
    ctx.strokeRect(doorX + 10, doorY + 14, doorW - 20, 62);
    ctx.strokeRect(doorX + 10, doorY + 90, doorW - 20, 82);

    // Brass "13" plate
    ctx.fillStyle = "#4b3b24";
    ctx.fillRect(doorX + 31, doorY + 26, 28, 16);
    ctx.fillStyle = "#9c8253";
    ctx.font = 'bold 11px "Courier New", Courier, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("13", doorX + 45, doorY + 34);

    // Handle & keyhole
    ctx.fillStyle = "#5c4a32";
    ctx.beginPath();
    ctx.arc(doorX + doorW - 14, doorY + 105, 4, 0, Math.PI * 2);
    ctx.fill();

    // Scratch marks on door
    ctx.strokeStyle = "rgba(10, 6, 6, 0.7)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(doorX + 20 + i * 5, doorY + 115);
      ctx.lineTo(doorX + 26 + i * 5, doorY + 145);
      ctx.stroke();
    }

    // Unusual shadow seeping from beneath Door 13 in the fake room
    if (roomType === "fake") {
      ctx.fillStyle = "rgba(4, 2, 5, 0.72)";
      ctx.beginPath();
      ctx.moveTo(doorX + 12, doorY + doorH);
      ctx.lineTo(doorX + doorW - 12, doorY + doorH);
      ctx.lineTo(doorX + doorW + 26, doorY + doorH + 58);
      ctx.lineTo(doorX - 18, doorY + doorH + 58);
      ctx.closePath();
      ctx.fill();
    }

    // Side boarded closet door (left wall)
    ctx.fillStyle = "#181210";
    ctx.beginPath();
    ctx.moveTo(42, 165);
    ctx.lineTo(95, 182);
    ctx.lineTo(95, 385);
    ctx.lineTo(42, 420);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#090707";
    ctx.stroke();

    // Wooden planks barring the side door
    ctx.fillStyle = "#2b2019";
    ctx.save();
    ctx.translate(68, 255);
    ctx.rotate(-0.18);
    ctx.fillRect(-32, -6, 64, 10);
    ctx.rotate(0.32);
    ctx.fillRect(-30, 28, 60, 10);
    ctx.restore();
  }

  function drawFurniture(ctx) {
    // Iron-frame bed (left-back)
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.beginPath();
    ctx.ellipse(255, 368, 95, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Headboard & footboard
    ctx.strokeStyle = "#2a2b30";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(175, 255);
    ctx.lineTo(175, 355);
    ctx.moveTo(335, 290);
    ctx.lineTo(335, 362);
    ctx.stroke();

    // Mattress & stained sheet
    ctx.fillStyle = "#2d2a26";
    ctx.fillRect(177, 305, 156, 32);
    ctx.fillStyle = "#3a352f";
    ctx.fillRect(182, 298, 42, 14); // pillow
    ctx.fillStyle = "rgba(70, 14, 16, 0.35)";
    ctx.beginPath();
    ctx.ellipse(265, 318, 24, 8, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Wooden desk (right-back)
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.beginPath();
    ctx.ellipse(690, 368, 78, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#241a15";
    ctx.fillRect(625, 292, 130, 12); // tabletop
    ctx.fillStyle = "#19110e";
    ctx.fillRect(632, 304, 10, 56); // left leg
    ctx.fillRect(738, 304, 10, 56); // right leg

    // Dusty desk lamp
    ctx.fillStyle = "#2f2f35";
    ctx.fillRect(712, 286, 18, 6);
    ctx.beginPath();
    ctx.moveTo(721, 286);
    ctx.lineTo(726, 266);
    ctx.lineTo(712, 262);
    ctx.strokeStyle = "#3b3b42";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Crooked wooden chair near desk (shifted & tilted oppositely in fake room)
    ctx.save();
    const chairAnomaly =
      roomType === "fake" &&
      (!window.ClueSystem || window.ClueSystem.isClueActive("furniture_placement"));
    if (chairAnomaly) {
      ctx.translate(575, 344);
      ctx.rotate(0.16);
    } else {
      ctx.translate(600, 342);
      ctx.rotate(-0.14);
    }
    ctx.fillStyle = "#211713";
    ctx.fillRect(-16, -26, 5, 48); // back post
    ctx.fillRect(-16, -2, 32, 6); // seat
    ctx.fillRect(11, 4, 5, 20); // front leg
    ctx.restore();
  }

  function drawDecorations(ctx) {
    const wallAnomaly =
      roomType === "fake" &&
      (!window.ClueSystem || window.ClueSystem.isClueActive("distorted_wall"));

    // Crooked framed painting on back wall (tilted oppositely in fake room)
    ctx.save();
    ctx.translate(345, 205);
    ctx.rotate(wallAnomaly ? 0.12 : -0.09);
    ctx.fillStyle = "#1d1612";
    ctx.fillRect(-28, -22, 56, 44);
    ctx.fillStyle = "#0e0f12";
    ctx.fillRect(-22, -16, 44, 32);
    ctx.strokeStyle = "#3a2c22";
    ctx.lineWidth = 2;
    ctx.strokeRect(-28, -22, 56, 44);
    ctx.restore();

    // Tally marks etched on back wall (missing in fake room)
    if (roomType === "real") {
      ctx.strokeStyle = "rgba(180, 170, 155, 0.22)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(568 + i * 5, 212);
        ctx.lineTo(568 + i * 5, 228);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(565, 225);
      ctx.lineTo(588, 214);
      ctx.stroke();
    }

    // Cobwebs in upper corners
    ctx.strokeStyle = "rgba(160, 160, 170, 0.14)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(WALL_LEFT, WALL_TOP);
      ctx.lineTo(WALL_LEFT + 48 - i * 8, WALL_TOP + i * 14);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(WALL_RIGHT, WALL_TOP);
      ctx.lineTo(WALL_RIGHT - 48 + i * 8, WALL_TOP + i * 14);
      ctx.stroke();
    }

    // Small cracked wall mirror above desk (unusual reflection in fake room)
    ctx.save();
    ctx.fillStyle = "#191c22";
    ctx.fillRect(700, 212, 36, 46);
    ctx.strokeStyle = "#3a3530";
    ctx.lineWidth = 2;
    ctx.strokeRect(700, 212, 36, 46);
    const reflectionAnomaly =
      roomType === "fake" &&
      (!window.ClueSystem || window.ClueSystem.isClueActive("unusual_reflection"));
    if (reflectionAnomaly) {
      ctx.fillStyle = "rgba(130, 30, 35, 0.42)";
      ctx.beginPath();
      ctx.arc(718, 232, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Scattered papers on floor (second sheet missing in fake room)
    ctx.fillStyle = "#6e685d";
    ctx.save();
    ctx.translate(415, 405);
    ctx.rotate(0.25);
    ctx.fillRect(-10, -7, 20, 14);
    ctx.restore();

    const paperAnomaly =
      roomType === "fake" &&
      (!window.ClueSystem || window.ClueSystem.isClueActive("moving_paper"));
    if (!paperAnomaly) {
      ctx.save();
      ctx.translate(495, 435);
      ctx.rotate(-0.35);
      ctx.fillRect(-9, -6, 18, 12);
      ctx.restore();
    }
  }

  function drawLighting(ctx, width, height, elapsed, flickerAlpha) {
    const swayX = Math.sin(elapsed * 1.1) * 4;
    const bulbX = width / 2 + swayX;
    const bulbY = 64;

    // Hanging cord & bulb
    ctx.strokeStyle = "#1c1c22";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(bulbX, bulbY);
    ctx.stroke();

    ctx.fillStyle = `rgba(235, 210, 160, ${0.75 * flickerAlpha})`;
    ctx.beginPath();
    ctx.arc(bulbX, bulbY + 4, 5, 0, Math.PI * 2);
    ctx.fill();

    // Flickering light cone (sickly cold tint in fake room)
    const coneGrad = ctx.createRadialGradient(bulbX, bulbY + 10, 10, bulbX, 290, 340);
    const lightAnomaly =
      roomType === "fake" &&
      (!window.ClueSystem || window.ClueSystem.isClueActive("flickering_light"));
    if (lightAnomaly) {
      coneGrad.addColorStop(0, `rgba(175, 205, 165, ${0.16 * flickerAlpha})`);
      coneGrad.addColorStop(0.55, `rgba(95, 120, 95, ${0.06 * flickerAlpha})`);
    } else {
      coneGrad.addColorStop(0, `rgba(220, 195, 140, ${0.18 * flickerAlpha})`);
      coneGrad.addColorStop(0.55, `rgba(140, 120, 90, ${0.07 * flickerAlpha})`);
    }
    coneGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(bulbX - 12, bulbY + 4);
    ctx.lineTo(bulbX + 12, bulbY + 4);
    ctx.lineTo(bulbX + 310, height);
    ctx.lineTo(bulbX - 310, height);
    ctx.closePath();
    ctx.fill();

    // Floating dust motes
    ctx.fillStyle = `rgba(210, 200, 185, ${0.22 * flickerAlpha})`;
    for (const mote of dustMotes) {
      const y = ((mote.y + elapsed * mote.speedY) % 360) + 80;
      const x = mote.x + Math.sin(elapsed + mote.phase) * mote.drift;
      ctx.beginPath();
      ctx.arc(x, y, mote.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Heavy horror vignette
    const vignette = ctx.createRadialGradient(
      width / 2,
      height / 2,
      height * 0.24,
      width / 2,
      height / 2,
      width * 0.62
    );
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, "rgba(0, 0, 0, 0.88)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }

  window.RoomEnvironment = {
    setRoomType(type) {
      roomType = type === "fake" ? "fake" : "real";
    },
    getRoomType() {
      return roomType;
    },
    toggleRoomType() {
      roomType = roomType === "real" ? "fake" : "real";
      return roomType;
    },
    render(ctx, width, height, elapsed, flickerAlpha) {
      drawWallsAndFloor(ctx, width, height);
      drawDoors(ctx);
      drawFurniture(ctx);
      drawDecorations(ctx);
      drawLighting(ctx, width, height, elapsed, flickerAlpha);
    },
  };
})();
