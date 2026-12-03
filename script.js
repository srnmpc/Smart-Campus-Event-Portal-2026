// Smart Campus Event Portal

// Registration Form
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        // Get Form Values
        const studentName = document.getElementById("studentName").value;
        const registerNo = document.getElementById("registerNo").value;
        const department = document.getElementById("department").value;
        const year = document.getElementById("year").value;
        const phone = document.getElementById("phone").value;
        const eventName = document.getElementById("eventName").value;

        // Create Object
        const registration = {
            studentName,
            registerNo,
            department,
            year,
            phone,
            eventName
        };

        // Get Existing Data
        let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

        // Add New Registration
        registrations.push(registration);

        // Save to Local Storage
        localStorage.setItem("registrations", JSON.stringify(registrations));

        alert("Registration Successful!");

        registerForm.reset();

    });

}

// Display Registrations
const registrationList = document.getElementById("registrationList");

if (registrationList) {

    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

    if (registrations.length === 0) {

        registrationList.innerHTML = "<h3>No Registrations Found</h3>";

    } else {

        registrations.forEach(function (item) {

            registrationList.innerHTML += `
                <div class="card">
                    <h3>${item.eventName}</h3>
                    <p><strong>Name:</strong> ${item.studentName}</p>
                    <p><strong>Register No:</strong> ${item.registerNo}</p>
                    <p><strong>Department:</strong> ${item.department}</p>
                    <p><strong>Year:</strong> ${item.year}</p>
                    <p><strong>Phone:</strong> ${item.phone}</p>
                </div>
            `;

        });

    }

}