//this is a comment
/**
 * *This is also a comment (multi-line comment) 
  */

// re-assingment redeclaration,
// scope, must be initialized

//let,const and var (declaring variables in JS)

var student ="Frankline";
student = "Kitsao";//reassinged (yes)

//printing out the value od student on the console
console.log('var:',student);

let course = 'HTML';
course = "JavaScript";//re-assigned(yes)
console.log('let',course);

const universitty = "Strathmore University";
university = "USIU"; //re-assigned(No)
console.log('const:', university);

//Re-declaration
var student ="Muthoni";
console.log('var: ', student);

//let course = "rust programming";
console.log('let: ', course);

//const university = "UON";
console.log('const: ', university);

//block - in between curly braces
if(true) {
    var age = 20;
    let grade = "A";
    const subject = "Chemistry";

    console.log('----Inside block-----')
    console.log('var ', age);
    console.log('let ',grade)
    console.log('const ',subject)
}
 console.log('----Outside the block-----')
    console.log('var ', age);
   // console.log('let ',grade);
   // console.log('const ',subject);
