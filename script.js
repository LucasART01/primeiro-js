/*function conversao(){
    let cm = Number(prompt("Digite um número: "))
    let metros = cm / 100

    alert("O valor em metros é "+metros)
}

conversao()*/


/*function conversao(){
    let real = Number(prompt("Reais: "))
    let dolar = real / 5

    alert("O valor em dólares é "+dolar)
}

conversao()*/

/*function maior(){
    let n1 = Number(prompt("Digite um número: "))
    let n2 = Number(prompt("Digite outro número: "))

    if(n1 > n2){
        alert("O maior número é" +n1)
    }else if
    else{
        alert("O maior número é" +n2)
    }
}

maior()*/

/*function conversao(){
    let fahrenheit = Number(prompt("Digite a temperatura em fahrenheit: "))
    let celsius = ( fahrenheit - 32) * 5 / 9

    alert("O valor em celsius é "+celsius)
}

conversao()*/

function validar(){
    let usuario = prompt("Digite seu usuário:")
    let senha = prompt("Digite sua senha:")

    if (usuario == 'carlos' && senha == '12345' ) {
        alert("Seja bem-vindo "+usuario)
       
    } else {
        alert("usúario inválido")
    }
}
 
validar()
