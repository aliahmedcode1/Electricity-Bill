var unit = +prompt("Enter your unit ")

if (unit <= 100) {
    console.log('per unit rate is RS.5');
    
}else if (unit == 101 || unit <= 200) {
    console.log('per unit rate is RS.7');

}else if (unit == 201 || unit < 500) {
    console.log('per unit rate is RS.10');

}else if (unit >= 500) {
    console.log('per unit rate is RS.12');

}else{
    console.log('invalid input plz enter the value of your unit');
}

