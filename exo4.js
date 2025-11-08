const fs = require("fs");

const fileName = process.argv[2];
const text = process.argv[3];

if (!fileName || !text) {
    console.log("Error: provide filename and text.");
    console.log("Usage: node exo4.js file.txt \"your text\"");
    process.exit(1);
}


fs.writeFile(fileName, text, "utf8", (err) => {
    if (err) {
        console.log("Error writing file:", err);
        return;
    }

    console.log(`File '${fileName}' created successfully.`);

    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file:", err);
            return;
        }

        console.log("File content:");
        console.log(data);
    });
});
