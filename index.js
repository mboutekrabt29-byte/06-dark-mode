const togglebutton = document.querySelector("button")
const body = document.querySelector("body")

function tugglemode() {
    console.log("hello")
    body.classList.toggle("dark")
}

togglebutton.addEventListener("click",tugglemode)