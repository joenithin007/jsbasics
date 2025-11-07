let username="joenithin"
console.log(username)  //joenithin

let lastname="nithin"
let firstname="joe"
console.log(firstname)  //joe
console.log(lastname)  //nithin

let $fname="nithi"
let $lname="jo"
// let 0name="jn";  numeric letters are not valid in first letter
console.log($fname)  //nithi
console.log($lname)  //jo

let newemployeeid=10
let newEmployeeId=10     //camelCase 
let NewEmployeeId=10     //PascalCase
let New_Employee_Id=10   //Under_Case  
let new_employee_id=10   //under_case

var age=30;  //declaration and initialization 
var age;  //declaration
age=18;  //initialization or assigning
var age=19;  //re-declaration is possible
age=20;  //reinitialize or reassign is also possible in var
console.log(age)

let newage;  //declaration and initialization
newage=50
//let newage=25;  //in let , re-declaration is not possible
newage=20  //reassign is possible in let
console.log(newage)

const employeename="nijo";
//employeename="joni"  //in const , re-assign is not possible
//const employeename="nitjoe"  //re-declaration is also not possible in const
console.log(employeename)

//printing statements
//alert(employeename)
//document.write(newage)
//document.writeln(newage)

//confirm(newage);

//let userage=prompt( "enter your age" )
//let userage;

//console.log(userage);
//console.error(userage);
//console.warn(userage);
//console.clear(userage);

//primitive data type
//number
var num=120;
var num=1.25;

//string
let userName="javascript is a scripting language"
userName='javascript is a single threated language'
userName ='joe nithin'

//boolean
let condition=true;
condition=false;

//undefined
let noValue;  //let noValue=undefined;

//null
let emptyValue=null;

console.log(num);
console.log(userName);
console.log(condition);
console.log(noValue);
console.log(emptyValue);

//single line command
/*
multiline command
multiline command
*/

//non-primitive datatype or reference type
//array
let multiusers=["java","python","javascript","instagram"];
console.log(multiusers);
console.log(multiusers[0],multiusers[1],multiusers[3]);
console.log(multiusers.length);
console.log(multiusers.length-1);
console.log(multiusers[multiusers.length-3]);

//object
//key value pair
let vehicle={
    vehicleType:"four wheeler",
    brand:"TATA",
    price:1000000,
    type:"electric"
}
console.log(vehicle);
console.log(vehicle.brand);
console.log(vehicle.price);
console.log(vehicle.type)


