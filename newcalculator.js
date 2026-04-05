function calculate(){
    let input = document.getElementById("display").value;
    try{
        document.getElementById("display").value = eval(input);
    }catch{
        alert("Error");
    }
}

function addToDisplay(num){
    document.getElementById("display").value += num;
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function deleteLast(){
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}