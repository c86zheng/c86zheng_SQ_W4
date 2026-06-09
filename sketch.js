// ============================================================
// Week 4 Example 2: Branching Choice Story Game
// ============================================================

// ------------------------------------------------------------
// GAME STATES
// ------------------------------------------------------------
const STATE_START = "start";
const STATE_PLAY = "play";
const STATE_OVER = "over";

let gameState = STATE_START;

// ------------------------------------------------------------
// BUTTON LAYOUT
// ------------------------------------------------------------
const BTN_H = 52;

const START_BTN_W = 200;
const START_BTN_Y = 380;

const CHOICE_BTN_W = 210;
const CHOICE_BTN_GAP = 245;
const CHOICE_BTN_Y = 365;

const PLAY_AGAIN_BTN_W = 220;
const PLAY_AGAIN_BTN_Y = 380;

function setup() {
  createCanvas(800, 450);
  textFont("monospace");
}

function draw() {
  let backgroundTheme = gameState === STATE_START ? "space" : getCurrentTheme();
  drawBackground(backgroundTheme);

  if (gameState === STATE_START) {
    drawStartScreen();
  } else if (gameState === STATE_PLAY) {
    drawGameScreen(getCurrentScene());
  } else if (gameState === STATE_OVER) {
    drawEndingScreen(getCurrentEnding());
  }
}

function mousePressed() {
  if (gameState === STATE_START) {
    if (isMouseOver(width / 2, START_BTN_Y, START_BTN_W, BTN_H)) {
      gameState = STATE_PLAY;
    }
    return;
  }

  if (gameState === STATE_PLAY) {
    let scene = getCurrentScene();

    for (let i = 0; i < scene.choices.length; i++) {
      let x = getChoiceButtonX(i, scene.choices.length);
      if (isMouseOver(x, CHOICE_BTN_Y, CHOICE_BTN_W, BTN_H)) {
        chooseStoryOption(i);
        if (endingState !== null) {
          gameState = STATE_OVER;
        }
        return;
      }
    }
  }

  if (gameState === STATE_OVER) {
    if (isMouseOver(width / 2, PLAY_AGAIN_BTN_Y, PLAY_AGAIN_BTN_W, BTN_H)) {
      resetGame();
      gameState = STATE_START;
    }
  }
}
