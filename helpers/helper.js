const fs = require('fs');

const readJSON = (pathFile) => {
    const data = fs.readFileSync(pathFile, 'utf-8');
    return JSON.parse(data);
};

const saveJSON = (pathFile, data) => {
    fs.writeFileSync(pathFile, JSON.stringify(data, null, 2));
};

module.exports = {
    readJSON,
    saveJSON
};