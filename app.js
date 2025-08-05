//login i hasło
const validUsername = "admin"
const validPasswordHash = CryptoJS.MD5("admin").toString()

const loginDiv = document.getElementById("login")
const mainDiv = document.getElementById("main")

const loginForm = document.getElementById("loginForm")
const loginMessage = document.getElementById("loginMessage")

loginForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const username = document.getElementById("username").value.trim()
    const password = document.getElementById("password").value

    const passwordHash = CryptoJS.MD5(password).toString()

    if (username === validUsername && passwordHash === validPasswordHash) {
        loginDiv.style.display = "none"
        mainDiv.style.display = "block"
    } else {
        loginMessage.style.display = "block"
    }
})