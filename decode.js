const { MAX_BITS_STEP_PER_CHAR, PRINTABLE_START } = require("./constants");
const { numberToBits } = require("./utils");

function decode(encodedStr) {
    const [minBits, maxBits] = parseMetaData(encodedStr[0]);

    let allBits = "";

    for (let i = 1; i < encodedStr.length; i++) {
        const char = encodedStr[i];
        const value = char.charCodeAt(0) - PRINTABLE_START;
        allBits += numberToBits(value, minBits);
    }

    let result = [];
    for (let i = 0; i < allBits.length; i += maxBits) {
        const chunk = allBits.slice(i, i + maxBits);
        if (chunk.length === maxBits) {
            const value = parseInt(chunk, 2);
            result.push(value);
        }
    }

    return result;
}

function parseMetaData(meta) {
    const metaData = meta[0];
    const value = metaData.charCodeAt(0) - PRINTABLE_START;
    const metaStr = value.toString(2).padStart(8, "0");
    const maxBits = parseInt(metaStr.slice(4), 2)
    return [
        Math.min(MAX_BITS_STEP_PER_CHAR, maxBits),
        maxBits,
    ];
}

module.exports = {
    decode,
}