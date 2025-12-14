let not = 30 ;

// if(not >= 50){
//     document.writeln("geçtiniz notunuz " +not)
// } else{
//     document.writeln("kaldınız notunuz " +not)
// }
let yaş =  Number(prompt("yaşınız : "));
console.log(typeof yaş);

let para = Number(prompt("bütçeniz : "))

if(yaş >= 18 && para >= 3000){
    alert("ehliyet sınavına katılabilirsiniz");
} else{
    alert("ehliyet sınavına katılamazsınız")
}