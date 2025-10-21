import {shape} from "./shape.js";
export class rectangle extends shape{
    constructor(length, width) {
        super(length, width);
    }
    calcArea() {
        return this.length * this.width;
    }
    calcPerimeter() {
        return 2 * (this.length + this.width);
    }
    toString() {
    return `Shape: Rectangle, Area: ${this.calcArea()}, Perimeter: ${this.calcPerimeter()}`;
}
}