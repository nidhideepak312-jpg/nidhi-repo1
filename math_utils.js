/**
 * Calculates the area of a circle.
 * Formula: A = πr²
 */
const calculateCircleArea = (radius) => {
    if (radius < 0) return 0;
    return Math.PI * Math.pow(radius, 2);
};

console.log(`Area: ${calculateCircleArea(5).toFixed(2)}`);