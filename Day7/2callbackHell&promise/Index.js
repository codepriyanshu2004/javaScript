let h1 = document.querySelector("h2");

// setTimeout(()=>{
//     h1.style.color="red";

// },1000);

// setTimeout(()=>{
//     h1.style.color="orange";

// },2000);

// setTimeout(()=>{
//     h1.style.color="green";

// },3000);


// callback hell means hard to read and difficult to debug;

// function changecolor(color,delay,nextcolourchange){
//    setTimeout(()=>{
//     h1.style.color=color;
//     nextcolourchange();

// },delay);

// }


// changecolor("red",1000,()=>{

//    changecolor("orange",1000,()=>{
//                                                       //callback hell diffculit to understand and read
//        changecolor("green",1000,()=>{
//            changecolor("yellow",1000,()=>{
//             changecolor("blue",1000)
//            })
//        });

      
//    });
// });




//Promise

function saveDb(data){
    return new Promise((resolve,reject)=>{
       let internetSpeed = Math.floor(Math.random()*10)+1;
        if (internetSpeed>4) {
            resolve("Sucess data was save");
            
        }else{
            reject("failure weak connection")
        }
    });
}

// saveDb("apnacollege");

// then & catch

// let request = saveDb("apna college");
// request
// .then(()=>{
//     console.log("promise resolved");
    
// })
// .catch(()=>{
//     console.log("promise rejected");
    
// })


// promise chaining

// saveDb("apna college")
// .then(()=>{
//     console.log("data 1 saved");
//     saveDb("hello world").then(()=>{
//         console.log("data 2 saved");
        
//     });
    
// }).catch(()=>{
//     console.log("promise was rejected");
    
// })

//Second way

// saveDb("apna college")  // first data ko save kiya
// .then(()=>{               // kaam hua toh then ko run kro
//     console.log("data 1 is saved");
//     return saveDb("hello world");  // dusare data ko save kiya

// }).then(()=>{
//     console.log("data 2 saved");   // save hogya toh then ka kaam kardo
    
// }).catch(()=>{    // reject hua toh catch
//     console.log("promise was rejected");
    
// })



// promise are rejected and resolved with some (valid result or error)

// saveDb("apnacollege")
// .then((result)=>{
//   console.log("result :",result);
//   console.log("promise 1 was resolved");
//    return saveDb("hello world");
  
  
// }).then((result)=>{
//      console.log("result :",result);
//       console.log("promise 2 was resolved");
// }).catch((error)=>{
//     console.log("error :",error);
//     console.log("some promise rejected");
    
    
// })



// function changecolor(color,delay,nextcolourchange){
//    setTimeout(()=>{
//     h1.style.color=color;
//     nextcolourchange();

// },delay);

// }


// changecolor("red",1000,()=>{

//    changecolor("orange",1000,()=>{
//                                                  // old code callback hell hai isko promise se thik karenge        //callback diffculit to understand and read
//        changecolor("green",1000,()=>{
//            changecolor("yellow",1000,()=>{
//             changecolor("blue",1000)
//            })
//        });

      
//    });
// });





// prevent callback hell using promise



// function changecolor(color,delay){
//     return new Promise((resolve,reject)=>{
  
//    setTimeout(()=>{
//     h1.style.color=color;
//     resolve("colour changed")

// },delay);

// });

// }

// console.log(changecolor());


// changecolor("red",1000,()=>{

//    changecolor("orange",1000,()=>{
//                                                       //callback diffculit to understand and read
//        changecolor("green",1000,()=>{
//            changecolor("yellow",1000,()=>{
//             changecolor("blue",1000)
//            })    
                       //This all are callback hell
//        });

      
//    });
// });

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




function changecolor(color,delay){
  return  new Promise((resolve, reject) => {
        
            setTimeout(()=>{
                h1.style.color = color;
                resolve("sucessfull");
            },delay)
         
    });
}


changecolor("red",1000)
.then(()=>{
    console.log("red color was completed");
     return changecolor("orange",1000);
    
})
.then(()=>{
    console.log("orange color was completed");
   
}).catch(() => {
    console.log("error");
    
});
