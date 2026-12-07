// variables
var heartSize = 150;
var pulseAmount = 10;
var pulseSpeed = 0.1;
var growthAmount = 15;
var maxHeartSize = 300;
var isBroken = false;

var fragmentX = [];
var fragmentY = [];

var fragmentSpeedX = [];
var fragmentSpeedY = [];

var fragmentSize = [];
var fragmentColors = [];
var fragmentGiven = [];
var fragmentCount = 12;

var fragmentFriction = 0.98;

var remainingHeartSize = 35;
var remainingPulseAmount = 3;

var recipientX = [150, 650, 100, 700, 150, 650];
var recipientY = [120, 120, 300, 300, 480, 480];

var recipientPieces = [0, 0, 0, 0, 0, 0];

var recipientSize = 60;

var selectedFragment = -1;

// setup the canvas
function setup() {
  var canvas = createCanvas(800, 600);

  var replayButton = createButton("Replay: Press R");
  replayButton.mousePressed(resetArtwork);

  replayButton.style("background-color", "#a21939");
  replayButton.style("color", "rgb(251, 251, 251)");
  replayButton.style("border-radius", "8px");
  replayButton.style("border", "none");
  replayButton.style("padding", "10px 32px");
  replayButton.style("cursor", "pointer");

  // Responsive Canvas Style
  canvas.style("display", "block");
  canvas.style("width", "100%");
  canvas.style("max-width", "800px");
  canvas.style("height", "auto");
  canvas.style("margin", "0 auto");

  // Center Replay button
  replayButton.style("display", "block");
  replayButton.style("margin", "10px auto");

  // Match canvas to background
  document.body.style.backgroundColor = "#0f0a19";
}

function draw() {
    background(15, 10, 25);

    drawRecipientHearts();

    if (!isBroken) {
        var pulse = sin(frameCount * pulseSpeed) * pulseAmount;
        drawHeart(width / 2, height / 2, heartSize + pulse);
    } else {
        moveFragments();
        drawFragments();

        var remainingPulse = sin(frameCount * pulseSpeed) * remainingPulseAmount;
        drawHeart(width / 2, height / 2, remainingHeartSize + remainingPulse);
    }

    drawTitle();
    drawInstructions();
}

function drawHeart(x, y, size, heartColor = color(220, 40, 80)) {
    fill(heartColor);
    noStroke();

    beginShape();

    vertex(x, y - size * 0.25);

    bezierVertex(
        x - size * 0.5, y - size * 0.85,
        x - size, y,
        x, y + size * 0.65
    );

    bezierVertex(
        x + size, y,
        x + size * 0.5, y - size * 0.85,
        x, y - size * 0.25
    );

    endShape(CLOSE);
}

function mousePressed() {
    if (isBroken) {
        if (selectedFragment !== -1) {
            var recipient = getClickedRecipient();

            if (recipient !== -1) {
                console.log("Giving fragment " + selectedFragment + " to recipient " + recipient);                
                fragmentGiven[selectedFragment] = true;
                recipientPieces[recipient]++;
                console.log("Gifted:", countGivenFragments(), "of", fragmentCount);
                console.log(recipientPieces);
                selectedFragment = -1;              
                return;
            }
    }
    
    selectFragment();
    return;
    }
    
    var distance = dist(
        mouseX, mouseY,
        width / 2, height / 2
    );

    if (!isBroken && distance < heartSize * 0.65) {
        heartSize += growthAmount;

        if (heartSize > maxHeartSize) {
            isBroken = true;
            shatterHeart();
        }
    console.log(fragmentX.length);
    }
}

function shatterHeart() {
    for (var i = 0; i < fragmentCount; i++) {
        fragmentX[i] = width / 2;
        fragmentY[i] = height / 2;

        fragmentSpeedX[i] = random(-5, 5);
        fragmentSpeedY[i] = random(-5, 5);

        fragmentSize[i] = random(20, 35);
        fragmentGiven[i] = false;

        fragmentColors[i] = color(
            random(150,255),
            random(20, 80),
            random(50, 120)
        );
    }
}

function drawFragment(x, y, size, fragmentColor, isSelected = false) {
    if (isSelected) {
        stroke(255, 241, 176);
        strokeWeight(3);
    } else {
        noStroke();
    }

    fill(fragmentColor)
    beginShape();

    vertex(x - size / 2, y - size / 3);
    vertex(x + size / 3, y - size / 2);
    vertex(x + size / 2, y + size / 4);
    vertex(x - size / 4, y + size / 2);

    endShape(CLOSE);
}

function drawFragments() {
    for (var i = 0; i < fragmentCount; i++) {
        if (!fragmentGiven[i]) {
            drawFragment(
            fragmentX[i],
            fragmentY[i],
            fragmentSize[i],
            fragmentColors[i],
            i === selectedFragment
            );
        }
    }
}

function moveFragments() {
    for (var i = 0; i < fragmentCount; i++) {
        fragmentX[i] += fragmentSpeedX[i];
        fragmentY[i] += fragmentSpeedY[i];
        fragmentSpeedX[i] *= fragmentFriction;
        fragmentSpeedY[i] *= fragmentFriction;
    }
}

function drawRecipientHearts() {
    for (var i = 0; i < recipientX.length; i++) {
        var redValue = min(255, 75 + recipientPieces[i] * 60);
        var currentSize = min(120, recipientSize + recipientPieces[i] * 15);
        var recipientPulse = 0;

        if (recipientPieces[i] > 0) {
            recipientPulse = sin(frameCount * pulseSpeed) * 5;
            var glowAlpha = min(60, recipientPieces[i] * 10);
        
            for (var g = 1; g <= 5; g++) {
                drawHeart(
                    recipientX[i],
                    recipientY[i],
                    currentSize + recipientPulse + g * 5,
                    color(redValue, 32, 56, glowAlpha)
                );    
            }
        }

        drawHeart(
            recipientX[i],
            recipientY[i],
            currentSize + recipientPulse,
            color(redValue, 32, 56)
        );
    }
}


function selectFragment() {
    selectedFragment = -1;

    for (var i = 0; i < fragmentCount; i++) {
        var distance = dist(
            mouseX, mouseY,
            fragmentX[i], fragmentY[i]
        );

        if (!fragmentGiven[i] && distance < fragmentSize[i] / 2) {
            selectedFragment = i;
            console.log("Selected fragment: " + i);
        }
    }
}

function getClickedRecipient() {
    for (var i = 0; i < recipientX.length; i++) {
        var currentSize = min(120, recipientSize + recipientPieces[i] * 15);
        var distance = dist(
            mouseX, mouseY,
            recipientX[i], recipientY[i]
        );

        if (distance < currentSize * 0.65) {
            return i;
        }
    }
    return -1;
}

function resetArtwork() {
    isBroken = false;
    heartSize = 150;
    selectedFragment = -1;

    for (var i = 0; i < recipientPieces.length; i++) {
        recipientPieces[i] = 0;
    }
}

function keyPressed() {
    if (key === 'r' || key === 'R') {
        resetArtwork();
    }
}

function drawTitle() {
    fill(245, 220, 228);
    noStroke();
    textSize(30);
    textAlign(CENTER, CENTER);
    text("Pieces of a Heart", width / 2, 35);
}

function drawInstructions() {
    fill(200, 175, 190);
    noStroke();
    textSize(16);
    textAlign(CENTER, CENTER);

    if (!isBroken) {
        text("Click the heart to help it grow.",
            width / 2, height - 30);
    } else if (countGivenFragments() === fragmentCount) {
        var textGlow = 210 + sin(frameCount * 0.05) * 45;
        fill(255, 225, 175, textGlow)
        textSize(26);
        textStyle(BOLD);

        text("Even a broken heart has love to give.",
            width / 2, height - 30);

        textStyle(NORMAL);
    } else if (selectedFragment !== -1) {
        text("Choose a heart to give your piece to.",
            width / 2, height - 30);
    } else {
        text("Select a piece of the heart.",
            width / 2, height - 30);
    }
}

function countGivenFragments() {
    var count = 0;

    for (var i = 0; i < fragmentCount; i++) {
        if (fragmentGiven[i] === true) {
            count++;
        }
    }

    return count;
}