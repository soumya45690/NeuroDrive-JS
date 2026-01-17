class NeuralNetwork {
  constructor(neuronCounts) {
    // Each entry in `levels` represents one layer of the network
    this.levels = [];
    for (let i = 0; i < neuronCounts.length - 1; i++) {
      this.levels.push(new Layer(neuronCounts[i], neuronCounts[i + 1]));
    }
  }

  // Forward pass through all layers
  static feedForward(givenInputs, network) {
    let outputs = Layer.feedForward(givenInputs, network.levels[0]);
    for (let i = 1; i < network.levels.length; i++) {
      outputs = Layer.feedForward(outputs, network.levels[i]);
    }
    return outputs;
  }

  // Slightly randomize a trained network (used for evolving a population)
  static mutate(network, amount = 0.15) {
    network.levels.forEach((layer) => {
      // biases
      for (let i = 0; i < layer.biases.length; i++) {
        layer.biases[i] = lerp(
          layer.biases[i],
          Math.random() * 2 - 1,
          amount
        );
      }
      // weights
      for (let i = 0; i < layer.weights.length; i++) {
        for (let j = 0; j < layer.weights[i].length; j++) {
          layer.weights[i][j] = lerp(
            layer.weights[i][j],
            Math.random() * 2 - 1,
            amount
          );
        }
      }
    });
  }
}

class Layer {
  constructor(inputCount, outputCount) {
    this.inputs = new Array(inputCount);
    this.outputs = new Array(outputCount);
    this.biases = new Array(outputCount);

    this.weights = [];
    for (let i = 0; i < inputCount; i++) {
      this.weights[i] = new Array(outputCount);
    }

    Layer.#randomize(this);
  }

  static #randomize(layer) {
    // random weights
    for (let i = 0; i < layer.inputs.length; i++) {
      for (let j = 0; j < layer.outputs.length; j++) {
        layer.weights[i][j] = Math.random() * 2 - 1;
      }
    }
    // random biases
    for (let i = 0; i < layer.biases.length; i++) {
      layer.biases[i] = Math.random() * 2 - 1;
    }
  }

  static feedForward(givenInputs, layer) {
    for (let i = 0; i < layer.inputs.length; i++) {
      layer.inputs[i] = givenInputs[i];
    }

    for (let i = 0; i < layer.outputs.length; i++) {
      let sum = 0;
      for (let j = 0; j < layer.inputs.length; j++) {
        sum += layer.inputs[j] * layer.weights[j][i];
      }

      // simple step activation
      layer.outputs[i] = sum > layer.biases[i] ? 1 : 0;
    }

    return layer.outputs;
  }
}