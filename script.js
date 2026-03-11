let display = document.getElementById("display");
function appendValue(value){
    display.value += value;
}
function ClearDisplay(){
    display.value = "";
}
function DeleteLast(){
    display.value = display.value.slice(0,-1);
}
function Calculate(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}