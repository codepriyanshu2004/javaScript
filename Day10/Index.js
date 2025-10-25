let url = "http://universities.hipolabs.com/search?name=";

// let country = "India";

let btn = document.querySelector("button");

 btn.addEventListener("click",function(){
   
     let country = document.querySelector("input").value;
    // console.log(country);
    get(country)
   
 })




async function get(country) {
    
    try {
        let res = await axios.get(url+country);
        console.log(res);
        console.log(res.data);
        
        
    } catch (error) {
        console.log("Error :",error);
        
    }
}