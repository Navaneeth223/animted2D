// Linear interpolation
export const lerp = (start, end, t) => {
    return start * (1 - t) + end * t;
};

// Clamp value between min and max
export const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
};

// Map value from one range to another
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

// Smooth step interpolation
export const smoothstep = (min, max, value) => {
    const x = clamp((value - min) / (max - min), 0, 1);
    return x * x * (3 - 2 * x);
};

// Random number between min and max
export const random = (min, max) => {
    return Math.random() * (max - min) + min;
};

// Random integer between min and max
export const randomInt = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Distance between two points
export const distance = (x1, y1, x2, y2) => {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

// Normalize value to 0-1 range
export const normalize = (value, min, max) => {
    return (value - min) / (max - min);
};
