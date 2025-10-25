

// destructing in You can extract values from an array and assign them to variables in a single step

let name = ["sid","priyanshu","rahul","ram","sudip"];
// let winner = name[0];
// let secondwinner = name[1];
// let thirdwinner = name[2];
// console.log(winner);
// console.log(secondwinner);
// console.log(thirdwinner);

let [winner,secondwinner,thirdwinner] = name;
// index wise extract ho rha hai

// console.log(winner);
// console.log(secondwinner);
// console.log(thirdwinner);


const info = {
    name:"priyanshu",
    age:21,
    city:"india",
    subject:["hindi","english","computer science"],
    username:"sid",
    password:"1234"
};

// let username = info.username;
// let password = info.password;
// console.log(username);
// console.log(password);

let  {username,password} = info;   // username or object username naam match hona chahiye tab he extract kar payenge nhi toh undifend hoga

console.log(username);
console.log(password);

