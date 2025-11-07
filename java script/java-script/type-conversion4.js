//type conversion
let str="45"
let str1=100
console.log(str+str1)  //"45"+100
console.log(typeof(str+str1))  //45100

//string
console.log("hi"+true)  //hitrue
console.log("hi"+undefined)  //hiundefined
console.log("hi"+null)  //hinull
console.log("hi"+[1,2])  //hi1,2
console.log("hi"+{})  //hi[object object]
//string+string=string === string+ anything =string === anything+string=string

//number
console.log(10+true)  //true=1  //false=0  //11
console.log(10+undefined)  //NaN
console.log(10+null)  //10
console.log(10+[1])  //101
console.log(10+{})  //10[object object]
console.log(10+'')  //10
//boolean
console.log(10+true)  //11
console.log(true+undefined)  //NaN
console.log(true+null)  //1+0=1
console.log(10=='10')  //true
console.log(10-'abc')  //NaN
console.log(10-'0')  //10-0=10

//explicit conversation
console.log(10+Number("10"))  //20
console.log(Number(""))  //0
console.log(Number("abc"));  //NaN
console.log(Number(false))  //0
console.log(Number(undefined))  //NaN
console.log(Number([1,2]))  //NaN
console.log(Number({}))  //NaN

//Boolean
console.log(Boolean(""))  //false
console.log(Boolean("123"))  //true
console.log(Boolean(10))  //true
console.log(Boolean(undefined))  //false
console.log(Boolean(null))  //false
console.log(Boolean([1]))  //true
console.log(Boolean({}))  //true
console.log(Boolean(Infinity))  //true
console.log(Boolean(-Infinity))  //true
console.log(Boolean(NaN))  //false

console.log("5"+10)











