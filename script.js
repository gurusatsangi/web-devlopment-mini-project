const buttons = document.querySelectorAll('button');
const input = document.getElementById("inputbox");


let equation="";

buttons.forEach(button =>{
    button.addEventListener("click",(e)=>{
        let buttonText = e.target.innerText;
        if (buttonText==="="){
            try{
                equation=eval(equation);
            }
            catch{
                equation="error";
            }
            input.value=equation;
            return;
        }
        else if(buttonText==="AC"){
            equation="";
            input.value=equation;
            return;
        }
        else if(buttonText==="DEL"){
            equation = equation.slice(0,-1);
            input.value=equation;
            return;
        }
        else{
            if(buttonText==="×")buttonText="*";

            equation+=buttonText;
            input.value=equation;
            return;
        }
        
    });

});