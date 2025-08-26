const result = document.getElementById('input')

function append(a) {
    input.value+=a
}
const op = document.getElementById('op')

function cleared() {
    input.value =" "
}
function backspace() {
    input.value = input.value.slice(0,-1)
}
 function calculate() {
    try {
       input.value = eval(input.value)
    } catch  {
        input.value ="Error"
        // // input.value= alert('Inavlid input')
        // input.value=""
    }
 }