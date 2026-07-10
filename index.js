/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn")
const inputNumber = document.getElementById("input-number")
let lengthEl = document.getElementById("length-result")
let volumeEl = document.getElementById("volume-result")
let massEl = document.getElementById("mass-result")

convertBtn.addEventListener("click", function(){
    let number = inputNumber.value
    console.log(number)
    
    let feet = number * 3.281
    console.log(feet)
    
    let meters = number / 3.281
    console.log(meters)
    
    lengthEl.innerText = `${number} meters = ${feet.toFixed(3)} feet | ${number} feet = ${meters.toFixed(3)} meters`
    
    let gallon = number * 0.264
    console.log(gallon)
    
    let liters = number / 0.264
    console.log(liters)
    
    volumeEl.innerText = `${number} liters = ${gallon.toFixed(3)} gallons | ${number} gallons = ${liters.toFixed(3)} liters`
    
    let pound = number * 2.204
    console.log(pound)
    
    let kilos = number / 2.204
    console.log(kilos)
    
    massEl.innerText = `${number} kilos = ${pound.toFixed(3)} pounds | ${number} pounds = ${kilos.toFixed(3)} kilos`
})