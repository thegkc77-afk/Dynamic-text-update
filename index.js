let input = document.getElementById("Input")

let para = document.getElementById("Paragraph")

let button = document.getElementById("Button")


button.addEventListener("click", function(){
    let userText = input.value;
    para.innerHTML = userText;
})