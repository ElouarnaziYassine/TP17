const fs = require('fs');
const convert = require('xml-js');
const protobuf = require('protobufjs');

// Load the Protobuf definition from employee.proto
const root = protobuf.loadSync('employee.proto');
const EmployeeList = root.lookupType('Employees');

// Build the employee list
const employees = [];

employees.push({
    id: 1,
    name: 'yazed',
    salary: 9000
});

employees.push({
    id: 2,
    name: 'yassine',
    salary: 22000
});

employees.push({
    id: 3,
    name: 'souaad',
    salary: 23000
});

// Root object compatible with the Employees message
let jsonObject = { employee: employees };

console.log("--- Performance Benchmarks ---\n");

// ---------- JSON ----------

// JSON serialization
console.time('JSON encode');
let jsonData = JSON.stringify(jsonObject);
console.timeEnd('JSON encode');

// JSON decoding
console.time('JSON decode');
let jsonDecoded = JSON.parse(jsonData);
console.timeEnd('JSON decode');


// ---------- XML ----------

// Options for JSON -> XML conversion
const options = {
    compact: true,
    ignoreComment: true,
    spaces: 0
};

// Convert to XML
console.time('XML encode');
let xmlData = "<root>\n" + convert.json2xml(jsonObject, options) + "\n</root>";
console.timeEnd('XML encode');

// XML decoding
console.time('XML decode');
// Convert XML -> JSON (text) -> JS object
let xmlJson = convert.xml2json(xmlData, { compact: true });
let xmlDecoded = JSON.parse(xmlJson);
console.timeEnd('XML decode');


// ---------- Protobuf ----------

// Verify compliance with the Protobuf schema
let errMsg = EmployeeList.verify(jsonObject);
if (errMsg) {
    throw Error(errMsg);
}

// Encode to Protobuf binary
console.time('Protobuf encode');
let message = EmployeeList.create(jsonObject);
let buffer = EmployeeList.encode(message).finish();
console.timeEnd('Protobuf encode');

// Decode Protobuf
console.time('Protobuf decode');
let decodedMessage = EmployeeList.decode(buffer);
// Optional: convert to "plain" JS object
let protoDecoded = EmployeeList.toObject(decodedMessage);
console.timeEnd('Protobuf decode');


// ---------- File Writing ----------

fs.writeFileSync('data.json', jsonData);
fs.writeFileSync('data.xml', xmlData);
fs.writeFileSync('data.proto', buffer);

// ---------- Size Measurement ----------

const jsonFileSize = fs.statSync('data.json').size;
const xmlFileSize = fs.statSync('data.xml').size;
const protoFileSize = fs.statSync('data.proto').size;

console.log(`\n--- File Sizes ---`);
console.log(`Size of 'data.json' : ${jsonFileSize} bytes`);
console.log(`Size of 'data.xml'  : ${xmlFileSize} bytes`);
console.log(`Size of 'data.proto': ${protoFileSize} bytes`);
