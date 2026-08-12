const fs = require('fs');

// Read the source JavaScript file
const sourceCode = fs.readFileSync('assets/js/admin.js', 'utf8');

// Wrap the code with an IIFE
const wrappedCode = `(function(){\n${sourceCode}\n})();`;

// Write the wrapped code back to the file
fs.writeFileSync('assets/js/admin.js', wrappedCode, 'utf8');
