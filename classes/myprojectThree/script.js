const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        // Convert percentages (e.g. 50% -> (50/100))
        expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        display.value = eval(expression);

    } catch (error) {
        display.value = "Error";

        setTimeout(function () {
            display.value = "";
        }, 1000);
    }
}
const display = document.getElementById("display");

let history = [];

// Number Buttons
function appendValue(value){
    display.value += value;
}

// Clear
function clearDisplay(){
    display.value = "";
}

// Delete
function deleteLast(){
    display.value = display.value.slice(0,-1);
}

// Calculate
function calculate(){

    try{

        let expression = display.value;

        expression = expression
            .replace(/÷/g,"/")
            .replace(/×/g,"*");

        let result = eval(expression);

        history.push(expression + " = " + result);

        display.value = result;

        updateHistory();

    }catch{

        display.value = "Error";

        setTimeout(function(){

            display.value="";

        },1000);

    }

}

