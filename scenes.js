// ============================================================
// scenes.js: Drawing Functions (Example 2)
// ============================================================
// This file contains display helpers only. Story state and
// choice flow live in game.js, while p5.js entry points live
// in sketch.js.
// ============================================================

function drawBackground(theme) {
  if (theme === "glass") {
    drawGlassBackground();
  } else if (theme === "kythra") {
    drawKythraBackground();
  } else {
    drawSpaceBackground();
  }
}

function drawSpaceBackground() {
  background(8, 10, 22);
  noStroke();
  for (let i = 0; i < 90; i++) {
    let x = (i * 97 + frameCount * 0.12) % width;
    let y = (i * 53) % height;
    let alpha = 80 + (i % 5) * 28;
    fill(210, 230, 255, alpha);
    circle(x, y, 1 + (i % 3));
  }

  fill(42, 20, 78, 90);
  circle(95, 95, 180);
  fill(10, 88, 112, 80);
  circle(width - 80, height - 40, 220);
}

function drawGlassBackground() {
  background(4, 22, 36);

  noStroke();
  for (let i = 0; i < 70; i++) {
    let x = (i * 83 + frameCount * 0.08) % width;
    let y = (i * 47) % height;
    fill(180, 235, 255, 70 + (i % 4) * 28);
    circle(x, y, 1 + (i % 2));
  }

  strokeWeight(1.5);
  for (let i = 0; i < 8; i++) {
    let x = i * 115 - 40;
    stroke(150, 240, 255, 55);
    line(x, 0, x + 190, height);
    stroke(210, 150, 255, 38);
    line(x + 70, height, x + 250, 0);
  }

  drawCrystalCluster(125, 355, 82, color(90, 230, 245, 120));
  drawCrystalCluster(675, 95, 66, color(190, 135, 255, 110));
  drawCrystalCluster(665, 365, 95, color(120, 245, 230, 95));
}

function drawCrystalCluster(x, y, size, col) {
  push();
  translate(x, y);
  stroke(220, 250, 255, 130);
  strokeWeight(1.5);
  fill(col);

  for (let i = 0; i < 5; i++) {
    let offset = (i - 2) * size * 0.22;
    let h = size * (0.7 + i * 0.12);
    beginShape();
    vertex(offset, -h);
    vertex(offset + size * 0.22, -h * 0.18);
    vertex(offset + size * 0.12, h * 0.28);
    vertex(offset - size * 0.14, h * 0.3);
    vertex(offset - size * 0.24, -h * 0.18);
    endShape(CLOSE);
  }

  pop();
}

function drawKythraBackground() {
  background(20, 24, 14);

  noStroke();
  fill(56, 43, 22);
  rect(0, height * 0.62, width, height * 0.38);

  for (let y = 35; y < height; y += 58) {
    for (let x = -30; x < width + 45; x += 68) {
      let offsetX = y % 116 === 35 ? 0 : 34;
      drawHiveCell(x + offsetX, y, 34);
    }
  }

  stroke(185, 140, 45, 120);
  strokeWeight(3);
  noFill();
  for (let i = 0; i < 9; i++) {
    let x = (i * 103 + frameCount * 0.16) % width;
    bezier(x, height, x - 30, 330, x + 60, 250, x + 15, 150);
  }

  drawChitinPlate(120, 360, 155, 80);
  drawChitinPlate(660, 120, 130, 70);

  noStroke();
  fill(150, 255, 70, 80);
  circle(610, 360, 80);
  fill(255, 176, 46, 90);
  circle(185, 110, 60);
}

function drawHiveCell(x, y, r) {
  push();
  translate(x, y);
  stroke(92, 76, 34, 75);
  strokeWeight(1.2);
  fill(44, 50, 25, 62);

  beginShape();
  for (let i = 0; i < 6; i++) {
    let angle = PI / 6 + i * TWO_PI / 6;
    vertex(cos(angle) * r, sin(angle) * r);
  }
  endShape(CLOSE);
  pop();
}

function drawChitinPlate(x, y, w, h) {
  push();
  translate(x, y);
  rotate(-0.18);
  fill(78, 54, 29, 160);
  stroke(180, 120, 48, 110);
  strokeWeight(2);
  beginShape();
  vertex(-w / 2, -h * 0.12);
  bezierVertex(-w * 0.35, -h * 0.55, w * 0.3, -h * 0.55, w / 2, -h * 0.08);
  bezierVertex(w * 0.35, h * 0.42, -w * 0.35, h * 0.5, -w / 2, -h * 0.12);
  endShape(CLOSE);
  pop();
}

function drawButton(x, y, w, h, label, isHovered) {
  push();
  rectMode(CENTER);
  fill(isHovered ? color(72, 102, 142) : color(32, 48, 76));
  stroke(isHovered ? color(190, 225, 255) : color(95, 128, 168));
  strokeWeight(2);
  rect(x, y, w, h, 8);

  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(16);
  text(label, x, y);
  pop();
}

function isMouseOver(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}

function getChoiceButtonX(index, totalChoices) {
  if (totalChoices === 1) return width / 2;
  return width / 2 - CHOICE_BTN_GAP / 2 + index * CHOICE_BTN_GAP;
}

function drawStoryPanel(heading, body, metaLabel) {
  push();
  textAlign(CENTER);
  noStroke();

  fill(140, 190, 230);
  textSize(14);
  text(metaLabel, width / 2, 82);

  fill(255);
  textSize(30);
  text(heading, width / 2, 118);

  fill(205, 216, 230);
  textSize(17);
  textLeading(25);
  text(body, 100, 158, 600, 150);
  pop();
}

function drawStartScreen() {
  textAlign(CENTER);
  noStroke();

  fill(255);
  textSize(34);
  text(STORY_TITLE, width / 2, 82);

  fill(205, 216, 230);
  textSize(17);
  textLeading(25);
  text(START_SCENE.text, 105, 132, 590, 178);

  drawButton(
    width / 2,
    START_BTN_Y,
    START_BTN_W,
    BTN_H,
    "Start Game",
    isMouseOver(width / 2, START_BTN_Y, START_BTN_W, BTN_H),
  );
}

function drawGameScreen(scene) {
  drawStoryPanel(scene.heading, scene.text, "LEVEL " + scene.level);

  fill(150, 180, 210);
  noStroke();
  textAlign(CENTER);
  textSize(14);
  text("Choose your next action", width / 2, 318);

  for (let i = 0; i < scene.choices.length; i++) {
    let x = getChoiceButtonX(i, scene.choices.length);
    drawButton(
      x,
      CHOICE_BTN_Y,
      CHOICE_BTN_W,
      BTN_H,
      scene.choices[i].label,
      isMouseOver(x, CHOICE_BTN_Y, CHOICE_BTN_W, BTN_H),
    );
  }
}

function drawEndingScreen(ending) {
  drawStoryPanel(ending.heading, ending.text, "ENDING");

  drawButton(
    width / 2,
    PLAY_AGAIN_BTN_Y,
    PLAY_AGAIN_BTN_W,
    BTN_H,
    "Play Again",
    isMouseOver(width / 2, PLAY_AGAIN_BTN_Y, PLAY_AGAIN_BTN_W, BTN_H),
  );
}
