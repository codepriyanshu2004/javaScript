
// async its same like promise its a cleanest way to write promise
// async return promise same like pending fullfill and rejected same method of promise have then catch for handling callback hell


async function greet() {
    // console.log("good morning");
    return "good morning";
    
}

console.log(greet());


greet()
// .then((result)=>{
//     console.log("priyanshu");
//     console.log("promise was resovled");
    
//     console.log("result is :",result);
//     // Abc.abc()// promise reject

    
    
// }).then(()=>{
//     console.log("singh");
    
// }).catch((error)=>{
//     console.log("some error occur promise is rejected",error);
    
// })




// await



let h1 = document.querySelector("h2");

 function changecolor(color,delay){
    return new Promise((resolve,reject)=>{
  
   setTimeout(()=>{
    h1.style.color=color;
    console.log(`color change to ${color}`);
    
    resolve("colour changed")

},delay);

});

}

// changecolor("red",1000)
// .then(()=>{
//     console.log("red color was completed");
//      return changecolor("orange",1000);
    
// })
// .then(()=>{
//     console.log("orange color was completed");
//      return changecolor("green",1000)
    
// })
// .then(()=>{
//      console.log("green color was completed");
//      return changecolor("blue",1000)
// })
// .then(()=>{
//     console.log("blue color was completed");
    
// }).catch(()=>{
//     console.log("error happn");
    
// })












//  async function demo(){
//     changecolor("red",1000);
//     changecolor("orange",1000);            // ek bar mai blue ho jayega 
//     changecolor("green",1000);
//     changecolor("blue",1000);
// }

// demo();



//  async function demo(){
//   await   changecolor("red",1000);
//   await  changecolor("orange",1000);     // ab await wait karega first promise fullfill  hoga tabhi second mai jayega same process fir third
//   await  changecolor("green",1000);       // async and await cleanst form to write promise kitana kaam line mai kaam hogya                                     
                                             // for example uper dekho then or catch ka jada line mai hai  await mai jada line nhi likhna parta
//   await  changecolor("blue",1000);
// }

// demo();



//handling rejection using try and catch 



// let h1 = document.querySelector("h2");
// function changecolor(color,delay){
//     return new Promise((resolve,reject)=>{
  
//    setTimeout(()=>{
//     let num = Math.floor(Math.random()*5)+1;
//     if (num>3) {
//         reject("promise rejected")
//     }

//     h1.style.color=color;
//     console.log(`color change to ${color}`);
    
//     resolve("colour changed")

// },delay);

// });

// }


// async function demo(params) {

//     try {

//   await   changecolor("red",1000);
//   await  changecolor("orange",1000);     
//   await  changecolor("green",1000);      
//   await  changecolor("blue",1000);
        
//     } catch (error) {
//         console.log("error catch");
//         console.log(error);
        
        
//     }                             //using try catch it doesnt distrub the normal flow of the prb

//      let a = 5;
//      console.log(a);
//      console.log("new number =",a+3);
     
     
 
// }

// demo();