import { shape } from "./shape.js";
import {square} from "./square.js";
import {rectangle} from "./rectangle.js";
import {circle} from "./circle.js";

const shapes = [
    new square(5),
    new rectangle(4, 6),
    new circle(3)
];

shapes.forEach(shape => {
    console.log(shape.toString());
});
