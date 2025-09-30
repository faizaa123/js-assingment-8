
function checkChar(input) {
    let charCode = input.charCodeAt(0);

    if (!isNaN(input)) {
        console.log("Input is a Number");
    } else if (charCode >= 65 && charCode <= 90) {
        console.log("Input is an Uppercase Letter");
    } else if (charCode >= 97 && charCode <= 122) {
        console.log("Input is a Lowercase Letter");
    } else {
        console.log("Input is neither a number nor a letter");
    }
}

// 2. Accept two integers & display the larger (or if equal)
function compareIntegers(a, b) {
    if (a > b) {
        console.log(a + " is larger");
    } else if (b > a) {
        console.log(b + " is larger");
    } else {
        console.log("Both integers are equal");
    }
}

// 3. Check number is positive, negative or zero
function checkNumber(num) {
    if (num > 0) {
        console.log("Number is Positive");
    } else if (num < 0) {
        console.log("Number is Negative");
    } else {
        console.log("Number is Zero");
    }
}

// 4. Check if a character is a vowel
function isVowel(char) {
    char = char.toLowerCase();
    if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        console.log(true);
    } else {
        console.log(false);
    }
}

// 5. Password validation
function validatePassword(correctPassword, enteredPassword) {
    if (!enteredPassword) {
        console.log("Please enter your password");
    } else if (enteredPassword === correctPassword) {
        console.log("Correct! The password you entered matches the original password");
    } else {
        console.log("Incorrect password");
    }
}

// 6. Fixing the if/else error
function greetingMessage() {
    var greeting;
    var hour = 13;

    if (hour < 18) {
        greeting = "Good day";
    } else {
        greeting = "Good evening";
    }

    console.log(greeting);
}

// 7. Time to greeting in 24-hour format
function timeGreeting(time) {
    if (time >= 0 && time < 1200) {
        console.log("Good Morning");
    } else if (time >= 1200 && time < 1700) {
        console.log("Good Afternoon");
    } else if (time >= 1700 && time < 2100) {
        console.log("Good Evening");
    } else if (time >= 2100 && time <= 2359) {
        console.log("Good Night");
    } else {
        console.log("Invalid time format");
    }
}



console.log("1. Character Check:");
checkChar("A"); 
checkChar("z"); 
checkChar("5");  

console.log("\n2. Compare Integers:");
compareIntegers(10, 20);
compareIntegers(30, 30);

console.log("\n3. Check Number:");
checkNumber(5);
checkNumber(-2);
checkNumber(0);

console.log("\n4. Vowel Check:");
isVowel("a");
isVowel("b");

console.log("\n5. Password Validation:");
validatePassword("abc123", "");          
validatePassword("abc123", "abc123");    
validatePassword("abc123", "xyz789");    

console.log("\n6. Greeting Message:"); pas
greetingMessage();

console.log("\n7. Time Greeting:");
timeGreeting(900);   
timeGreeting(1500);  
timeGreeting(1900);  
timeGreeting(2200); 
