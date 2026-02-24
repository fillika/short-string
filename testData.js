const {
    generateTestData,
    generateOneSign,
    generateTwoSigns,
    generateThreeSigns,
    generateThreeCopy,
} = require('./utils');

const testData = [
    ["5 элементов", generateTestData(5)],
    ["10 элементов", generateTestData(10)],
    ["23 элемента", generateTestData(23)],
    ["42 элемента", generateTestData(42)],
    ["50 элементов", generateTestData(50)],
    ["100 элементов", generateTestData(100)],
    ["500 элементов", generateTestData(500)],
    ["1000 элементов", generateTestData(1000)],
    ["1 знак", generateOneSign()],
    ["2 знака", generateTwoSigns()],
    ["3 знака", generateThreeSigns()],
    ["3 одинаковых, 900 чисел", generateThreeCopy()],
];

module.exports = { testData };
