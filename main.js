const carCanvas = document.getElementById("carCanvas");
const networkCanvas = document.getElementById("networkCanvas");

carCanvas.width = 280;
networkCanvas.width = 450;

const carCtx = carCanvas.getContext("2d");
const networkCtx = networkCanvas.getContext("2d");

const road = new Road(carCanvas.width / 2, carCanvas.width * 0.9);

// Configuration
let simulationMode = "AI"; // "AI" or "KEYS"
const AI_COUNT = 100;

let cars = [];
let traffic = [];
let bestCar = null;

// ---- INITIAL SETUP ----
initializeSimulation("AI");
requestAnimationFrame(animate);

// ----------------- SETUP FUNCTIONS -----------------

function initializeSimulation(mode) {
  simulationMode = mode;

  // Traffic cars (dummy)
  traffic = [
    new Car(road.getLaneCenter(1), -100, 30, 50, "DUMMY", 2, getRandomColor()),
    new Car(road.getLaneCenter(0), -300, 30, 50, "DUMMY", 2, getRandomColor()),
    new Car(road.getLaneCenter(2), -300, 30, 50, "DUMMY", 2, getRandomColor()),
    new Car(road.getLaneCenter(0), -500, 30, 50, "DUMMY", 2, getRandomColor()),
    new Car(road.getLaneCenter(1), -500, 30, 50, "DUMMY", 2, getRandomColor()),
    new Car(road.getLaneCenter(1), -700, 30, 50, "DUMMY", 2, getRandomColor()),
    new Car(road.getLaneCenter(2), -700, 30, 50, "DUMMY", 2, getRandomColor())
  ];

  if (mode === "AI") {
    cars = generateVehicles(AI_COUNT, "AI");
    loadBestBrain();
  } else {
    // Manual Game Mode: only one playable car
    cars = generateVehicles(1, "KEYS");
  }

  bestCar = cars[0];
}

function generateVehicles(count, controlType) {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(new Car(road.getLaneCenter(1), 100, 30, 50, controlType));
  }
  return list;
}

function loadBestBrain() {
  const storedBrain = localStorage.getItem("bestBrain");
  if (storedBrain) {
    for (let i = 0; i < cars.length; i++) {
      cars[i].brain = JSON.parse(storedBrain);
      if (i !== 0) {
        const mRate = document.getElementById("mutationRate")
          ? parseFloat(document.getElementById("mutationRate").value)
          : 0.5;
        NeuralNetwork.mutate(cars[i].brain, mRate);
      }
    }
  }
}

// -------------- BUTTON CALLBACKS (HTML ONCLICK) --------------

function enableAIMode() {
  initializeSimulation("AI");
}

function enableManualMode() {
  initializeSimulation("KEYS");
}

function saveBestBrain() {
  if (simulationMode === "AI" && bestCar && bestCar.brain) {
    localStorage.setItem("bestBrain", JSON.stringify(bestCar.brain));
    alert("Best AI brain saved.");
  } else {
    alert("Cannot save in manual mode (no AI brain).");
  }
}

function discardBrain() {
  if (confirm("Clear saved AI brain?")) {
    localStorage.removeItem("bestBrain");
    // Restart in AI mode with fresh population
    initializeSimulation("AI");
  }
}

function setMutationRate(value) {
  localStorage.setItem("mutationAmount", value);
  // Optional: immediately restart AI with new mutation value
  if (simulationMode === "AI") {
    initializeSimulation("AI");
  }
}

// ----------------------- ANIMATION LOOP -----------------------

function animate(time) {
  // IMPORTANT: pass full `road` object, not `road.borders`
  for (let i = 0; i < traffic.length; i++) {
    traffic[i].update(road, []);
  }
  for (let i = 0; i < cars.length; i++) {
    cars[i].update(road, traffic);
  }

  // Front-most car (smallest y)
  bestCar = cars.reduce(
    (best, c) => (c.y < best.y ? c : best),
    cars[0]
  );

  carCanvas.height = window.innerHeight;
  networkCanvas.height = window.innerHeight;

  carCtx.save();
  carCtx.translate(0, -bestCar.y + carCanvas.height * 0.7);

  road.draw(carCtx);

  for (let i = 0; i < traffic.length; i++) {
    traffic[i].draw(carCtx);
  }

  carCtx.globalAlpha = 0.2;
  for (let i = 0; i < cars.length; i++) {
    cars[i].draw(carCtx);
  }
  carCtx.globalAlpha = 1;
  bestCar.draw(carCtx, true);

  carCtx.restore();

  networkCtx.lineDashOffset = -time / 50;
  if (bestCar.brain && simulationMode === "AI") {
    Visualizer.drawNetwork(networkCtx, bestCar.brain);
  } else {
    // Clear network canvas in manual mode
    networkCtx.clearRect(0, 0, networkCanvas.width, networkCanvas.height);
  }

  requestAnimationFrame(animate);
}