const MIN_VALUE = 1;
const MAX_VALUE = 300;

function generateTestData(count, min = MIN_VALUE, max = MAX_VALUE) {
    const result = [];
    for (let i = 0; i < count; i++) {
        const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
        result.push(randomNum);
    }
    return result;
}

function generateOneSign() {
    const result = []
    for (let i = MIN_VALUE; i < 10; i++) {
        result.push(i);
    }
    return result;
}

function generateTwoSigns() {
    const result = []
    for (let i = 10; i < 100; i++) {
        result.push(i);
    }
    return result;
}

function generateThreeSigns() {
    const result = []
    for (let i = 100; i <= MAX_VALUE; i++) {
        result.push(i);
    }
    return result;
}

function generateThreeCopy() {
    const result = []
    for (let i = 1; i <= MAX_VALUE; i++) {
        result.push(i, i, i);
    }
    return result;
}

function numberToBits(num, bits) {
    return num.toString(2).padStart(bits, "0");
}

module.exports = { 
    generateTestData,
    generateOneSign,
    generateTwoSigns,
    generateThreeSigns,
    generateThreeCopy,
    numberToBits,
};