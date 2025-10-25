
// for(let i =0;i<=5;i++){
//     console.log(i);
    
// }

//odd number

// for(let i =0;i<=5;i++){
//     if(i%2!=0){
//     console.log(i);
    
// }

// }

// even number
// for(let i =0;i<=5;i++){
//     if(i%2==0){
//     console.log(i);
    
// }

// }

//multipliaction

// for(let i =1;i<=10;i++){
   
//     console.log(`2* ${i} = ${2*i}` )
    
// }

//nested loop

// for(let i =0;i<=4;i++){
//     console.log(`outer loop ${i}`);
//     for(let j =1;j<=3;j++){
//         console.log(`inner loop ${j}`);
        
//     }
    
// }


//brerak

//   let i =0;
//   while(i<10){
//     if (i==5) {
//         break;
//     }
//     console.log(i);
//     i++;
    
//   }

//game guess the movie name

// let s = "marvel"
// let guess = prompt("Enter the movie name");
// while (guess!=s && guess!="quite") {
//   guess=  prompt("wrong movie name try again")
    
// }
// if (guess==s) {
//     console.log("u win the game");
    
    
// }else{
//     console.log("Quite the game");
    
// }


// let arr = [2,3,5,6,"sid"];
// for(let i =0;i<arr.length;i++){
//   console.log(arr[i]);
  
// }

//2D Array
// let arr = [["sid","priyanshu",2],["hero","developer"]];
// for(let i =0;i<arr.length;i++){
//     for(let j =0;j<arr[i].length;j++){
//         console.log(arr[i][j]);
        
//     }
// }

// let arr = [2,3,5,6,"sid"];
// for( i of arr){
//     console.log(i);
    
// }


//TODO APP project

let todo = [];
let req = prompt("Enter ur request");

while (true) {
    if (req === "quit") {
        console.log("Quitting...");
        break;
    } else if (req === "list") {
        console.log("---------------");
        if (todo.length === 0) {
            console.log("No tasks yet!");
        } else {
            for (let i = 0; i < todo.length; i++) {
                console.log(`${i + 1}. ${todo[i]}`);
            }
        }
        console.log("---------------");
    } else if (req === "add") {
        let task = prompt("Enter the task");
        todo.push(task);
        console.log(`"${task}" added successfully!`);
    } else if (req === "delete") {
        let index = parseInt(prompt("Enter task number to delete")) - 1;
        if (index >= 0 && index < todo.length) {
            let removed = todo.splice(index, 1);
            console.log(`Removed: "${removed[0]}"`);
        } else {
            console.log("Invalid task number.");
        }
    } else {
        console.log("Invalid command. Try add / list / delete / quit");
    }
    
    req = prompt("Enter your request (add / list / delete / quit)");
}