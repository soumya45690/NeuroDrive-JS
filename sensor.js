class Sensor {
  constructor(car) {
    this.car = car;

    // Slightly customized sensor configuration
    this.rayCount = 7;
    this.rayLength = 170;
    this.raySpread = Math.PI * 0.8;

    this.rays = [];
    this.readings = [];
  }

  update(roadBorders, traffic) {
    this.#castRays();
    this.readings = [];

    for (let i = 0; i < this.rays.length; i++) {
      this.readings.push(
        this.#getReading(this.rays[i], roadBorders, traffic)
      );
    }
  }

  #getReading(ray, roadBorders, traffic) {
    const intersections = [];

    // Collisions with lane borders
    for (let i = 0; i < roadBorders.length; i++) {
      const hit = getIntersection(
        ray[0],
        ray[1],
        roadBorders[i][0],
        roadBorders[i][1]
      );
      if (hit) {
        intersections.push(hit);
      }
    }

    // Collisions with traffic polygon edges
    for (let i = 0; i < traffic.length; i++) {
      const poly = traffic[i].polygon;
      for (let j = 0; j < poly.length; j++) {
        const contact = getIntersection(
          ray[0],
          ray[1],
          poly[j],
          poly[(j + 1) % poly.length]
        );
        if (contact) {
          intersections.push(contact);
        }
      }
    }

    if (intersections.length === 0) {
      return null;
    }

    const offsets = intersections.map((p) => p.offset);
    const minOffset = Math.min(...offsets);

    return intersections.find((p) => p.offset === minOffset);
  }

  #castRays() {
    this.rays = [];

    for (let i = 0; i < this.rayCount; i++) {
      const t = this.rayCount === 1 ? 0.5 : i / (this.rayCount - 1);
      const rayAngle =
        lerp(this.raySpread / 2, -this.raySpread / 2, t) + this.car.angle;

      const start = { x: this.car.x, y: this.car.y };
      const end = {
        x: this.car.x - Math.sin(rayAngle) * this.rayLength,
        y: this.car.y - Math.cos(rayAngle) * this.rayLength,
      };

      this.rays.push([start, end]);
    }
  }

  draw(ctx) {
    for (let i = 0; i < this.rayCount; i++) {
      let end = this.rays[i][1];
      if (this.readings[i]) {
        end = this.readings[i];
      }

      // visible (yellow) part
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "yellow";
      ctx.moveTo(this.rays[i][0].x, this.rays[i][0].y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();

      // blocked (black) remainder
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "black";
      ctx.moveTo(this.rays[i][1].x, this.rays[i][1].y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
    }
  }
}