const { PRINTABLE_START, MAX_BITS_STEP_PER_CHAR } = require("./constants");
const { numberToBits } = require("./utils");

function encode(origArray) {
    const [minBits, maxBits] = findBitsPerChar(origArray);

    let allBits = origArray.map((n) => numberToBits(n, maxBits)).join("");
    while (allBits.length % minBits !== 0) {
        allBits += "0";
    }

    let result = "";
    for (let i = 0; i < allBits.length; i += minBits) {
        const chunk = allBits.slice(i, i + minBits);
        const value = parseInt(chunk, 2);
        const charCode = PRINTABLE_START + value;

        result += String.fromCharCode(charCode);
    }

    const metaDataStrBits = numberToBits(maxBits, 8);
    const metaDataValue = parseInt(metaDataStrBits, 2);
    const metaData = String.fromCharCode(PRINTABLE_START + metaDataValue);
    return metaData + result;
}

function findBitsPerChar(numArr) {
    const maxValue = Math.max(...numArr);
    let x = 512;
    let maxBitsPerChar = 10;
    while (x > maxValue) {
        maxBitsPerChar--;
        x = x / 2;
    }

    return [
        Math.min(MAX_BITS_STEP_PER_CHAR, maxBitsPerChar),
        maxBitsPerChar,
    ];
}

module.exports = {
    encode,
}