let div = document.querySelector("div");
let ul = document.querySelector("ul");
let li = document.querySelectorAll("li");


div.addEventListener("click",(event)=>{
//  event.stopPropagation();
    console.log("div was clicked");
    
});

function hey(event){
    //  event.stopPropagation();
    console.log("ul was clicked");
    
}

ul.addEventListener("click",hey);


// for(let i =0;i<li.length;i++){
   
//     li[i].addEventListener("click",function(){
//         console.log("li was clicked");
        
//     })
// }

for(lis of li){
lis.addEventListener("click",function(event){
    //  event.stopPropagation();
    console.log("li was clicked");
    
})

}