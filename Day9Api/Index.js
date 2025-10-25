
let url = "https://catfact.ninja/fact";

// let btn = document.querySelector("button");

// btn.addEventListener("click", async()=>{
//    let fact = await get();
//     // console.log(fact);
//     let p = document.querySelector("p");
//     p.innerText = fact;
    
// })






// async function get() {
    
//     let res = await axios.get(url);
//     console.log(res);
//     console.log(res.data);
//     console.log(res.data.fact);

//     return res.data.fact;
    
    
    
    
// }
// get();




let url2 = "http://dog.ceo/api/breeds/image/random";




// let btn = document.querySelector("button");

// btn.addEventListener("click", async ()=>{
//      let link =   await getImage();
//     //  console.log(link);
     
//      let img = document.querySelector("#result");
//      img.setAttribute("src",link)
// })








async function getImage(params) {

    let res = await axios(url2);
//      console.log(res);
//    console.log(res.data.message);

    return res.data.message;
    
    
}

getImage()



// sending Headers with Api Request

// const url3 = "https://icanhazdadjoke.com/"

// async function getjoke(params) {

//     try {
        
//      const config = {headers:{Accept:"application/json"}}   // this will convert html data to json  data
//      let res =    await axios(url3,config);
//     // console.log(res);  
//     console.log(res.data);   // Both given html data we have to convert in json so we use header
//     } catch (error) {
        
//     }
   
       
    
// }

// getjoke()

