//--------------------------------------TYPE 1---------------------------------------

function bigger(a, b) {
    if (a > b) {
        return a;
    } else if (b > a) {
        return b;
    } else {
        return "they are equal";
    }
}
console.log("number " + bigger(3, 12) + " is bigger");


//--------------------------------------TYPE 2-----------------------------------------

function bigger(a, b) {
    return (a > b) ? a : (b > a) ? b : "they are equal";

}
console.log("number " + bigger(-13, -100) + " is bigger");

//-------------------------------------TYPE 3---------------------------------------------

function bigger(a, b) {
  return Math.max(a, b);
}
console.log("number " + bigger(75, 28) + " is bigger");

//Math.max() is a built-in JavaScript method
//that returns the largest number from the values you give it.
//You can also pass more than two numbers
//Math.max() does not tell you they are equal; it just returns the maximum value.❌

