class Controls {
  constructor(type) {
    this.forward = false;
    this.left = false;
    this.right = false;
    this.reverse = false;

    switch (type) {
      case "KEYS":       // manual game mode
        this.#bindKeyboard();
        break;
      case "DUMMY":      // simple traffic cars
        this.forward = true;
        break;
      case "AI":         // neural network will drive by setting these flags
        // nothing to bind here
        break;
    }
  }

  #bindKeyboard() {
    document.addEventListener("keydown", (event) => {
      switch (event.key) {
        case "ArrowLeft":
          this.left = true;
          event.preventDefault();
          break;
        case "ArrowRight":
          this.right = true;
          event.preventDefault();
          break;
        case "ArrowUp":
          this.forward = true;
          event.preventDefault();
          break;
        case "ArrowDown":
          this.reverse = true;
          event.preventDefault();
          break;
      }
    });

    document.addEventListener("keyup", (event) => {
      switch (event.key) {
        case "ArrowLeft":
          this.left = false;
          break;
        case "ArrowRight":
          this.right = false;
          break;
        case "ArrowUp":
          this.forward = false;
          break;
        case "ArrowDown":
          this.reverse = false;
          break;
      }
    });
  }
}