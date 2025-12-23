# Serialization Benchmarking Node.js App

## Overview
This project demonstrates and compares three popular data serialization formats:
1. **JSON** (JavaScript Object Notation)
2. **XML** (Extensible Markup Language)
3. **Protocol Buffers** (Protobuf)

The application creates an employee dataset and performs serialization (encoding) and deserialization (decoding) operations for each format, measuring the execution time to highlight performance differences.

## Features
- **JSON Serialization**: Standard stringify/parse.
- **XML Conversion**: Uses `xml-js` for conversion to/from XML.
- **Protobuf Handling**: Uses `protobufjs` with a defined schema (`employee.proto`).
- **Performance Metrics**: Logs execution time for encoding and decoding.
- **File Output**: Generates `data.json`, `data.xml`, and `data.proto` for size comparison.

## Prerequisites
- **Node.js**: Installed on your machine.
- **npm**: Node package manager.

## Installation
1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage
Run the main script:
```bash
node index.js
```

The console will display the time taken for each operation and the final file sizes.
