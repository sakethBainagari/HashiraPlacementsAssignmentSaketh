// Shamir's Secret Sharing - Finding the constant term
const fs = require('fs');

// Function to read JSON file
function readJsonFile(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading file ${filename}:`, error.message);
        return null;
    }
}

function decodeValue(value, base) {
    // Convert from given base to decimal
    return parseInt(value, parseInt(base));
}

function lagrangeInterpolation(points, x) {
    let result = 0;
    const n = points.length;
    
    for (let i = 0; i < n; i++) {
        let term = points[i].y;
        
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                term = term * (x - points[j].x) / (points[i].x - points[j].x);
            }
        }
        result += term;
    }
    
    return Math.round(result);
}

function findSecret(testCase) {
    console.log("Processing test case...");
    
    const n = testCase.keys.n;
    const k = testCase.keys.k;
    
    console.log(`n = ${n}, k = ${k}`);
    
    // Decode all points
    const points = [];
    
    for (let key in testCase) {
        if (key !== 'keys') {
            const x = parseInt(key);
            const base = testCase[key].base;
            const value = testCase[key].value;
            
            const y = decodeValue(value, base);
            points.push({ x: x, y: y });
            
            console.log(`Point (${x}, ${y}) - decoded from base ${base}: ${value}`);
        }
    }
    
    // Use first k points for interpolation
    const selectedPoints = points.slice(0, k);
    console.log(`Using ${k} points for interpolation:`, selectedPoints);
    
    // Find the constant term (value at x = 0)
    const secret = lagrangeInterpolation(selectedPoints, 0);
    
    return secret.toString(); // Convert BigInt to string for display
}

// Main function to process JSON files
function main() {
    // Read test case files
    const testCase1 = readJsonFile('testcase1.json');
    const testCase2 = readJsonFile('testcase2.json');
    
    if (testCase1) {
        console.log("=== TEST CASE 1 ===");
        const secret1 = findSecret(testCase1);
        console.log(`Secret (constant term): ${secret1}\n`);
    } else {
        console.log("Could not read testcase1.json");
    }
    
    if (testCase2) {
        console.log("=== TEST CASE 2 ===");
        const secret2 = findSecret(testCase2);
        console.log(`Secret (constant term): ${secret2}\n`);
    } else {
        console.log("Could not read testcase2.json");
    }
}

// Run the program
main();