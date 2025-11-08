const fs = require("fs");


const fileName = process.argv[2];

if (!fileName) {
    console.log("Error: You must provide a file name.");
    console.log("Usage: node ReadFile.js filename.txt");
    process.exit(1);
}
fs.readFile(fileName, "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err.message);
        return;
    }

    console.log(data);
});
