
// forEach

// let arr = [1,2,3,4,5];

 

// const print =    function (el){
//     console.log(el);
    
// }

// arr.forEach(print)


// arr.forEach(function(el){
//     console.log(el);
    
// })



// arr.forEach((el)=>{
// console.log(el);

// })
  
//   object printing using ForEach loop

// const arr = [{
//     name:"priyanshu",
//     marks:68
// },{
//     name:"sid",
//     marks:"98"
// },{
//     marks:"siddharth",
//     marks:"69"
// }]

// console.log(arr);
// arr.forEach((el)=>{
//     console.log(el.marks);
    
// })


// map  same like forEach but return a new Array always

// let arr = [1,2,3,4,5]
// let double = arr.map((el)=>{
//     return el*2;
// })
// console.log(double);


// const arr = [{
//     name:"priyanshu",
//     marks:68
// },{
//     name:"sid",
//     marks:"98"
// },{
//     marks:"siddharth",
//     marks:"69"
// }]

// let changeMarks = arr.map((el)=>{
//     return el.marks/10;
// })
// console.log(changeMarks);


// filter same like map loop its also return new Array but 
// returns true if every element of array given true and store the true value but for false not not in new Array

// let arr = [1,2,3,4,5,6,7,8,9,10]

// let newArray = arr.filter((el)=>{
//     return el%2==0;    //  callback jo true hoga wo he new Array mai return karega false wala nhi
// })
// console.log(newArray);

 // every

//   every method return true and false base on condition  AND opertor
//  every use && opertor every array shoud have true statement thn true ex 0, 0 ture;
// if new false condition in array output is false ex 0,1 false


// let arr = [1,2,3,4] 
//  let newArray=arr.every((el)=>{
//     return el%2==0;
// })
// console.log(newArray);

// let arr = [4,2,6,4] 
//  let newArray=arr.every((el)=>{
//     return el%2==0;
// })
// console.log(newArray);

//sum

// like every there was a sum method base on OR opertor


//reduce method Reduces the array to a single value

// let arr = [1,2,3,4,5];

// let ans = arr.reduce( (prev ,el) =>{  // prev=0 hai or element 1 fir + hogya prev ka value 1hogya
//                                        // fir prev=1 or ele=2 + hoya fir prev 3 hogya ab aise he final output hoga
//     return prev+el;
// } );

// console.log(ans);



// check in the array all element are multiple of 10 or not;

let arr = [30,10,20,2];
let ans = arr.every((el)=>{
    return el%10==0;
})

console.log(ans);
