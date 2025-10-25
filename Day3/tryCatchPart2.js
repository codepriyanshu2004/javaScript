// console.log("hello");
// console.log("hiii");
// console.log(a);   // error thn crase hogya website thn oske baad ka code nhi chalega 
// // isliye try catch use hota hai crase ya error ka baad wala v excute ho so we use try catch
// console.log("namaste");
// console.log("world");

console.log("hello");
console.log("hiii");

try{
    console.log(a);
    
}catch(err){
    console.log("error happen ..a is not defined");
    
}
console.log("namaste");    // error occur hone ke baad v nasmate and world print hogya
                           // means by useing try catch error not discrupt the flow of the program
console.log("world");
