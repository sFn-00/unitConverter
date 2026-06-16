const CONVERSIONS = {
    length:  { factor: 3.281, units: ["meters", "feet"] },
    volume:  { factor: 0.264,   units: ["litres", "gallons"] },
    mass:    { factor: 2.204,   units: ["kilograms", "pounds"] },
}

const inputEl = document.getElementById("input-el")
const btnEl   = document.getElementById("convert-btn")
const spans   = {
    length: document.getElementById("length-span"),
    volume: document.getElementById("volume-span"),
    mass:   document.getElementById("mass-span"),
}

function convert(value, factor) {
    return {
        forward: (value * factor).toFixed(3),
        reverse: (value / factor).toFixed(3),
    }
}

function render(value) {
    for (const [type, { factor, units }] of Object.entries(CONVERSIONS)) {
        const { forward, reverse } = convert(value, factor)
        const [unitA, unitB] = units
        spans[type].textContent = 
            `${value} ${unitA} = ${forward} ${unitB} | ${value} ${unitB} = ${reverse} ${unitA}`
    }
}

function validateInput(value) {
    return !isNaN(value) && value.trim() !== ""
}

btnEl.addEventListener("click", function () {
    const value = inputEl.value
    if (!validateInput(value)) {
        alert("Please enter a valid number")
        return
    }
    render(Number(value))
})