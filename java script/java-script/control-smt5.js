//control statement
//if-statement
//if (condition){statement}
let age=16;
if (age>=18) 
    {console.log("you are eligible for voting")} 

//if true means o/p is you are eligible to vote otherwise no output is found

//if-else statement
//if (condition){statement}
//else{statement}
let age1=17
if (age1<=18)
   {console.log("you are not eligible for voting")}
else
   {console.log("you are eligible for voting")}


let pwd=false
if (pwd)
{console.log("welcome")}
else{console.log("incorrect password")}


//if else if statement

/*if(){
}
else if(condition){
statement}
else if(condition){
statement}
else if(condition){
statement}
else{
    statement}
*/

let hour=17
if(hour>=1 && hour<=6){
    console.log("early morning")
}
else if(hour>=7 && hour<=12){
    console.log("morning")
}
else if(hour>=13 && hour<=18){
    console.log("afternoon")
}
else if(hour>=19 && hour<=24){
    console.log("evening")
}
else
{console.log("time is invalid")}


let mark=76
if(mark<=34){
    console.log("better luck next time")
}
else if(mark>=35 && mark<=50){
    console.log("improve your self")
}
else if(mark>=51 && mark<=75){
    console.log("good performance");
}
else if(mark>=76 && mark<=100){
    console.log("excellent performance")
}


//switch statement

switch(expression){
case value:statement;
break;
case value:statement;
break;
default:statement;
break;}

let tsignal="yellow"
switch (tsignal){
    case "red":console.log("stop")
    break;
    case "yellow":console.log("get ready")
    break;
    case "green":console.log("goo")
    break;
    default:console.log("pay fine")
}
let uname="nithin"
switch (uname){
    case "nithin":console.log("it's me")
    break
    case "ajith":console.log("thala")
    break
    case "ronaldo":console.log("chrono")
    break
    case "dhoni":console.log("7hala for reason")
    break
    default:console.log("nothing")
}


//fall through method
let day="suday"
switch (day){
    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":console.log("week day")
    break;
    case "saturday":
    case "sunday":console.log("week end")
    break;
    default :console.log("it is not a day")
}


//nested-if
let age2=18
let height=150
let weight=60
if (age2>=18){
    if(height>=150){
        if(weight>=60){console.log("you are eligible");
        
        }
        else{console.log("your weight is not accepted");
        }

    }
    else{console.log("your height is not accepted");
    }

}
else{console.log("your age is not accepted")}


//ternary operator

condition ? "statement1" : "statement2"

let password=true ? console.log("password is correct"):console.log("password is incorrect");

let password1=true
password1 ? console.log("password is correct"):console.log("password is incorrect");































