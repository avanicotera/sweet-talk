let posterImg;
let popImg;

let stage = 0;
let size = 0;
let popped = false;
let burst = 0;
let burstX = 0;
let burstY = 0;
let burstR = 0;
let popScale = 1;
let underline = 0;

async function setup() {
  createCanvas(1100, 1700);
  posterImg = await loadImage("poster.png");
  popImg = await loadImage("pop.png");

  let scaleToFit = min(windowWidth / 1100, windowHeight / 1700);
  let c = document.querySelector("canvas");
  c.style.width = 1100 * scaleToFit + "px";
  c.style.height = 1700 * scaleToFit + "px";
}

function draw() {
  image(posterImg, 0, 0, 1100, 1700);

  size = lerp(size, stage / 4, 0.15);
  popScale = lerp(popScale, 1, 0.12);
  underline = min(underline + 0.03, 1);

  if (popped === false) {
    drawBubble();
  }

  drawBurst();
  drawPop();
  drawUnderline();
}

function bubbleX() {
  return lerp(261.5, 190.75, size);
}

function bubbleY() {
  return lerp(1050, 1049, size);
}

function bubbleR() {
  return lerp(86.5, 170.25, size);
}

function drawBubble() {
  fill(229, 92, 162);
  stroke(0);
  strokeWeight(7);
  strokeJoin(ROUND);

  let r = bubbleR();
  let gap = 0.45;
  let jx = bubbleX() + cos(gap) * r;
  let jw = sin(gap) * r;

  beginShape();
  for (let a = gap; a <= TWO_PI - gap; a = a + 0.05) {
    vertex(bubbleX() + cos(a) * r, bubbleY() + sin(a) * r);
  }
  for (let i = 10; i >= 0; i--) {
    let t = i / 10;
    let x = lerp(383, jx, t);
    let y = lerp(1046, bubbleY(), t);
    let w = lerp(5, jw, t * t);
    vertex(x, y - w);
  }
  for (let i = 0; i <= 10; i++) {
    let t = i / 10;
    let x = lerp(383, jx, t);
    let y = lerp(1046, bubbleY(), t);
    let w = lerp(5, jw, t * t);
    vertex(x, y + w);
  }
  endShape(CLOSE);

  noFill();
  stroke(255);
  strokeWeight(10);
  arc(bubbleX(), bubbleY(), r * 1.5, r * 1.5, PI * 1.1, PI * 1.45);
}

function mousePressed() {
  if (popped === true) {
    popped = false;
    stage = 0;
    size = 0;
    return;
  }

  let d = dist(mouseX, mouseY, bubbleX(), bubbleY());
  if (d < bubbleR()) {
    if (stage < 4) {
      stage = stage + 1;
    } else {
      popBubble();
    }
  }
}

function popBubble() {
  popped = true;
  burst = 1;
  burstX = bubbleX();
  burstY = bubbleY();
  burstR = bubbleR();
  popScale = 1.4;
  underline = 0;
}

function drawBurst() {
  if (burst <= 0) {
    return;
  }

  burst = burst - 0.04;
  let moveOut = (1 - burst) * 80;

  stroke(0);
  strokeWeight(3 + burst * 6);
  strokeCap(ROUND);

  for (let i = 0; i < 12; i++) {
    let angle = (TWO_PI / 12) * i;
    let startR = burstR * 1.1 + moveOut;
    let endR = startR + 40 * burst;
    line(
      burstX + cos(angle) * startR,
      burstY + sin(angle) * startR,
      burstX + cos(angle) * endR,
      burstY + sin(angle) * endR
    );
  }
}

function drawPop() {
  push();
  translate(205, 711);
  scale(popScale);
  translate(-205, -711);
  image(popImg, 0, 0, 1100, 1700);
  pop();
}

function drawUnderline() {
  let startX = 148;
  let endX = 268;
  let lastX = startX + (endX - startX) * underline;

  noFill();
  stroke(229, 92, 162);
  strokeWeight(4);
  strokeCap(ROUND);
  beginShape();
  for (let x = startX; x <= lastX; x = x + 2) {
    vertex(x, 751 + sin((x - startX) * 0.12) * 2.5);
  }
  endShape();
}