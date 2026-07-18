// caculator program


const display = document.getElementById("display");

function appendtodisplay (value){
    display.value += value;
}
function cleardisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
catch(eror){
    display.value ="eror"
  }
}  

console.log("keoll");
