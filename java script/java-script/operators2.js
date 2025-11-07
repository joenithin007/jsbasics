//operators
//arithmetic operator
console.log(10+20);  //addition
console.log(20-10);  //subtraction
console.log(10*20);  //multiplication
console.log(10/2);  //quotient in division
console.log(10%3);  //modulus / remainder in division

//exponential
console.log(2**3);  //power value

//increment-decrement
let numb=10
numb=numb+1  //10+1=11
console.log(numb)

//increment ( ++ )increasing +1
let numb1=10;
numb1++;  //post increment  num=num+1  10+1=11
++numb1; //pre increment  11+1=12
console.log(numb1)

//decrement ( -- )decreasing -1
let numb2=10;
numb2--;  //post decrement  num=num-1  10-1=9
--numb2;  //pre decrement  9-1=8
console.log(numb2)

//post increment
//1.substitute
//2.operation
//3.increment

let numbr=20;
//let numbr1=numbr++;  //numbr1=20++  //numbr1=20;
//console.log(numbr,numbr1)
let numbr1=numbr++ + numbr++  //numbr1=20 + 21=41
console.log(numbr1)

//pre increment
//1.sunstitute with increment
//2.operation

let newnum=40;  //42
//let newnum1=++newnum;  //newnum1=40  //1+40=41
let newnum1=++newnum + ++newnum  // newnum1 = 41 + 1 = 42 + 41 = 83
console.log(newnum)  
console.log(newnum1)  

//pre-decrement and post-decrement
let num=20;  //20
num1=--num - --num  //num1 = 20 - 1 = 19) - (19 - 1 = 18 / 19 - 18= 1  //18
num2=--num - num--  //num2 = 17 - 17 = 0  //16
num3=--num + --num  //num3 = 15 + 14 = 29  //14
num4=--num + num--  //num4 = 13 + 13 = 26  //12
num5=num-- - --num  //num5 = 12 - 10 = 2  //10
num6=num-- - num--  //num6 = 10 - 9 = 1  //8
num7=num-- + --num  //num7 = 8 + 6 = 14  //6
num8=num-- + num--  //num8 = 6 + 5 = 11  //4
console.log(num)
console.log(num1)
console.log(num2)
console.log(num3)
console.log(num4)
console.log(num5)
console.log(num6)
console.log(num7)
console.log(num8)

//assignment operator
//addition+
let age=20
age +=20  //age = age + 20  / 20+20=40
let addval=10
age += addval  //40 + 10 = 50
console.log(age)
//subtraction-
let age1=20
age1 -= 5  //20-5=15
let subval=5
age1 -= subval  //15-5=10
//multiplication*
age1*=2  //10*2=20
//division/,%
age1/=2  //20/2=10
age1%=2  //10%2=0
//power**
age1**=2  //if age1 is 20 means 20** is 200
console.log(age1)

//relational operator  //comparison operator
console.log(10<20)  //less than 
console.log(20>10)  //greater than
console.log(40=='40')  //equal to
console.log(40===40)  //strict equal to
console.log(40 !=  40)  //not equal to
console.log(40 !==  '40') //strict not equal to
console.log(40 !== 40)  //strict not equal to

//logical operator 
//logical AND ( && ) 
// true-true=true
// true-false=false
// false-true=false
// false-false=false /1false=all false
let age2=18
age2=35
console.log(age>=18 && age<=30)
age2=16
console.log(age>=18 && age<=30)
let idproof="aadhaar"
console.log(idproof=="pancard" && idproof =="driving license")  //false 

//logical OR ( || )
// true-true=true
// true-false=true
// false-true=true
// false-false=false // all false means only false
let pwd=1234
console.log(pwd ==1234 || pwd ==4321)  //true-false=true
console.log(pwd ==2345 || pwd == 2134)  //false-false=false 
let usrname="nithin"
console.log(pwd==1234|| usrname=="nithin")  //true-true=true

//logical not ( ! )  //true=false  //false=true
console.log(!(10>2))
console.log(!(10<2))

