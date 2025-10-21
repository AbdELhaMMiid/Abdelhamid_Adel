
class shape{
    length;
    width;
    constructor(length, width) {
        this.length = length;
        this.width = width;
        if (this.constructor === shape) {
            throw new Error("Cannot instantiate abstract class");
        }
        
}
calcArea() {
        throw new Error("calcArea() must be implemented");
    }

    calcPerimeter() {
        throw new Error("calcPerimeter() must be implemented");
    }

    toString() {
        return `Shape: ${this.constructor.name}, Area: ${this.calcArea()}, Perimeter: ${this.calcPerimeter()}`;
    }
}

export {shape};