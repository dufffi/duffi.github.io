function circleArea(radius) {
    if (radius <= 0) {
        return "Радиус должен быть больше нуля";
    }
    const area = Math.PI * Math.pow(radius, 2);
    return area;
}

// Пример использования
console.log(circleArea(5)); // 78.53981633974483
console.log(circleArea(0)); // Радиус должен быть больше нуля
console.log(circleArea(-3)); // Радиус должен быть больше нуля