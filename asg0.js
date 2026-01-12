// DrawTriangle.js (c) 2012 matsuda

// Some things from the original DrawRectangle needed to be moved outside of main().
// I've done most of that here, as well as added some other globals.
const canvas = document.getElementById('example');
const ctx = canvas.getContext('2d');

const origin = {
  x: canvas.width / 2,
  y: canvas.height / 2,
}

const input_v1x = document.getElementById('input_v1x');
const input_v1y = document.getElementById('input_v1y');
const input_v2x = document.getElementById('input_v2x');
const input_v2y = document.getElementById('input_v2y');
const select_operation = document.getElementById('select_operation');
const input_scalar = document.getElementById('input_scalar');

// Vectors
var v1 = new Vector3([0, 0, 0]);
var v2 = new Vector3([0, 0, 0]);
var v3 = new Vector3([0, 0, 0]);
var v4 = new Vector3([0, 0, 0]);


// 2. drawVector - draw a vector with the origin point as the center of the canvas, and scaled up 20x for visibility.
function drawVector(v, color) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.moveTo(origin.x, origin.y);
  ctx.lineTo(origin.x + v.elements[0] * 20, origin.y - v.elements[1] * 20); // needs to be minus on y because positive y is downward with canvas things.
  ctx.stroke();
}

// 3. handleDrawEvent
function handleDrawEvent() {
  // clear canvas
  ctx.fillStyle = 'rgba(0, 0, 0, 1.0)';             // Set color to black
  ctx.fillRect(0, 0, canvas.width, canvas.height);  // Fill a rectangle with the color

  // read values of text boxes to create v1 and v2
  v1 = new Vector3([input_v1x.value, input_v1y.value, 0]);
  drawVector(v1, "red");

  v2 = new Vector3([input_v2x.value, input_v2y.value, 0]);
  drawVector(v2, "blue");
}

// 7. angleBetween()
function angleBetween(v1, v2) {
  let m1 = v1.magnitude();
  let m2 = v2.magnitude();

  let angle_radians = Math.acos(Vector3.dot(v1, v2) / (m1 * m2));
  let angle_degrees = angle_radians * (180 / Math.PI);
  
  return angle_degrees;
}

// 8. areaTriangle
function areaTriangle(v1, v2) {
  let cross = Vector3.cross(v1, v2);

  return cross.magnitude() / 2;
}


// 4. and 5. handleDrawOperationEvent
function handleDrawOperationEvent() {
  // clear canvas
  ctx.fillStyle = 'rgba(0, 0, 0, 1.0)';             // Set color to black
  ctx.fillRect(0, 0, canvas.width, canvas.height);  // Fill a rectangle with the color

  v1 = new Vector3([input_v1x.value, input_v1y.value, 0]);
  drawVector(v1, "red");

  v2 = new Vector3([input_v2x.value, input_v2y.value, 0]);
  drawVector(v2, "blue");

  v3 = new Vector3([0, 0, 0]);
  v4 = new Vector3([0, 0, 0]);

  switch (select_operation.value) {
    case "add":
      v3.set(v1);
      v3.add(v2);
      break;
    case "subtract":
      v3.set(v1);
      v3.sub(v2);
      break;
    case "multiply":
      v3.set(v1);
      v4.set(v2);
      v3.mul(input_scalar.value);
      v4.mul(input_scalar.value);
      break;
    case "divide":
      v3.set(v1);
      v4.set(v2);
      v3.div(input_scalar.value);
      v4.div(input_scalar.value);
      break;
    case "magnitude":
      console.log(`Magnitude v1: ${v1.magnitude()}`);
      console.log(`Magnitude v2: ${v2.magnitude()}`);
      break;
    case "normalize":
      v3.set(v1);
      v4.set(v2);
      v3.normalize();
      v4.normalize();
      break;
    case "angle_between":
      console.log(angleBetween(v1, v2));
      break;
    case "area":
      console.log(areaTriangle(v1, v2));
      break;
    default:
      console.log("how did we get here?");
  }

  drawVector(v3, "green");
  drawVector(v4, "green");
}

function main() {  
  if (!canvas) { 
    console.log('Failed to retrieve the <canvas> element');
    return false; 
  } 

  // Make the canvas black
  ctx.fillStyle = 'rgba(0, 0, 0, 1.0)';             // Set color to black
  ctx.fillRect(0, 0, canvas.width, canvas.height);  // Fill a rectangle with the color

  drawVector(v1, "red");
}
