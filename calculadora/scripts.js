const numeros= document.querySelectorAll(".num")
const operadores= document.querySelectorAll(".operador")
const ponto= document.querySelector(".ponto")
const display= document.querySelector("#displayInput")
const igual= document.querySelector(".igual")
const reset= document.querySelector(".reset")

let calculando=false;
let operador=null;
let valorAnterior="";
let operacaoAtual=""
let novoValor=""

const apagar=()=>{
    calculando=false;
    operando=null;
    valorAnterior="";
    operacaoAtual=""
    Atualizadisplay()
}


const Atualizadisplay= ()=>{
    display.value= operacaoAtual; 
}

const insereNumero = (evento)=>{
   if(valorAnterior ==""){
        operacaoAtual += evento.target.textContent;
        
   }else{
        novoValor += evento.target.textContent;
        operacaoAtual += novoValor;
   }
  Atualizadisplay()
}

const inserPonto=()=>{
    if(operacaoAtual.indexOf(".")=== -1){
        operacaoAtual += "."
        Atualizadisplay()
    }
}

const insereOperador= (evento)=>{
    if (operador ==null && operacaoAtual!='') {
        operador= evento.target.textContent
        valorAnterior= operacaoAtual;
        operacaoAtual +=operador;
        
        console.log(valorAnterior)
        Atualizadisplay()
    }
    
}

const clacula= ()=>{
    let resultado=null;
    let convertAtual= parseFloat(novoValor)
    let convertAnterior= parseFloat(valorAnterior)
    switch (operador) {
        case "+":
            resultado= convertAnterior + convertAtual
            break;
        case "-":
            resultado= convertAnterior - convertAtual
            break;
        case "*":
            resultado= convertAnterior * convertAtual
            break;
        case "/":
            resultado= convertAnterior / convertAtual
            break;
    
        default:
            break;
    }
    operacaoAtual= String(resultado)
    culculando=true;
    Atualizadisplay()
}

numeros.forEach((bt)=>bt.addEventListener("click",insereNumero));
ponto.addEventListener("click", inserPonto);
reset.addEventListener("click", apagar);
operadores.forEach((op)=>op.addEventListener("click", insereOperador));
igual.addEventListener("click",clacula)