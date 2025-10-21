import { shape } from "./shape.js";

export class square extends shape{
    constructor(length){
        super(length, length);

    }
    calcArea() {
        return this.length * this.length;
    }
    calcPerimeter() {
        return 4 * this.length;
    }
    toString() {
        return `Shape: Square, Area: ${this.calcArea()}, Perimeter: ${this.calcPerimeter()}`;
    }
}









