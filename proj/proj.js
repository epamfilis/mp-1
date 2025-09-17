let one = document.getElementById("one")
let two = document.getElementById("two")
let output = document.getElementById("output")
function doAdd(){
    output.innerHTML= String(Number(one.value) + Number(two.value))
}
function doSubtract(){
    output.innerHTML= String(Number(one.value) - Number(two.value))
}
function doMultiply(){
    output.innerHTML= String(Number(one.value) * Number(two.value))
}
function doDivide(){
    output.innerHTML= String(Number(one.value) / Number(two.value))
}
function doExp(){
    output.innerHTML= String(Number(one.value) ** Number(two.value))
}
function doClear(){
    document.getElementById("one").value=""
    document.getElementById("two").value=""
    document.getElementById("output").innerHTML=""
}