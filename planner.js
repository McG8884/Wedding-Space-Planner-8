let draggableItems = [];
let draggingItem = null;
let offsetX = 0, offsetZ = 0;

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  createSampleItems(); // Add tables and booths
  createUI(); // Add UI panels
}

function draw() {
  background(240);
  orbitControl();

  ambientLight(200);
  directionalLight(255, 255, 255, -1, -1, -1);

  drawFloor();

  for (let item of draggableItems) {
    item.display();
  }
}

function mousePressed() {
  let m = getMouse3D();

  for (let item of draggableItems) {
    if (item.contains(m.x, m.z)) {
      draggingItem = item;
      offsetX = item.x - m.x;
      offsetZ = item.z - m.z;
      break;
    }
  }
}

function mouseDragged() {
  if (draggingItem) {
    let m = getMouse3D();
    draggingItem.x = m.x + offsetX;
    draggingItem.z = m.z + offsetZ;
  }
}

function mouseReleased() {
  draggingItem = null;
}

// Simple floor with visible edge walls
function drawFloor() {
  push();
  rotateX(HALF_PI);
  fill(180);
  noStroke();
  rectMode(CENTER);
  rect(0, 0, 900, 600);
  pop();

  // Left wall
  push();
  translate(-450, 150, 0);
  rotateY(HALF_PI);
  fill(160);
  box(10, 300, 600);
  pop();

  // Right wall
  push();
  translate(450, 150, 0);
  rotateY(HALF_PI);
  fill(160);
  box(10, 300, 600);
  pop();

  // Back wall
  push();
  translate(0, 150, -300);
  fill(160);
  box(900, 300, 10);
  pop();

  // Front wall
  push();
  translate(0, 150, 300);
  fill(160);
  box(900, 300, 10);
  pop();
}

// Simulate mouse ray on floor plane (Y=0)
function getMouse3D() {
  let mx = mouseX - width / 2;
  let my = mouseY - height / 2;

  let cam = this._renderer._curCamera;
  let distance = (0 - cam.eyeY) / cam.forwardY;
  let worldX = cam.eyeX + distance * cam.forwardX;
  let worldZ = cam.eyeZ + distance * cam.forwardZ;

  return createVector(worldX, 0, worldZ);
}

// ---- DRAGGABLE OBJECT CLASS ---- //
class Draggable {
  constructor(x, z, type = "table") {
    this.x = x;
    this.z = z;
    this.type = type;
    this.r = (type === "table") ? 30 : 0;
    this.w = (type !== "table") ? 60 : 0;
    this.d = (type !== "table") ? 30 : 0;
  }

  contains(px, pz) {
    if (this.type === "table") {
      return dist(px, pz, this.x, this.z) < this.r;
    } else {
      return abs(px - this.x) < this.w / 2 && abs(pz - this.z) < this.d / 2;
    }
  }

  display() {
    push();
    translate(this.x, 5, this.z);
    noStroke();

    if (this.type === "table") {
      fill(180, 100, 120);
      cylinder(this.r, 10, 24);
    } else if (this.type === "dj") {
      fill(100, 150, 250);
      box(this.w, 10, this.d);
    }

    // Label
    translate(0, 10, 0);
    rotateX(-HALF_PI);
    fill(0);
    textAlign(CENTER);
    textSize(12);
    text(this.type.toUpperCase(), 0, 0);
    pop();
  }
}

function createSampleItems() {
  for (let i = 0; i < 6; i++) {
    let angle = TWO_PI * i / 6;
    let x = 200 * cos(angle);
    let z = 200 * sin(angle);
    draggableItems.push(new Draggable(x, z, "table"));
  }

  draggableItems.push(new Draggable(350, 200, "dj"));
}

function createUI() {
  let instructions = createDiv("Drag tables and DJ booth to arrange your layout.");
  instructions.position(20, 20);
  instructions.style("font-family", "sans-serif");
  instructions.style("font-size", "16px");
  instructions.style("color", "#333");
  instructions.style("background", "rgba(255,255,255,0.8)");
  instructions.style("padding", "10px");
  instructions.style("border-radius", "8px");
  instructions.style("box-shadow", "0 2px 6px rgba(0,0,0,0.15)");
}
