# Autonomous Driving Simulator (NeuroDrive JS)

A browser-based driving simulation that demonstrates **Evolutionary Neural Networks**. The project features a dual-mode system: users can play manually to understand the physics, or train an AI to drive itself using a genetic algorithm.

🔗 **[Live Demo](https://github.com/soumya45690/NeuroDrive-JS.git)** 

![Project Screenshot](Assets/screenshot.png) 

## 🚀 Features

*   **Dual Driving Modes:**
    *   **🎮 Manual Mode:** Control a single car using keyboard arrow keys. The simulation acts as a game where collision ends the run.
    *   **🤖 AI Mode:** Spawns a population of 100 cars controlled by neural networks. They evolve over time to avoid traffic.
*   **Neural Network Visualization:** Real-time visualization of the AI's "brain," showing sensor inputs, hidden layers, and output decisions.
*   **Virtual Sensors:** Ray-casting algorithm to detect lane borders and traffic obstacles.
*   **Evolutionary Control:**
    *   Adjustable **Mutation Rate** (0.1 - 0.5) to control learning variance.
    *   **Save/Load** functionality using LocalStorage to persist the best-performing brain.

## 🛠️ Tech Stack

*   **Language:** JavaScript (ES6+)
*   **Rendering:** HTML5 Canvas API
*   **Styling:** CSS3 (Flexbox/Grid)
*   **Architecture:** Object-Oriented Programming (OOP)
*   **Storage:** Browser LocalStorage

## 📂 Project Structure

*   `main.js`: Entry point, handles mode switching and the animation loop.
*   `car.js`: Vehicle physics, collision detection, and fitness calculation.
*   `network.js`: Implementation of the Feed-Forward Neural Network.
*   `sensor.js`: Math for ray-casting and intersection detection.
*   `controls.js`: Input handling for both Keyboard and AI outputs.
*   `road.js`: Lane geometry and rendering logic.
*   `utils.js`: Mathematical utility functions (Linear Interpolation, Intersection).

## 🎮 Controls

### Manual Mode
1.  Click the **🎮 Manual** button on the control panel.
2.  Use **Arrow Keys** to drive:
    *   `↑` Accelerate
    *   `↓` Brake / Reverse
    *   `←` / `→` Steer

### AI Mode
1.  Click the **🤖 AI** button.
2.  Observe the cars evolving. The best car is focused automatically.
3.  **Mutation Dropdown:** Select `0.1` for fine-tuning or `0.5` for major behavioral changes.
4.  **💾 Save:** Save the current best brain to memory.
5.  **🗑️ Discard:** Reset the brain to random.

## 🧠 How it Works

1.  **Sensing:** The car casts rays in front of it. If a ray hits a border or traffic, it calculates the distance (offset).
2.  **Processing:** These offsets are fed into the Neural Network as inputs.
3.  **Decision:** The network processes inputs through weights and biases (randomized initially) and outputs control signals (Forward, Left, Right, Reverse).
4.  **Evolution:** When the simulation restarts, the logic mutates the saved brain (modifies weights slightly) to create a new generation, mimicking "survival of the fittest."

## 🤝 Acknowledgments & Credits

*   Developed as a portfolio project to demonstrate logic building and OOP concepts.
*   Inspired by various self-driving car visualizations and tutorials (e.g., Radu Mariescu-Istodor).

---

**Author:** Soumya Kumari 
**LinkedIn:** https://www.linkedin.com/in/Soumya-kumari-687162286