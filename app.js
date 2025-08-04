//login i hasło
const validUsername = "admin"
const validPassword = "admin"

const loginDiv = document.getElementById("login")
const mainDiv = document.getElementById("main")

const loginForm = document.getElementById("loginForm")
const loginMessage = document.getElementById("loginMessage")

loginForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const username = document.getElementById("username").value.trim()
    const password = document.getElementById("password").value

    if (username === validUsername && password === validPassword) {
        loginDiv.style.display = "none"
        mainDiv.style.display = "block"
    } else {
        loginMessage.style.display = "block"
    }
})