# Decision Document

## Goal of the Work Session

The goal of this work session was to develop a branching choice story game using p5.js. I wanted the game to connect story scenes, player choices, endings, and visual backgrounds so that each path felt like part of the same science fiction world.

## What You Did

I created a three-level branching story game based on the story text. The player starts from the Aster Vale, chooses between the Glass Region and Kythra-9, then makes more decisions that lead to different final endings.

I organized the project into separate files so the story logic, drawing functions, and p5.js entry points were easier to manage. The story data and choices are stored in `game.js`, the visual screens and backgrounds are drawn in `scenes.js`, and the main setup, draw loop, and mouse interaction are handled in `sketch.js`.

I also added different background themes for different story paths. Space is used for the start screen, the Glass Region scenes use crystal and glass-style visuals, and the Kythra-9 scenes use insect-biotech-style visuals. This helped the background support the story instead of acting as a separate decoration.

## Decisions Made

### Decision 1

I decided to link the background style directly to the current story scene because the player should be able to feel which world they are exploring before reading every detail. When the story moves to the Glass Region, the background changes to a glass and crystal theme. When the story moves to Kythra-9, the background changes to a darker biological and insect-world theme.

### Decision 2

I decided to separate the story data from the drawing code because the project became easier to edit and test. Keeping the scenes, choices, and endings in `game.js` allowed me to revise the story without changing the visual layout code in `scenes.js`.

### Decision 3

I decided to use button-based choices instead of keyboard-only input because the game is centered on reading and decision making. Clickable choices make the branching structure clearer, and the player can see both options before selecting the next path.

## Tools / Resources Used

I used p5.js, JavaScript, HTML, CSS, the Week 4 branching story examples, browser console checking, trial-and-error testing, and GenAI support from OpenAI GPT-5.

## Verification

I tested that the start screen appears correctly and that clicking Start Game begins the story. I checked that each choice button moves to the correct next scene or ending. I also verified that the background theme changes based on the selected story path, especially when moving from the start screen into the Glass Region or Kythra-9.

I tested the Play Again button after reaching an ending and confirmed that it resets the game back to the start. I also checked that the story text, level labels, choice buttons, and ending text display clearly on the canvas.

## GenAI Declaration

I used GenAI. I used OpenAI GPT-5 to help review the project structure, connect the story decisions to the visual background design, organize the submission materials, and write this process document in a clear format.
