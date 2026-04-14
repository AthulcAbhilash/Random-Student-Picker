const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.static("public"));
app.use(express.json());

const studentsData = JSON.parse(fs.readFileSync("students.json"));

let remainingStudents = [];
function resetPoolData() {
    remainingStudents = [];
    Object.values(studentsData).forEach(list => {
        remainingStudents = remainingStudents.concat(list);
    });
}

resetPoolData();

function pickRandom(count, genderFilter) {
    let filtered = remainingStudents;
    if (genderFilter === "M") {
        filtered = remainingStudents.filter(s => s.gender === "M");
    }
    else if (genderFilter === "F") {
        filtered = remainingStudents.filter(s => s.gender === "F");
    }

    let selected = [];
    for (let i = 0; i < count && filtered.length > 0; i++) {
        const index = Math.floor(Math.random() * filtered.length);
        const chosen = filtered[index];
        selected.push(chosen.name);
        const mainIndex = remainingStudents.findIndex(s => s.name === chosen.name);
        if (mainIndex !== -1) {
            remainingStudents.splice(mainIndex, 1);
        }
        filtered.splice(index, 1);
    }
    return selected;
}

app.post("/pick", (req, res) => {
    const { count, gender } = req.body;
    const selectedStudents = pickRandom(count, gender);
    res.json(selectedStudents);
});

app.post("/reset", (req, res) => {
    resetPoolData();
    res.json({ message: "Pool reset" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});