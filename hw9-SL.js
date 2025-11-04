// Sean Lachica
// COMP 484
// HW9

// Exercise 1: Complex Arithmetic and Standard Rules
var arithmeticResult = 3 + 5 * (10 / 2) - (8 - 4);
console.log("Exercise 1 Result: " + arithmeticResult);

// Exercise 2: Case Sensitivity Test
var projectIdentifier = "COMP484";
// ProjectIdentifier = "JS_Advanced";
/*
Explanation: JavaScript identifiers are case-sensitive. 
'ProjectIdentifier' is a different variable name than 'projectIdentifier', 
so this does not reassign the original variable. 
*/
projectIdentifier = "JS_Advanced";
console.log("Exercise 2 Result: " + projectIdentifier);

// Exercise 3: String Quoting Challenge
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
console.log("Exercise 3 Result: " + courseDescription);

// Exercise 4: Escaping and Console Output
var errorMessage = 'An internal server error occurred: \"Access Denied\"';
console.log("Exercise 4 Result: " + errorMessage);

// Exercise 5: Type Coercion with Non-Plus Operators
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB;
var resultMultiplication = valueA * valueB;
console.log("Exercise 5 Subtraction Result: " + resultSubtraction);
console.log("Exercise 5 Multiplication Result: " + resultMultiplication);
console.log("Exercise 5 typeof resultSubtraction: " + (typeof resultSubtraction));
console.log("Exercise 5 typeof resultMultiplication: " + (typeof resultMultiplication));

// Exercise 6: Understanding 'null' and 'undefined' Types
var unassignedVar;
var explicitNull = null;
console.log("Exercise 6 typeof unassignedVar: " + (typeof unassignedVar));
console.log("Exercise 6 typeof explicitNull: " + (typeof explicitNull));
/*
typeof null returns "object" because the tag used for "object"
overlapped with the null value (all zero bits), causing typeof null to report "object".
*/

// Exercise 7: Boolean Assignment and Type Identification
var isBlocking = true;
console.log("Exercise 7 typeof Boolean: " + (typeof isBlocking));
isBlocking = "true";
console.log("Exercise 7 typeof String: " + (typeof isBlocking));

// Exercise 8: Invalid Variable Naming
// var 1stNumber = 1; // Invalid: identifiers cannot start with a number.
// var user name = "John"; // Invalid: spaces are not allowed in identifier names.
// var user-name = "Jane"; // Invalid: '-' is not allowed in identifiers and is parsed as subtraction.

// Exercise 9: Chained Shorthand Arithmetic
var counterValue = 50;
counterValue /= 5;
counterValue -= 3;
console.log("Exercise 9 Result: " + counterValue);

// Exercise 10: Prefix vs. Postfix Unary Operators
var x = 10;
// Postfix: returns the original value, then increments x
var y_post = x++;
console.log("Exercise 10 Postfix: y_post = " + y_post + ", x = " + x);
x = 10;
// Prefix: increments x first, then returns the incremented value
var z_pre = ++x;
console.log("Exercise 10 Prefix: z_pre = " + z_pre + ", x = " + x);

// Exercise 11: Loose Equality and Coercion
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean) {
	console.log("Exercise 11 Result: 0 and false are loosely equal.");
}
/*
Using loose equality (==) triggers type coercion because false is coerced to 0,
so 0 == false evaluates to true.
*/

// Exercise 12: Strict Inequality Test
var versionA = 10.0;
var versionB = "10.0";
if (versionA !== versionB) {
	console.log("Exercise 12 Result: versionA and versionB are not strictly equal.");
} else {
	console.log("Exercise 12 Result: versionA and versionB are strictly equal.");
}

// Exercise 13: Logical OR and AND Combination
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;
if ((isLoggedIn == true && isSubscriber == true) || (isLoggedIn == true && isTrialExpired == false)) {
	console.log("Exercise 13 Result: Access granted.");
} else {
	console.log("Exercise 13 Result: Access denied.");
}

// Exercise 14: Simulating XOR using Nested Conditionals
var conditionA = true;
var conditionB = false;
var xor;
if (conditionA == true) {
	if (conditionB == false) {
		xor = "XOR Success";
	} else {
		xor = "XOR Fail";
	}
} else {
	if (conditionB == true) {
		xor = "XOR Success";
	} else {
		xor = "XOR Fail";
	}
}
console.log("Exercise 14 Result: " + xor);

// Exercise 15: Converting IF/ELSE to Ternary Operator
var scriptLoadType = "deferred";
var loadStatus;
if (scriptLoadType === "deferred") {
	loadStatus = "Non-blocking";
} else {
	loadStatus = "Potentially Blocking";
}
var loadStatusTernary = (scriptLoadType === "deferred") ? "Non-blocking" : "Potentially Blocking";
console.log("Exercise 15 If/Else Result: " + loadStatus);
console.log("Exercise 15 Ternary Result: " + loadStatusTernary);

// Exercise 16: Commenting and Code Structure
/*
calculateRenderTime: Calculates the time taken to render a page by
combining the parsing of HTML and the execution of JavaScript.
This could account for DOM parsing, script execution, and layout/paint phases.
*/
function calculateRenderTime() {
	// Placeholder: timing calculations would be implemented here.
}

// Exercise 17: Date Object Formatting Challenge (MM/DD/YYYY)
var currentDate = new Date();
var month = currentDate.getMonth() + 1;
var day = currentDate.getDate();
var year = currentDate.getFullYear();
var monthStr = (month < 10) ? ("0" + month) : ("" + month);
var dayStr = (day < 10) ? ("0" + day) : ("" + day);
var today = "Today is " + monthStr + "/" + dayStr + "/" + year;
console.log("Exercise 17 Result: " + today);

// Exercise 18: Mixed Type Arithmetic Explanation
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2;
var diffResult = val1 - val2;
console.log("Exercise 18 sumResult: " + sumResult);
console.log("Exercise 18 diffResult: " + diffResult);
/*
The '+' operator performs string concatenation if either operand is a string. 
val2 is a string, so 20 + "5" becomes the concatenated string "205".
Other arithmetic operators (like '-') coerce string operands to numbers.
20 - "5" becomes 20 - 5, yielding the numeric result 15.
*/

// Exercise 19: Conditional based on Type Check
var dataInput = 484;
if (typeof dataInput === "number") {
	console.log("Exercise 19 Result: Input is numeric.");
} else {
	dataInput = true;
	console.log("Exercise 19 Result: New type is " + (typeof dataInput));
}

// Exercise 20: Simulating DOM Manipulation Timing Failure (Conceptual)
/*
If this script is placed in the <head> without 'defer' or 'async', 
it can run before the browser has parsed the <body>.
Because the element is still null at that time, it can cause errors such as
"Cannot set property 'innerHTML' of null". Using 'defer' (or placing the script
just before </body>) ensures the DOM exists before manipulation.
*/
if (typeof document !== "undefined" && document && document.body) {
	var heading = document.createElement("h1");
	heading.textContent = "Interactive Layer Loaded";
	document.body.appendChild(heading);
	console.log("Exercise 20 Result: <h1> injected.");
} else {
	console.log("Exercise 20 Result: DOM not available or body not ready.");
}