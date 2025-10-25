let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let li = document.querySelector("li");
// btn.addEventListener("click",function(){
//       let ans=   inp.value
//       li.innerText= ans;
// })

btn.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = inp.value;

     let delbtn = document.createElement("button");
     delbtn.innerText = "Delete";
     delbtn.classList.add("delete")

     item.appendChild(delbtn);



    ul.appendChild(item)

    // console.log(inp.value);
    inp.value="";
    
});

// let dels = document.querySelectorAll(".delete");

// for(del of dels){
//     del.addEventListener("click",function(){
//         let par =this.parentElement;
//         console.log(par);
//         par.remove();
        
//     })
// }





// Event delegation

ul.addEventListener("click",function(event){
    console.log(event.target);

    if(event.target.nodeName=="BUTTON"){
        let listitem = event.target.parentElement;
        listitem.remove();
        console.log("deleted");
        
    }
    
})
