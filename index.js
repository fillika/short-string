const PRINTABLE_START = 33;
const BITS_PER_CHAR = 6;
const ORIG_BITS_PER_CHAR = 9;

function encode(origArray) {
    let allBits = origArray.map((n) => numberToBits(n, 9)).join("");

    while (allBits.length % BITS_PER_CHAR !== 0) {
        allBits += "0";
    }

    let result = "";
    for (let i = 0; i < allBits.length; i += BITS_PER_CHAR) {
        const chunk = allBits.slice(i, i + BITS_PER_CHAR);
        const value = parseInt(chunk, 2);
        const charCode = PRINTABLE_START + value;
        result += String.fromCharCode(charCode);
    }

    return result;
}

function decode(encodedStr) {
    let allBits = "";
    for (const char of encodedStr) {
        const value = char.charCodeAt(0) - PRINTABLE_START;
        allBits += numberToBits(value, BITS_PER_CHAR);
    }

    let result = [];
    for (let i = 0; i < allBits.length; i += ORIG_BITS_PER_CHAR) {
        const chunk = allBits.slice(i, i + ORIG_BITS_PER_CHAR);
        if (chunk.length === 9) {
            const value = parseInt(chunk, 2);
            result.push(value);
        }
    }

    return result;
}

function numberToBits(num, bits) {
    return num.toString(2).padStart(bits, "0");
}

module.exports = { encode, decode };
