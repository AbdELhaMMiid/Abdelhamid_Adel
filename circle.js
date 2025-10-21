import {shape} from "./shape.js";

export class circle extends shape{
    constructor(radius) {
        super(radius); 
        this.radius = radius;
    }

    calcArea() {
        return Math.PI * this.radius * this.radius; 
    }

    calcCircumference() {
        return 2 * Math.PI * this.radius;
    }

    toString() {
        return `Shape: Circle, Area: ${this.calcArea()}, Circumference: ${this.calcCircumference()}`;
    }
}