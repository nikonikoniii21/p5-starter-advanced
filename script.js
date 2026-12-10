// 1
// 22
// 333
// 4444
// 55555
//  python -m http.server

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

let ballAdder = false;

let speedMass = false;
let ballsGo = true;
let ballStroke = true;
let menu = false;
let colorChanger = false;
let massChanger = 1;
let topSpeedAll = 60;
let pureColors = false;
let frictionAll = 0.99;
let alpha = 255;
let torrus = false;
let allBalls = [];
let numBalls = 63;
let extraScreen = 20;
let gravity = true;

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function keyPressed() {

  if (key === 'a') {
    if (alpha == 255) {
      alpha = 1;
    } else {
      alpha = 255;
    }
  }

  if (key === 'g') {
    gravity = !gravity;
  }

  if (key === 'f') {
    if (frictionAll == 0.99) {
      frictionAll = 1;
    } else {
      frictionAll = 0.99;
    }
  }

  if (key === 'd') {
    torrus = !torrus;
  }

  if (key === 'w') {
    pureColors = !pureColors;
  }

  if (key === 'b') {
    ballAdder = !ballAdder
    console.log("balladder");
  }

  if (key === 'm') {
    massChanger++
    if (massChanger > 3) { massChanger = 1 }
  }

  if (key === 'n') {
    menu = !menu
  }

  if (key === '1') {
    colorChanger = !colorChanger
  }

  if (key === 'e') {
    ballStroke = !ballStroke;
  }

  if (key === 't') {
    ballsGo = !ballsGo;
  }

  if (key === 'v') {
    speedMass = !speedMass;
  }
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function createBall() {
  numBalls++
  allBalls.push(new Ball(random(width), random(height), 31));
}

function setup() {
  createCanvas(windowWidth - extraScreen, windowHeight - extraScreen);
  background(60);

  for (let i = 0; i < numBalls; i++) {
    allBalls.push(new Ball(random(width), random(height), 31));
  }
}

function draw() {
  if (ballsGo) {
    background(60, alpha);
    for (let i = 0; i < numBalls; i++) {
      allBalls[i].update();   // Calculate physics
      allBalls[i].checkKeys(); // Check for keyboard input
      allBalls[i].display();    // Draw the ball
      // allBalls[i].camera();
    }
    if (menu) {
      textSize(32);
      fill('#d2d5e7');
      text('1 - Color Changing = ' + colorChanger, 6, 32);
      text('Q - At Mouse = ' + (keyIsDown(81)), 6, 64);
      text('W - Max Colors = ' + pureColors, 6, 96);
      text('R - Pos Reset = ' + (keyIsDown(82)), 6, 128);
      text('A - Alpha = ' + alpha, 6, 160);
      text('S - Size Reset = ' + (keyIsDown(83)), 6, 192);
      text('D - Torrus = ' + torrus, 6, 224);
      text('F - Friction = ' + frictionAll, 6, 256);
      text('G - Gravity = ' + gravity, 6, 288);
      text('M - Mass Changer = ' + massChanger, 6, 320);
      text('SPACE - Vel Reset = ' + (keyIsDown(32)), 6, 352);
      text('E - Ball Stroke = ' + ballStroke, 6, 384);
      text('T - Pause = ' + ballsGo, 6, 416);
      text('C - Clear = ' + (keyIsDown(67)), 6, 448);
      text('V - Mass Vel = ' + speedMass, 6, 480);

      // \n for new line \t
      // '#bd59a4'
    }
  }
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

class Ball {
  constructor(x, y, r) {
    this.pos = createVector(x, y);
    this.vel = createVector(random(0, this.topSpeed), random(0, this.topSpeed));
    this.acc = createVector(0, 0);
    // this.r = random(31, 255);
    this.r = random(15, 127);
    this.friction = frictionAll;
    // this.topSpeed = 127 - this.r;
    this.topSpeed = topSpeedAll;
    this.red = random(0, 255);
    this.blue = random(0, 255);
    this.green = random(0, 255);

    //////////// camera stuff
    // this.tX = 0
    // this.tY = 0 
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  
  changeColors() {
    if (colorChanger) {
      if (pureColors) {
        this.red = random([0, 255]);
        this.green = random([0, 255]);
        this.blue = random([0, 255]);
      } else {
        this.red = random(0, 255);
        this.green = random(0, 255);
        this.blue = random(0, 255);
      }  
    }
  }

  changeSize() {
    if (massChanger == 1) {

    } else if (massChanger == 2) {
      this.r = this.r + 2
    } else if (massChanger == 3) {
      this.r = this.r - 2
    }

  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  checkEdges() {
    if (torrus) {

      if (this.pos.x > windowWidth - extraScreen + (this.r / 2)) {
        this.pos.x = 0 - this.r / 2
      }

      if (this.pos.x < - (this.r / 2)) {
        this.pos.x = windowWidth - extraScreen + (this.r / 2)
      }

      if (this.pos.y > windowHeight - extraScreen + (this.r / 2)) {
        this.pos.y = 0 - this.r / 2
      }

      if (this.pos.y < - (this.r / 2)) {
        this.pos.y = windowHeight - extraScreen + (this.r / 2)
      }

    } else {

      if (this.pos.x > windowWidth - extraScreen - (this.r / 2)) {
        this.pos.x = windowWidth - extraScreen - (this.r / 2)
        this.vel.x *= -1;
        this.changeColors();
        this.changeSize();
      }
      if (this.pos.x < this.r / 2) {
        this.pos.x = this.r / 2
        this.vel.x *= -1;
        this.changeColors();
        this.changeSize();
      }

      if (this.pos.y > windowHeight - extraScreen - (this.r / 2)) {
        this.pos.y = windowHeight - extraScreen - (this.r / 2)
        this.vel.y *= -1;
        this.changeColors();
        this.changeSize();
      }
      if (this.pos.y < this.r / 2) {
        this.pos.y = this.r / 2
        this.vel.y *= -1;
        this.changeColors();
        this.changeSize();
      }

    }

    // for(let i = 0; i < allBalls.length; i++){
    //     if(allBalls[i].pos.dist < allBalls[i].r + this.r) {
    //       this.vel.x *= -1;
    //       this.vel.y *= -1;
    //     }
    // } 
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  // Method to check keyboard input and apply forces
  checkKeys() {
    let forceMagnitude = 4;

    if (keyIsDown(LEFT_ARROW)) this.applyForce(createVector(-forceMagnitude, 0));
    if (keyIsDown(RIGHT_ARROW)) this.applyForce(createVector(forceMagnitude, 0));
    if (keyIsDown(UP_ARROW)) this.applyForce(createVector(0, -forceMagnitude));
    if (keyIsDown(DOWN_ARROW)) this.applyForce(createVector(0, forceMagnitude));

    if (keyIsDown(32)) this.vel.x = random(-this.topSpeed, this.topSpeed);  // space
    if (keyIsDown(32)) this.vel.y = random(-this.topSpeed, this.topSpeed);  // space

    if (keyIsDown(81)) { this.pos.x = mouseX; this.pos.y = mouseY; } // q

    if (keyIsDown(82)) { this.pos.x = random(0, windowWidth); this.pos.y = random(0, windowHeight); this.changeColors();} // use r to reset positions and colors and bg

    if (keyIsDown(83)) { this.r = random(15, 127) } // s to reset size

    if(keyIsDown(67)) { background(60) } // c
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  // The "Force" pattern: Force adds to Acceleration
  applyForce(force) {
    this.acc.add(force);
  }

  update() {
    // 1. Acceleration changes Velocity
    this.vel.add(this.acc);

    // 2. Limit the speed so it doesn't go infinite
    if (speedMass) {
      this.vel.limit(this.topSpeed/this.r*64)
    } else {
      this.vel.limit(this.topSpeed);  
    }
    


    // 3. Velocity changes Position
    this.pos.add(this.vel);

    // 4. Apply friction (velocity decay)
    this.vel.mult(this.friction);

    // 5. Reset acceleration for the next frame
    this.acc.mult(0);

    this.checkEdges();

    this.friction = frictionAll;

    // gravity
    if (gravity) {
      this.vel.y = this.vel.y + 1;
    }

  }

  display() {
    fill(this.red, this.green, this.blue); 
    if (ballStroke) {
      stroke('#00000000');
    } else {
      stroke('#000000FF');
    }
    ellipse(this.pos.x, this.pos.y, this.r);  
  }

  // camera() {
  //   if (mouseDown()) {
  //     camX = mouseX;
  //     camY = mouseY;
  //     while
  //     this.tx = 
  //   }
  // }

}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////