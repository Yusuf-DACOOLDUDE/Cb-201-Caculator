function add(){
    const firstnumber = Number(document.getElementById("num1").value)
    const secondnumber = Number(document.getElementById("num2").value)

    const sum = (firstnumber + secondnumber)
    console.log(sum)

    const answerDiv = document.getElementById("answer")
    answerDiv.textContent = sum
}

function clearjawn(){
    const firstnumber = document.getElementById("num1").value = " "
    const secondnumber = document.getElementById("num2").value = " "
    const answerDiv = document.getElementById("answer").textContent = " "
}

function subtract(){
    const firstnumber = Number(document.getElementById("num1").value)
    const secondnumber = Number(document.getElementById("num2").value)

    const sum = (firstnumber - secondnumber)
    console.log(sum)

    const answerDiv = document.getElementById("answer")
    answerDiv.textContent = sum
}

function multiply(){
    const firstnumber = Number(document.getElementById("num1").value)
    const secondnumber = Number(document.getElementById("num2").value)

    const sum = (firstnumber * secondnumber)
    console.log(sum)

    const answerDiv = document.getElementById("answer")
    answerDiv.textContent = sum
}

function divide(){
    const firstnumber = Number(document.getElementById("num1").value)
    const secondnumber = Number(document.getElementById("num2").value)

    const sum = (firstnumber / secondnumber)
    console.log(sum)

    const answerDiv = document.getElementById("answer")
    answerDiv.textContent = sum
}

function square(){
    const firstnumber = Number(document.getElementById("num1").value)

    const sum = (firstnumber * firstnumber)
    console.log(sum)

    const answerDiv = document.getElementById("answer")
    answerDiv.textContent = sum
}

function sqrt(){
    const firstnumber = Number(document.getElementById("num1").value)

    const sum = Math.sqrt(firstnumber)
    console.log(sum)

    const answerDiv = document.getElementById("answer")
    answerDiv.textContent = sum
}   
