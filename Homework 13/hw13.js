var x = 50;
var y = 50;
var diameter = 25;
var speed = 5;

//5 obstacles in arrays with the 5 separate sizes and colors
var obstacleX = [200, 500, 100, 350, 650];
var obstacleY = [150, 350, 450, 100, 250];

var obstacleSize = [50, 80, 30, 60, 45];

var obstacleColors = [
    [255, 0, 0],
    [0, 123, 245],
    [209, 23, 255],
    [255, 165, 0],
    [0, 255, 255],
];

var obstacleSpeedX = [];
var obstacleSpeedY = [];

var mouseObstacleX = [];
var mouseObstacleY = [];
var mouseObstacleSpeedX = [];
var mouseObstacleSpeedY = [];


var exitX = 740;
var exitY = 250;
var exitWidth = 60;
var exitHeight = 100;
var hasWon = false;

function setup() {
    createCanvas(800, 600);

    for (var i = 0; i < obstacleX.length; i++) {
        obstacleSpeedX[i] = random(-3, 3);
        obstacleSpeedY[i] = random(-3, 3);
    }  
}

function drawObstacles() {
    for (var i = 0; i < obstacleX.length; i++) {
        fill(
            obstacleColors[i][0],
            obstacleColors[i][1],
            obstacleColors[i][2]
        );

        circle(
            obstacleX[i],
            obstacleY[i],
            obstacleSize[i]
        );
    }
}

function moveObstacles() {
    for (var i = 0; i < obstacleX.length; i++) {
        
        obstacleX[i] += obstacleSpeedX[i];
        obstacleY[i] += obstacleSpeedY[i];

        if (obstacleX[i] > width) {
            obstacleX[i] = 0;
        } else if (obstacleX[i] < 0) {
            obstacleX[i] = width;
        }

        if (obstacleY[i] > height) {
            obstacleY[i] = 0;
        } else if (obstacleY[i] < 0) {
            obstacleY[i] = height;
        }
    }
}


function draw() {
    background(0);
    drawBorders();

    drawPlayer();
    movePlayer();

    drawObstacles();
    moveObstacles();

    drawMouseObstacle();
    moveMouseObstacles();

    drawExit();
    checkWin();
    displayWinMessage();
}

function mousePressed() {
    if (mouseX >=0 && mouseX < width &&
        mouseY >=0 && mouseY < height) {
        
        mouseObstacleX.push(mouseX);
        mouseObstacleY.push(mouseY);

        mouseObstacleSpeedX.push(random(-3, 3));
        mouseObstacleSpeedY.push(random(-3, 3));
        }
}

function drawMouseObstacle() {
    for (var i = 0; i < mouseObstacleX.length; i++) {
        fill(255, 255, 0);

        circle(
            mouseObstacleX[i],
            mouseObstacleY[i],
            20
        );
    }
}

function moveMouseObstacles() {
    for (var i = 1; i < mouseObstacleSpeedX.length; i++) {

        mouseObstacleX[i] += mouseObstacleSpeedX[i];
        mouseObstacleY[i] += mouseObstacleSpeedY[i];

        if (mouseObstacleX[i] > width) {
            mouseObstacleX[i] = 0;
        } else if (mouseObstacleX[i] < 0) {
            mouseObstacleX[i] = width;
        }

        if (mouseObstacleY[i] > height) {
            mouseObstacleY[i] = 0;
        } else if (mouseObstacleY[i] < 0) {
            mouseObstacleY[i] = height;
        }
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
