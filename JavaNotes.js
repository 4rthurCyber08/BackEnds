
/* console.log("Hello World"); */
var number = 5; // in-line comment
/*
Multi-Line 
comment
*/

number = 9; 

/* Data Types:
undefined, null boolean, string, symbol, number, and object
*/

/* Variables */
var firstName = "John";  /* Used throughout the entire program */
var middleName = "J.";
let lastName = "Joe";    /* Used only within the defined scope */
const birthdate = 1997;  /* Cannot be changed */

/* console.log(middleName) */



var a = 5;
var b = 10;
var c = "I am a";

a = a + 1;
b = a + b;
c = c + " String!";


console.log(c)

/* Variables are CaseSensitive */


/* ARITHMETIC OPERATIONS */
var a = 10;
var b = 2;
var c = 1;

a = a + b;
a = a - b;
a = a * c;
a = a / c;
a = a % 3;  /* to determine of a value is odd/even */
c++;
c--;

a += 12;
b += 9;
c += 7;
a -= 12;
b -= 9;
c -= 7;

// console.log(c)

/* Strings */
var mySTR = "This is a \"String\""

// console.log(mySTR)

/* Escape Chars

\' Single Quote
\" Double Quote
\\ Backlash
\n Newline
\r Carriage Return
\t Tab
\b Backspace
\f Form Feed

*/

var STR2 = `"Raw S't"r\"ing"`


var lastltr = STR2[STR2.length - 2]
console.log(lastltr)


/// Word Blanks
function wordBlanks(myNoun, myAdjective, myVerb, myAdverb) {
    var result = "";

    result += "The " + myAdjective + " " + myNoun + " " + myVerb + " to the store " + myAdverb;

    return result;
}

/// console.log(wordBlanks("dog","big","ran","quickly"))


/// ARRAY
// PUSH = append
// POP  = remove last
// SHIFT = Remove the first
// UNSHIFT = Add on the first

var array1 = [[1,2], [3,4]]

var result = array1[0][0] + array1[1][0]
/// console.log(result)

var pusharray = array1.push(result)
/// console.log(array1)


// FUNCTIONS
function reuse() {
  console.log("Hello, World");
}

reuse();


function add(a,b){
    console.log(a+b);
}

add(5,1);

var myGlobal = 1;

// VARIABLE SCOPES
/// typeof = type() of data = string,array,object,etc
function test1(){
    myGlobal = "STILL GLOBAL";
    var privatevar = "VALUE 1";
    if (typeof myGlobal != "undefined"){
        output += "myGlobal: " + myGlobal;
    }
}

function test2(){
    privatevar = "VALUE 2"
    return privatevar
}

// console.log(privatevar)



// IF
function is_true(is_true){
    if (is_true) {
        return "Yes, it\'s true.";
    }
    else {
        return "No, it\'s false.";
    }
}

console.log(is_true(true));


function testEqual(val) {
    if (val == 12) {
        return "Equal";
    } 
    else {
        return "Not Equal";
    }
}

console.log(testEqual(10));

/*
3 === 3  True
3 === '3' False - No Conversion of data types
3 != 99  NOT EQUAL
*/


/* Comparisons and Logical Operator */
/*
val > 100 && val >= 25
val =< 100 || val < 99
*/




// SWITCH STATEMENTS
function caseSwitch(val){
    var answer = "";
    switch(val) {
        case 1:
            answer = "alpha";
            break;
        case 2:
            answer = "beta";
            break;
        case 3:
            answer = "charlie";
        case 4:
            answer = "delta";
    }
    return answer;
}

console.log(caseSwitch(2));


// MultiInput-1Output
function seq(val){
    var answer = "";
    switch(val){
        case 1:
        case 2:
        case 3:
            answer = "Low";
            break;
        case 4:
        case 5:
        case 6:
            answer = "Mid";
            break;
    }
}

// BOOLEAN Login
function isless(a,b) {
    return a < b;
}


// CardCounting
var count = 0;

function cc(card) {
    switch(card){
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
            count++;
            break;
        case 10:
        case 'J':
        case 'Q':
        case 'K':
        case 'A':
            count--;
            break;
    }

    var holdbet = 'Hold';
    if (count > 0) {
        holdbet = 'Bet'
    }



    return count + " " + holdbet;

}
console.log(cc(2));
console.log(cc(3));
console.log(cc(7));
console.log(cc('K'));
console.log(cc('A'));
console.log(cc(4));


// OBJECTS
var testObj = {
    'hat': 'ballcap',
    'shirt': 'jersey',
    'shoes': 'cleats'
};

console.log(testObj['hat'])
console.log(testObj.shirt)

delete testObj.shoes
console.log(testObj)

var Obj2 = {
    gift: 'pony',
    pet: 'kitten',
    bed: 'sleigh'
}

function checkObj(chechProp){
    if (Obj2.hasOwnProperty(chechProp)){
        return Obj2[chechProp]
    } else {
        return "Not Found"
    }
}

console.log(checkObj("not"))


// Loops
var myArray = [];

var i = 0;
while(i < 5) {
  myArray.push(i);
  i++;
}

console.log(myArray);


var forArray = [];
     //init    condition   iterate
for (var i = 0; i < 5; i++) {
    forArray.push(i);
}

console.log(forArray)


var doArray = [];
var i = 10;

do {
    doArray.push(i);
    i++;
}
while (i < 5)

console.log(i, doArray);


// Random Fractions
function randomFrac(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomFrac(5, 12));



//into INT
function convertToInteger(str){
    return parseInt(str)
}

function binConvertToInteger(str){
    return parseInt(str, 2)
}


console.log(binConvertToInteger("101"))



// TERNARY OPERATOR
// condition ? statement-if-true : statement-if-false;
function checkEqual(a,b){
    return a === b ? true : false;
}

console.log(checkEqual(2,3))


// VARIABLES
var varkey  // Declare Multiple times
let letkey  // Declare Once in memory
            // Limited to the Block Statement

const constKey = 1 // Read Only - Cannot be reassigned

const s = [1,2,3]
function editInConst() {
    s[0] = 2;
    s[1] = 3;
    s[2] = 4;
}

editInConst()

console.log(s);

// PREVENT DATA MUTATIONS
Object.freeze(s)
s[0] = 1;

console.log(s);

//Arrow function
const magic = () => { return "Hello" }
console.log(magic());

