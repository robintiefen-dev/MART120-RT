var x = 50;
var y = 50;
var diameter = 25;
var speed = 5;

var obstacle1X = 200;
var obstacle1Y = 150;
var obstacle2X = 500;
var obstacle2Y = 350;

var obstacle1SpeedX;
var obstacle1SpeedY;
var obstacle2SpeedX;
var obstacle2SpeedY;

var mouseObstacleX = 0;
var mouseObstacleY = 0;
var showMouseObstacle = false;

var exitX = 740;
var exitY = 250;
var exitWidth = 60;
var exitHeight = 100;
var hasWon = false;

function setup() {
    createCanvas(800, 600);
    obstacle1SpeedX = random(-3, 3);
    obstacle1SpeedY = random(-3, 3);

    obstacle2SpeedX = random(-5, 5);
    obstacle2SpeedY = random(-5, 5);
}

function draw() {
    background(0);
    drawBorders();

    drawPlayer();
    movePlayer();
    drawObstacles();
    moveObstacle1();
    moveObstacle2();

    drawMouseObstacle();

    drawExit();
    checkWin();
    displayWinMessage();
}

function mousePressed() {
    if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
        mouseObstacleX = mouseX;
        mouseObstacleY = mouseY;
        showMouseObstacle = true;
    }
}

function drawPlayer() {
    fill(24, 200, 29);
    circle(x, y, diameter);
}

function movePlayer() {
    if (keyIsDown(LEFT_ARROW)) {
        x -= speed;
    } else if (keyIsDown(RIGHT_ARROW)) {
        x += speed;
    }

    if (keyIsDown(UP_ARROW)) {
        y -= speed;
    } else if (keyIsDown(DOWN_ARROW)) {
        y += speed;
    }
}

function drawObstacles() {
    fill(255, 0, 0);
    triangle(obstacle1X, obstacle1Y, obstacle1X - 25, obstacle1Y + 25, obstacle1X + 25, obstacle1Y + 25);

    fill(0, 100, 255);
    ellipse(obstacle2X, obstacle2Y, 80, 40);
}

function moveObstacle1() {
    obstacle1X += obstacle1SpeedX;
    obstacle1Y += obstacle1SpeedY;

    if (obstacle1X > width) {
        obstacle1X = 0;
    } else if (obstacle1X < 0) {
        obstacle1X = width;
    }

    if (obstacle1Y > height) {
        obstacle1Y = 0;
    } else if (obstacle1Y < 0) {
        obstacle1Y = height;
    }
}

function moveObstacle2() {
    obstacle2X += obstacle2SpeedX;
    obstacle2Y += obstacle2SpeedY;

    if (obstacle2X > width) {
        obstacle2X = 0;
    } else if (obstacle2X < 0) {
        obstacle2X = width;
    }

    if (obstacle2Y > height) {
        obstacle2Y = 0;
    } else if (obstacle2Y < 0) {
        obstacle2Y = height;
    }
}

function drawMouseObstacle() {
      if (showMouseObstacle) {
         fill(255, 255, 0);
        circle(mouseObstacleX, mouseObstacleY, 20);
    } 
}

function drawExit() {
    fill(255, 255, 255, 80);
    rect(exitX, exitY, exitWidth, exitHeight);
}

function checkWin() {
    if (x > exitX && x < exitX + exitWidth && y > exitY && y < exitY + exitHeight) {
    hasWon = true;
    }
}

function drawBorders() {
    noFill();
    stroke(0, 255, 255);
    strokeWeight(3);
    rect(5, 5, width - 10, height - 10);
    noStroke();
}

function displayWinMessage() {
    if (hasWon) {
        fill(255);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("You Win!", width / 2, height / 2);
    }
}
