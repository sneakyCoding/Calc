const display = document.getElementById("display")
const btns = document.querySelectorAll("button")

let input = ""

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        if(btn.textContent === "C") {
            input = ""
            display.value = ""
        }else if(btn.textContent === "="){
            try{input = eval(input).toString()
            display.value = input}catch{
                display.value = "error"
            }
        } else{
            input += btn.textContent
            display.value = input
        }
    })
})