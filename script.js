function addStudent() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("mark1").value) || 0;
    let m2 = Number(document.getElementById("mark2").value) || 0;
    let m3 = Number(document.getElementById("mark3").value) || 0;
    let m4 = Number(document.getElementById("mark4").value) || 0;
    let m5 = Number(document.getElementById("mark5").value) || 0;
    let m6 = Number(document.getElementById("mark6").value) || 0;

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5 + m6;

    let subjectCount = 5;

    if (m6 > 0) {
        subjectCount = 6;
    }

    let average = total / subjectCount;

    let grade = "";

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 75) {
        grade = "A";
    }
    else if (average >= 60) {
        grade = "B";
    }
    else if (average >= 50) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    let table = document.getElementById("resultBody");

    let row = `
        <tr>
            <td>${name}</td>
            <td>${total}</td>
            <td>${average.toFixed(2)}</td>
            <td>${grade}</td>
        </tr>
    `;

    table.innerHTML += row;

    document.getElementById("name").value = "";
    document.getElementById("mark1").value = "";
    document.getElementById("mark2").value = "";
    document.getElementById("mark3").value = "";
    document.getElementById("mark4").value = "";
    document.getElementById("mark5").value = "";
    document.getElementById("mark6").value = "";
}