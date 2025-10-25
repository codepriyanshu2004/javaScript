
//Spread...  the spread operator to expand an array into individual elements.
   // and merge multiple objects into one new object or array
//Spread Operator
// The spread operator, 
// represented by three dots (...), works by taking all the items in an array and spreading them out, essentially unpacking the array so that each item becomes an individual element. 
// It's like taking a bunch of items from a box and laying them out separately on a table. This makes it easier to work with the individual items rather than dealing with the entire array as a single entity.



let arr = [1,2,3,4,5];

let newArr = [...arr]
console.log(newArr);

let odd= [1,3,5,7];
let even = [2,4,6,8];

let nums = [...odd,...even];
console.log(nums);


let Info = {
    name:"priyanshu",
    age:21
}

let copyobj = {...Info,id:45,country:"India"};
console.log(copyobj);

//rest

// The rest parameter syntax allows a function to accept an indefinite number of arguments as an array

function print(...args){
    console.log(args);

    
}

console.log(print(1,2,3,4,5));

//The rest operator is represented by three dots (...).
// / When used in a function's parameter list, it catches any extra arguments passed to the function and packs them neatly into an array. 
// This allows functions to handle varying numbers of arguments without explicitly defining them. So, you can think of it as a way to gather up the remaining arguments into an array for easy handling inside the function.