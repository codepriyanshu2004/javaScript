
// Synchronous execute the code line by line;

// console.log("first");
// console.log("second");
// console.log("third");


//Asynchronous execute the code not line by line 

console.log("start");

setTimeout(()=>{
    console.log("Aysnc Task");
    
},3000);

console.log("End");




