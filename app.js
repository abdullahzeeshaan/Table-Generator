let userName = prompt("Plesae enter your name")
let number = +prompt("Please enter the number for which you want to generate the table");
let start = +prompt("From where do you want to generate the table?")
let limit = +prompt("Up to where do you want to generate the table?"); 

document.write(userName, "<br>");

for(var i = start; i <= limit; i++){
    document.write(number, "*", i, "=", number * i, "<br>", "<hr>");
}