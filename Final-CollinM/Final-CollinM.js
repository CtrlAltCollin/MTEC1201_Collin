// Collin McQuade
// Final
// Title: Portfolio Map
// Building from: Short Study 7
//
// Instructions:
// Click and drag to move around space.
// Hover over a black hole to light it up.
// Click a black hole to open it, then click the X to close it.
// R resets the project to the cover screen and locks all black holes again. ( i need to add that instruction on the cover screen)
//
// Sources
// Sources
// mouseDragged() - p5js.org/reference/p5/mouseDragged
// for...of loop - developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
// colorMode() - p5js.org/reference/p5/colorMode
// arc() - p5js.org/reference/p5/arc
// keyPressed() - p5js.org/reference/p5/keyPressed
// abs() - p5js.org/reference/p5/abs

let camX = 0;
let camY = 0;
let spots = [];
let currentScreen = "cover";
let selectedSpot = null;

function setup() {
  createCanvas(windowWidth, windowHeight);
  spots.push(new PortfolioSpot(250, 280, 180, 100, 200, "Work Space", "Projects and career work I've built."));
  spots.push(new PortfolioSpot(950, 120, 210, 115, 300, "Art Space", "Drawings, designs, and creative pieces."));
  spots.push(new PortfolioSpot(-250, 680, 190, 105, 60, "Skill Space", "Tools, software, and skills I use."));
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function drawGrid() {
  stroke(255, 235, 120);
  let startX = -camX;
  let endX = width - camX;
  let startY = -camY;
  let endY = height - camY;
  for (let x = startX; x < endX; x += 90) {
    for (let y = startY; y < endY; y += 90) {
      // make dots near the center of the screen bigger than dots farther away,
      // creating a bulging, sphere-like illusion instead of a flat grid
      let screenX = x + camX;
      let screenY = y + camY;
      let d = dist(screenX, screenY, width / 2, height / 2);
      let maxDist = dist(0, 0, width / 2, height / 2);
      let dotSize = map(d, 0, maxDist, 5, 1);
      strokeWeight(dotSize);
      point(x, y);
    }
  }
}

function mouseDragged() {
  if (currentScreen === "map") {
    // move the camera by the distance the mouse has moved since the last frame
    camX += mouseX - pmouseX;
    camY += mouseY - pmouseY;
  }
}

function mousePressed() {
  if (currentScreen === "cover") {
    currentScreen = "map";
    return;
  }

  if (currentScreen === "map") {
    for (let spot of spots) {
      if (spot.isHovered()) {
        selectedSpot = spot;
        if (spot.unlocked) {
          currentScreen = "info";
        } else {
          currentScreen = "puzzle";
        }
        return;
      }
    }
  } else if (currentScreen === "puzzle") {
    let d = dist(mouseX, mouseY, width / 2 + 270, height / 2 - 170);
    if (d < 20) {
      currentScreen = "map";
      return;
    }

    let guessHue = map(mouseX, 0, width, 0, 360, true);
    if (abs(guessHue - selectedSpot.targetHue) < 25) {
      selectedSpot.unlocked = true;
      currentScreen = "info";
    }
  } else if (currentScreen === "info") {
    let d = dist(mouseX, mouseY, width - 40, 40);
    if (d < 25) {
      currentScreen = "map";
    }
  }
}

function restartProject() {
  selectedSpot = null;
  currentScreen = "cover";
  camX = 0;
  camY = 0;
  for (let spot of spots) {
    spot.unlocked = false;
  }
}

function keyPressed() {
  if (key === "r" || key === "R") {
    restartProject();
  }
}

function draw() {
  background(8, 6, 24);
  if (currentScreen === "cover") {
    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(48);
    text("Portfolio Map", width / 2, height / 2 - 40);

    textSize(18);
    text("Drag to explore the space. Click the portals to go through them.", width / 2, height / 2 + 15);

    textSize(15);
    fill(190);
    text("Click anywhere to continue.", width / 2, height / 2 + 50);
    return;
  }

  // move the camera to the current position
  push();
  translate(camX, camY);
  drawGrid();
  for (let spot of spots) {
    if (spot.isHovered()) {
      fill(60, 20, 110);
    } else {
      fill(0);
    }
    spot.display();
  }
  pop();

  if (currentScreen === "puzzle") {
    fill(40, 20, 60);
    rectMode(CENTER);
    stroke(255);
    strokeWeight(4);
    rect(width / 2, height / 2, 600, 400);

    noStroke();
    fill(255);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("X", width / 2 + 270, height / 2 - 170);

    textSize(24);
    text("Unlock: " + selectedSpot.title, width / 2, height / 2 - 140);
    textSize(15);
    text("Move mouse left/right to match the color. Click to guess.", width / 2, height / 2 - 105);

    let guessHue = map(mouseX, 0, width, 0, 360, true);

    push();
    colorMode(HSB, 360, 100, 100);
    noStroke();
    fill(selectedSpot.targetHue, 80, 90);
    rect(width / 2 - 110, height / 2 + 10, 140, 140);

    fill(guessHue, 80, 90);
    rect(width / 2 + 110, height / 2 + 10, 140, 140);
    pop();

    fill(255);
    textSize(16);
    text("Target", width / 2 - 110, height / 2 + 105);
    text("Your Guess", width / 2 + 110, height / 2 + 105);
  } else if (currentScreen === "info") {
    // Full-screen white gallery room
    background(245);

    // Light gray floor
    rectMode(CORNER);
    noStroke();
    fill(225);
    rect(0, height * 0.68, width, height * 0.32);

    // Room corner lines for depth
    stroke(200);
    strokeWeight(2);
    line(width * 0.15, 0, width * 0.15, height * 0.68);
    line(width * 0.85, 0, width * 0.85, height * 0.68);
    line(width * 0.15, height * 0.68, width * 0.85, height * 0.68);
    line(width * 0.15, height * 0.68, 0, height);
    line(width * 0.85, height * 0.68, width, height);

    // Left pedestal + simple bust statue
    rectMode(CENTER);
    stroke(185);
    strokeWeight(2);
    fill(235);
    rect(width * 0.22, height * 0.72, 70, 120);
    fill(252);
    ellipse(width * 0.22, height * 0.72 - 78, 46, 28);
    circle(width * 0.22, height * 0.72 - 108, 34);

    // Right pedestal + simple sculpture
    fill(235);
    rect(width * 0.78, height * 0.72, 70, 120);
    fill(252);
    rect(width * 0.78, height * 0.72 - 85, 28, 50);
    circle(width * 0.78, height * 0.72 - 122, 32);

    // Framed centerpiece on the back wall
    fill(255);
    stroke(50);
    strokeWeight(4);
    rect(width / 2, height * 0.42, 320, 210);

    noStroke();
    fill(230);
    rect(width / 2, height * 0.42, 290, 180);

    // Room name
    fill(30);
    textAlign(CENTER, CENTER);
    textSize(32);
    text(selectedSpot.title, width / 2, height * 0.14);

    // Top-right X button to leave the room
    fill(30);
    textSize(32);
    text("X", width - 40, 40);
  }
}

class PortfolioSpot {
  // a placehodler protfolio piece at a postion in the world.
  constructor(x, y, w, h, targetHue, title, description) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.targetHue = targetHue;
    this.title = title;
    this.description = description;
    this.unlocked = false;
  }
  // draws this spot at its atored postion and size in the wold.
 display() {
    push();
    translate(this.x, this.y);

    // Outer oval black hole
    stroke(170, 90, 255);
    strokeWeight(6);
    ellipse(0, 0, this.w, this.h);

    // Spinning swirl inside
    noFill();
    stroke(210, 150, 255);
    strokeWeight(3);
    let a = frameCount * 0.03;
    arc(0, 0, this.w * 0.72, this.h * 0.72, a, a + PI);
    arc(0, 0, this.w * 0.45, this.h * 0.45, a + 1.5, a + 1.5 + PI);
    arc(0, 0, this.w * 0.2, this.h * 0.2, a + 3, a + 3 + PI);

    pop();
  }

isHovered() {
    let worldMouseX = mouseX - camX;
    let worldMouseY = mouseY - camY;
    let d = dist(worldMouseX, worldMouseY, this.x, this.y);
    return d < this.w / 2;
  }
}