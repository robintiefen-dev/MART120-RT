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

var fragmentCount = 30;

var fragmentFriction = 0.98;

var remainingHeartSize = 35;
var remainingPulseAmount = 3;

var recipientX = [150, 650, 100, 700, 150, 650];
var recipientY = [120, 120, 300, 300, 480, 480];

var recipientPieces = [0, 0, 0, 0, 0, 0];

var recipientSize = 60;

var selectedFragment = -1;

function setup() {
  createCanvas(800, 600);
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

        fragmentSize[i] = random(10, 30);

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

    beginShape();

    vertex(x - size / 2, y - size / 3);
    vertex(x + size / 3, y - size / 2);
    vertex(x + size / 2, y + size / 4);
    vertex(x - size / 4, y + size / 2);

    endShape(CLOSE);
}

function drawFragments() {
    for (var i = 0; i < fragmentCount; i++) {
        drawFragment(
            fragmentX[i],
            fragmentY[i],
            fragmentSize[i],
            fragmentColors[i],
            i === selectedFragment
        );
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
        drawHeart(recipientX[i], recipientY[i], recipientSize, color(75, 32, 56));
    }
}

function selectFragment() {
    selectedFragment = -1;

    for (var i = 0; i < fragmentCount; i++) {
        var distance = dist(
            mouseX, mouseY,
            fragmentX[i], fragmentY[i]
        );

        if (distance < fragmentSize[i] / 2) {
            selectedFragment = i;
            console.log("Selected fragment: " + i);
        }
    }
}

function getClickedRecipient() {
    for (var i = 0; i < recipientX.length; i++) {
        var distance = dist(
            mouseX, mouseY,
            recipientX[i], recipientY[i]
        );

        if (distance < recipientSize * 0.65) {
            return i;
        }
    }
    return -1;
}
