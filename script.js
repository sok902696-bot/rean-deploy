const display = document.getElementById("display");
//  Display 
function appendToDisplay(value){
    display.value +=value;
}

// clear
function ClearDisplay(){
    display.value = "";
}

function Caculate(){
    try {
       display.value = eval(display.value); 
    } catch (error){
        display.value = "Error";
    }
    
}
eval("20+5");
console.log(eval);
eval("455/10");
console.log(eval);


