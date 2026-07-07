let x = Number(prompt("enter a random number"))

if (x % 2 == 0) {
    console.log("even number")
} else {
    console.log("odd number")
}

let num1 = Number(prompt("enter num1"))
let num2 = Number(prompt("enter num2"))
let num3 = Number(prompt("enter num3"))

if ((num1 > num2) && (num1 > num3)) {
    console.log("num1 is the largest")
} else if ((num2 > num1) && (num2 > num3)) {
    console.log("num2 is the largest")
} else {
    console.log("num3 is the largest")
}

let even = x % 2 == 0 ? "even number" : "odd number"
console.log(even)

//using a ternary operator write a program to check whether a citizen
//is eligble to vote (18)

let age = Number(prompt("enter number"))
let check_voter = age  >= 18 ? "eligible" : "not eligible"
console.log(age)