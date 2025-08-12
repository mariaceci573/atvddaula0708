

let n1 = Number(prompt("Digite a primeira nota:"))
let n2 = Number(prompt("Digite a segunda nota:"))
let n3 = Number(prompt("Digite a terceira nota:"))

let p1 = Number(prompt("Digite o primeiro peso:"))
let p2 = Number(prompt("Digite o segundo peso:"))
let p3 = Number(prompt("Digite o terceiro peso :"))

let mp = (n1 * p1 + n2 * p2 + n3 * p3 )/( p1 * p2 * p3 )
console.log("O resultado eh" +( mp))
