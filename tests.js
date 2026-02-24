const { encode } = require('./index');
const { testData } = require('./testData');

function test(data) {
    const result = encode(data);
    const originalStr = data.join(",");
    console.debug("Коэфициент сжатия:", (originalStr.length / result.length).toFixed(2));
}

testData.map(([name, data]) => {
    console.debug("=== Start test:", name, "===");
    test(data);
    console.debug("");
});