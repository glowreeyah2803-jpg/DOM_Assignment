// JSON DATA (IMPORTANT: correct format)
let schoolData = {
    classA: [
        { name: "Amara", CSC101: 72, CSC102: 55, CSC103: 68 },
        { name: "Chidi", CSC101: 40, CSC102: 48, CSC103: 35 },
        { name: "Ngozi", CSC101: 85, CSC102: 90, CSC103: 78 },
        { name: "Emeka", CSC101: 60, CSC102: 52, CSC103: 44 }
    ],
    classB: [
        { name: "Fatima", CSC101: 91, CSC102: 88, CSC103: 95 },
        { name: "Tunde", CSC101: 30, CSC102: 45, CSC103: 50 },
        { name: "Blessing", CSC101: 77, CSC102: 63, CSC103: 70 },
        { name: "Seun", CSC101: 55, CSC102: 49, CSC103: 58 }
    ]
};

let table = document.getElementById("resultTable");

for (let className in schoolData) {

    schoolData[className].forEach(student => {

        let average = (student.CSC101 + student.CSC102 + student.CSC103) / 3;

        let status = average >= 50 ? "Pass" : "Fail";

        let row = `
            <tr>
                <td>${student.name}</td>
                <td>${average.toFixed(2)}</td>
                <td class="${status.toLowerCase()}">${status}</td>
            </tr>
        `;

        table.innerHTML += row;
    });
} 