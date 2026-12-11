// Collin McQuade
// Final Project WIP2
// Title: Portfolio Map
// Building from: Short Study 7
//
// Instructions:
// Click and drag to move around space.
// Hover over a black hole to light it up.
// Click a black hole to open it, then click the X to close it.
//
// Sources
// mouseDragged() - p5js.org/reference/p5/mouseDragged
// for...of loop - developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of

let camX = 0;
let camY = 0;
let spots = [];
let currentScreen = "map";

function setup() {
  createCanvas(windowWidth, windowHeight);
  spots.push(new PortfolioSpot(300, 300, 120, 120));
  spots.push(new PortfolioSpot(600, 150, 160, 160));
  spots.push(new PortfolioSpot(100, 450, 140, 140));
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
      //make dots near the center of the screen bigger than dots farther away,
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
  // move the camera by the distance the mouse has moved since the last frame
  camX += mouseX - pmouseX;
  camY += mouseY - pmouseY;
}

function mousePressed() {
  if (currentScreen === "map") {
    for (let spot of spots) {
      if (spot.isHovered()) {
        currentScreen = "puzzle";
      }
    }
    
  } else if (currentScreen === "puzzle") {
    // puzzle interaction
    let d = dist(mouseX, mouseY, width / 2 + 270, height / 2-170);
    if (d < 20) {
      //click on the "X" button
      currentScreen = "map";
    }
  }
}
function draw() {
  background(8, 6, 24);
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
    text("X", width / 2 + 270, height / 2-170);
  }
}
  
class PortfolioSpot {
  // Represents a placehodler protfolio piece at a postion in the world.
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }
  // draws this spot at its tored postion and size in the wold.
  display() {
    stroke(170, 90, 255);
    strokeWeight(6);
    circle(this.x, this.y, this.w);
}

// returns true if the mouse is currently over this spot, false otherwise
  isHovered() {
    let worldMouseX = mouseX - camX;
    let worldMouseY = mouseY - camY;
    let d = dist(worldMouseX, worldMouseY, this.x, this.y);
    return d < this.w / 2;
  }
}
