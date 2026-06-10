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



/** functions */
//no types (loosely typed)
//single responsibility
//Normal functions
/*
 *Calculate the area of a rectangle
 *@param number width
 *@param number height
 *@return number*/
 function calculateArea(width,height){
    let area = 0;
    //someone has provided a width and height
    if(width == null && height == null){
        console.error('You must provide a width and height!');
        return;
    }else if (width == null) {
        console.error('You must provide a width!');
        return;
    }else if(height == null) {
        console.error('You must provide a height!');
        return;
    }else{
        area = width * height;
        return area;
    }
    

    //printing out and returning are not the same
    //console.log('Function calculateArea');
 }
// 2. function expression
const calculateAreaOfCircle = function(radius){
    return Math.PI * radius * radius;
}
console.log('The circle with radius 7.6 has an area of',
    calculateAreaOfCircle(7.6)
);

//3. Arrow functions
const calculateAreaOfTriangle = (base, height) => {
    return 0.5 * base * height;

}
console.log('The Triangle has an area of',
    calculateAreaOfTriangle(7,15)
);
 //call it
 let area1 = calculateArea();
 console.log("The area is",area1)

  let area2 = calculateArea(8);
 console.log("The area is",area2);

  let area3 = calculateArea(8,3);
 console.log("The area is",area3);