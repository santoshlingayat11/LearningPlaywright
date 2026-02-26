function Triangle(a, b, c) {
    if (a + b <= c || a + c <= b || b + c <= a) {
        return "Not a valid triangle";
    }

    if (a === b && b === c) {
        return "Equilateral";
    } else if (a === b || a === c || b === c) {
        return "Isosceles";
    } else {
        return "Scalene";
    }
}

let side1 = 6;
let side2 = 6;
let side3 = 10;
console.log(Triangle(side1, side2, side3));