
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

//Funcion que agrega texto a elementos
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

//Funcion de Logica
function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value); 

    if(numeroUsuario === numeroSecreto){
    //si Acierta
    asignarTextoElemento('p',`Acertaste el numero probando ${intentos} ${intentos=== 1 ? 'vez':'veces'}`);
    document.getElementById('reiniciar').removeAttribute('disabled');
   }else{
    //no acierta
    if(numeroUsuario > numeroSecreto){
        asignarTextoElemento('p','El numero es menor');
    }else{
        asignarTextoElemento('p','El numero es mayor');
     }
     console.log('Intento '+intentos);
     intentos++;
     limpiarCaja()
    }  
    return
}

function limpiarCaja(){
   document.querySelector('#valorUsuario').value = '';
}
//Funcion que genera numero aleatorio
function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya se terminaror los numeros 
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se usaron todos los numeros posibles');
    }else{
        //si el numero generado esta en la lista
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

    
} 
function condicionesInicial(){
    asignarTextoElemento('h1', 'Juego numero secreto');
    asignarTextoElemento('p', `Elige un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    //console.log(numeroSecreto);

}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje inicial
    //generar numero aleatorio
    //reset numero de intentos
    condicionesInicial();
    //deshabilitar boton nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');   
}
condicionesInicial();
