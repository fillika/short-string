const { encode, decode } = require('./index');
const { testData } = require('./testData');

describe("encode", () => {
    test("Длина после кодировки ниже", () => {
        const data = [3, 2, 5, 123, 8];
        const result = encode(data);
        expect(result.length < data.join(",").length).toBeTruthy();
    });
});

describe("decode", () => {
    test.each(testData)("%s", (name, data) => {
        const encoded = encode(data);
        expect(decode(encoded)).toStrictEqual(data);
    });
});
