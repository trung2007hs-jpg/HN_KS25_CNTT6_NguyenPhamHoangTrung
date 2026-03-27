let students = JSON.parse(localStorage.getItem("students")) || [
    {id: 1, studentid: "SV001", name: "Lê Văn A", email:"lva@gmail.com", score: 8, result: "Pass"},
    {id: 2, studentid: "SV002", name: "Lê Văn B", email:"lvb@gmail.com", score: 4, result: "Failed"},
];

function render() {
    let table = document.getElementById("listStudent")
    table.innerHTML = "";
    students.forEach(student => {
        table.innerHTML += `<tr>
                <td>${student.id}</td>
                <td>${student.studentid}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.score}</td>
                <td>${student.result}</td>
            </tr>`
    });
}

function addStudent() {
    const studentidInput = document.getElementById("studentId").value.trim()
    const nameInput = document.getElementById("studentName").value.trim()
    const emailInput = document.getElementById("studentEmail").value.trim()
    const scoreInput = document.getElementById("studentScore").value
    if (studentidInput === ""||nameInput ===""|| emailInput ===""|| scoreInput==="" || scoreInput >= 10) {
        alert("Vui lòng nhập đầy đủ và đúng thông tin");
        return;
    }
    let newStudent = {
        id: students.length !== 0 ? students[students.length -1].id +1 :1,
        studentid: studentidInput,
        name: nameInput,
        email: emailInput,
        score: scoreInput,
        result: scoreInput >= 5 ?  "Pass" : "Failed",
    }
    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students))
    document.getElementById("studentId").value = ""
    document.getElementById("studentName").value = ""
    document.getElementById("studentEmail").value = ""
    document.getElementById("studentScore").value = ""
    render();

}

render();
