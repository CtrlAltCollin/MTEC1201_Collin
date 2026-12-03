/* Collin McQuade
Title: Pumpkin Evolution Organizer 
Theme: Jack-o-lantern / Halloween series — the pumpkin's face changes
mood depending on what key you press, and its eyes follow your mouse. It also now thinks about candy, and the background changes to match the candy it is thinking about. Now show the current candy in the top right corner.
Instructions: press SPACE to begin. Press 1 for a normal face, 2 for
an angry face, 3 for a surprised face. C will make the pumpkin think about candy. Press E to end, press R to
restart from the beginning.
*/

let mood = 1; // 1 = normal, 2 = angry, 3 = surprised
let candy = 0; // 0=candy corn, 1=lifesaver, 2=lollipop
let candyNames = ["candy corn", "lifesaver", "lollipop"]; // candy names matching the candy variable
let patternColors = ["rgb(60, 40, 0)", "maroon", "indigo"]; // colors for the background pattern
let gamestate = "start"; // start, play, end

let mouthSize = 110; // controls how big the mouth is drawn
let growingMouth = true; // tracks if the mouth is getting bigger or smaller

function setup() {
  createCanvas(700, 500);
  textFont("Impact");
}

function draw() {
  if (gamestate === "start") {
    showStartScreen();
  } else if (gamestate === "play") {
    showPumpkin();
  } else if (gamestate === "end") {
    showEndScreen();
  }
}

function showStartScreen() {
  background("black");
  fill("orange");
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Pumpkin Mood Swings", 350, 220);
  textSize(16);
  text("Press SPACE to start", 350, 270);
}

function showEndScreen() {
  background("black");
  fill("orange");
  textAlign(CENTER, CENTER);
  textSize(32);
  text("The End", 350, 220);
  textSize(16);
  text("Press R to restart", 350, 270);
}

function showPumpkin() {
  background("black");
  drawPattern();
  fill("orange");
  ellipse(350, 250, 700, 500);
  noStroke();

  // bottom ridges (3 small curves chained together)
  fill("silver");
  ellipse(117, 565, 320, 200);
  ellipse(350, 565, 320, 200);
  ellipse(583, 565, 320, 200);

  // inner pumpkin circle lighter
  fill("Goldenrod");
  ellipse(350, 250, 500, 450);

  // inner pumpkin circle
  fill("darkorange");
  ellipse(350, 250, 350, 500);

  //stem
  fill("Green");
  rect(345, 1, 30, 20);


 fill("black");
  // left eye
  triangle(150,160, 100,260, 200,260);

  // right eye
  triangle(550,160, 500,260, 600,260);

  // pupils that follow the cursor
  drawPupils(150, 220);
  drawPupils(550, 220);

  // eyebrows change position depending on mood
  drawEyebrows();

  // nose
  triangle(350,220, 320,280, 380,280);

  // mouth changes depending on the current mood
  drawExpression(mood);
  drawThoughtBubble();
  drawCandy();
  fill("white");
  textSize(16);
  text(candyNames[int(candy)], 610, 20);

  // on-screen instructions while the pumpkin is active
  fill("black");
  textAlign(CENTER, CENTER);
  textSize(14);
  text("1 = Normal   2 = Angry   3 = Surprised   E = End   C = Candy", 350, 60);
}

function drawPupils(eyex, eyey) {
  // direction from the eye to the mouse
  let dx = mouseX - eyex;
  let dy = mouseY - eyey;

  // shrink that distance down so the pupil only shifts a little
  let pupilX = eyex + dx / 15;
  let pupilY = eyey + dy / 15;

  fill("white");
  ellipse(pupilX, pupilY, 14, 14);
  fill("black");
  ellipse(pupilX, pupilY, 6, 6);
}

function drawEyebrows() {
  fill("black");
  if (mood === 1) {
    // normal: resting position
    rect(100, 130, 100, 15);
    rect(500, 130, 100, 15);
  } else if (mood === 2) {
    // angry: pulled down low, furrowed
    rect(100, 150, 100, 15);
    rect(500, 150, 100, 15);
  } else {
    // surprised: raised up high
    rect(100, 100, 100, 15);
    rect(500, 100, 100, 15);
  }
}

function keyPressed() {
  if (gamestate === "start") {
    if (key === " ") {
      gamestate = "play";
    }
  } else if (gamestate === "play") {
    if (key === "1") {
      mood = 1;
    } else if (key === "2") {
      mood = 2;
    } else if (key === "3") {
      mood = 3;
    } else if (key === "e" || key === "E") {
      gamestate = "end";
    } else if (key === "c" || key === "C") {
      candy = random(3);
    }

  } else if (gamestate === "end") {
    if (key === "r" || key === "R") {
      resetSketch();
    }
  }
}

function resetSketch() {
  mood = 1;
  gamestate = "start";
  mouthSize = 110;
  growingMouth = true;
}

function drawExpression(currentMood) {
  if (currentMood === 1) {
    // normal mouth: red with sharp white teeth, slowly pulsing size
    fill("red");
    if (growingMouth) {
      mouthSize = mouthSize + 1;
      if (mouthSize > 120) {
        growingMouth = false;
      }
    } else {
      mouthSize = mouthSize - 1;
      if (mouthSize < 100) {
        growingMouth = true;
      }
    }
    ellipse(350, 360, 420, mouthSize);
    fill("white");
    triangle(180,400, 205,320, 230,400);
    triangle(260,400, 285,320, 310,400);
    triangle(340,400, 365,320, 390,400);
    triangle(420,400, 445,320, 470,400);
  } else if (currentMood === 2) {
    // angry mouth: clenched black snarl with two fangs
    fill("black");
    rect(250, 350, 200, 30);
    fill("white");
    triangle(260,380, 280,420, 300,380);
    triangle(400,380, 420,420, 440,380);
  } else {
    // surprised mouth: round open "O"
    fill("black");
    ellipse(350, 370, 90, 110);
  }
}
function drawThoughtBubble() {
  fill("white");
  ellipse(610, 70, 140, 70);
  ellipse(640, 100, 40, 30);
  ellipse(620, 120, 20, 15);
}
function drawCandy() {
  if (candy < 1) {
    // candy corn
    stroke("black");
    strokeWeight(2);
    fill("yellow");
    triangle(610,45, 590, 95, 630, 95);
    fill("orange");
    triangle(610,45, 600, 70, 620, 70);
    fill("white");
    triangle(610,45, 605, 55, 615, 55);
    noStroke();

  } else if (candy < 2) {
    // lifesaver
    stroke("black");
    strokeWeight(2);
    fill("red");
    ellipse(610, 70, 50, 50);
    fill("white");
    ellipse(610, 70, 20, 20);
    noStroke();

  } else if (candy < 3) {
    // lollipop
    stroke("black");
    strokeWeight(2);
    fill("purple");
    ellipse(610, 70, 50, 50);
    fill("white");
    rect(608, 95, 4, 50);
    noStroke();

  } 
}
function drawPattern() {
  fill(patternColors[int(candy)]);
 if (candy < 1) {
    //zigzag pattern
    let y = 0; while (y < 500) {
    for (let x = 0; x < 700; x = x + 80) {
      triangle(x, y + 80, x + 40, y, x + 80, y + 80);
    }
    y = y + 80;
  }
  } else if (candy < 2) {
    //circle pattern    
    let y = 0; while (y < 500) {
    for (let x = 0; x < 700; x = x + 80) {
      ellipse(x + 40, y + 40, 60, 60);
    }
    y = y + 80;
  }
  } else if (candy < 3) {
    //striped pattern    
    let y = 0; while (y < 500) {
    for (let x = 0; x < 700; x = x + 80) {
      rect(x, 0, 40, 500);
    }
    y = y + 80;
  }
  }
}