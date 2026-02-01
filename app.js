document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("regForm");
    const patientList = document.getElementById("patientList");
    const submitBtn = document.getElementById("submitBtn");
    
    let patients = JSON.parse(localStorage.getItem("patients")) || [];

    function displayPatients() {
        patientList.innerHTML = "";
        patients.forEach((patient, index) => {
            const row = `
                <tr>
                    <td>${patient.name}</td>
                    <td>${patient.email}</td>
                    <td>${patient.age}</td>
                    <td>${patient.phone}</td>
                    <td>${patient.blood}</td>
                    <td>
                        <i class="fas fa-edit btn-edit" onclick="editPatient(${index})"></i>
                        <i class="fas fa-trash btn-delete" onclick="deletePatient(${index})"></i>
                    </td>
                </tr>`;
            patientList.innerHTML += row;
        });
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        
        // Reset Errors
        document.querySelectorAll(".error-msg").forEach(el => el.innerText = "");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const age = parseInt(document.getElementById("age").value);
        const phone = document.getElementById("phone").value.trim();
        const gender = document.getElementById("gender").value;
        const blood = document.getElementById("blood").value;
        const editIndex = document.getElementById("editIndex").value;

        let valid = true;

        if (name === "") { document.getElementById("nameError").innerText = "Name required"; valid = false; }
        if (!email.endsWith("@gmail.com")) { document.getElementById("emailError").innerText = "Use @gmail.com"; valid = false; }
        if (isNaN(age) || age < 15 || age > 70) { document.getElementById("ageError").innerText = "Age 15-70"; valid = false; }
        if (!phone.startsWith("61")) { document.getElementById("phoneError").innerText = "Start with 61......."; valid = false; }

        if (!valid) return;

        const patientData = { name, email, age, phone, gender, blood };

        if (editIndex === "") {
            patients.push(patientData); // Add new
        } else {
            patients[editIndex] = patientData; // Update existing
            document.getElementById("editIndex").value = "";
            submitBtn.innerText = "Register Patient";
        }

        localStorage.setItem("patients", JSON.stringify(patients));
        form.reset();
        displayPatients();
    });

    window.deletePatient = function (index) {
        if(confirm("Are you sure?")) {
            patients.splice(index, 1);
            localStorage.setItem("patients", JSON.stringify(patients));
            displayPatients();
        }
    };

    window.editPatient = function (index) {
        const p = patients[index];
        document.getElementById("name").value = p.name;
        document.getElementById("email").value = p.email;
        document.getElementById("age").value = p.age;
        document.getElementById("phone").value = p.phone;
        document.getElementById("gender").value = p.gender;
        document.getElementById("blood").value = p.blood;
        document.getElementById("editIndex").value = index;
        submitBtn.innerText = "Update Patient";
    };

    displayPatients();
});