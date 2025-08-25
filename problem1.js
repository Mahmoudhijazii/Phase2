// function validateEmail(email){
//    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//    return pattern.test(email);
    
// }
// const email = "mahmoud@domain.com";
// console.log(validateEmail(email) ? "Valid email address" : "Invalid email");


// validateEmail(); using regex to check



const email= prompt("Enter an email");

function ValidateEmailAddress(email){
    let atSymbol = email.indexOf("@");// checking the index of the @ 
    if (atSymbol < 1) return false;
    if (email.indexOf("@", atSymbol + 1) !== -1) return false;// checking for another @ at the string
    var dot = email.indexOf(".");
    if(dot<= atSymbol + 2) return false;
    if (dot === email.length - 1) return false; // here to check if the dot is not at the end
    return true;

}
console.log(ValidateEmailAddress(email));

