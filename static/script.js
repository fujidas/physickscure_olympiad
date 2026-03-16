document.getElementById("classSelect").addEventListener("change", function(){

fetch("/results")

.then(response => response.json())

.then(data => {

let selected = document.getElementById("classSelect").value

let box = document.getElementById("resultBox")

if(data[selected]){

box.innerHTML =
`<a href="${data[selected]}" target="_blank">
📄 View Result PDF
</a>`

}

})

})
window.addEventListener("scroll", function(){

let elements = document.querySelectorAll("section")

elements.forEach(el => {

let position = el.getBoundingClientRect().top
let screen = window.innerHeight

if(position < screen-100){

el.style.opacity = "1"
el.style.transform = "translateY(0)"

}

})

})