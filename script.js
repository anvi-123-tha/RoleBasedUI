
const users = [
    {
        email: "admin@gmail.com",
        password: "admin123",
        role: "Admin",
        name: "Administrator"
    },
    {
        email: "user@gmail.com",
        password: "user123",
        role: "User",
        name: "Normal User"
    }
];

function loginUser() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let found = users.find(
        u => u.email === email && u.password === password
    );

    if (found) {
        sessionStorage.setItem("loggedUser", JSON.stringify(found));
        showDashboard(found);
    } else {
        document.getElementById("error").innerText =
            "Invalid email or password!";
    }
}

function showDashboard(user) {
    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "block";

    document.getElementById("welcome").innerText =
        "Welcome, " + user.name;

    document.getElementById("role").innerText =
        "Role: " + user.role;

    let content = document.getElementById("content");

    if (user.role === "Admin") {
        content.innerHTML = `
            <h2>Admin Dashboard</h2>
            <p>Welcome to the administration panel.</p>
            <ul>
                <li>View All Users</li>
                <li>Manage Users</li>
                <li>View Reports</li>
                <li>Manage Application</li>
            </ul>
        `;
    } else {
        content.innerHTML = `
            <h2>User Dashboard</h2>
            <p>Welcome to your personal dashboard.</p>
            <ul>
                <li>View My Profile</li>
                <li>View My Activities</li>
                <li>Update My Details</li>
            </ul>
        `;
    }
}

function logout() {
    sessionStorage.removeItem("loggedUser");
    location.reload();
}

window.onload = function () {
    let user = sessionStorage.getItem("loggedUser");

    if (user) {
        showDashboard(JSON.parse(user));
    }
};
