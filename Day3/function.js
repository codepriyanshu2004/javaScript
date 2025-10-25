
function hello(){
    console.log("Hello world");
    console.log("form priyanshu singh");
    
    
 }
//  hello();

// function print() {
//     for(let i =0;i<=5;i++){
//         console.log(i);
        
//     }
    
// }

// print();


// function details(name,age){
//     console.log(`my name is ${name} and my age is ${age}` );
    
// }

// details("priyanshu",21);


// function sum (a,b){
//     console.log(a+b);
    
// }

// sum(5,4);


// function calculation(a,b,c){
//     let avg = (a+b+c)/2;
// console.log(avg);

// }

// calculation(5,5,5)


//return

// function sum(a,b){
//     return a+b;
// }

// let a = sum(5,5);
// console.log(a);



// function Age(age){
//     if(age>=18){
//         console.log("yoy are men");
//         return;
//     }else{
//         console.log("ur are bot");
//         return;
//     }

  
    
// }

// let b = Age(14)
// console.log(b);


//lexcial scoping

// function outerFunc(){
//     let x = 10;
//     let y =6;
//     console.log(x);
  
//     function InnerFunc(){
//         console.log(y);
        
//     }
//     InnerFunc();
    
// }

// outerFunc();



// function Expression

// let sum = function(a,b){

//     return a+b;
// }

// console.log(sum(4,4));


// higher order functions  // take one or multiple function as a arguments

// function multiplegreet(func,count){
//     for(let i =0;i<=count;i++){
//         func();
//     }
// }

// let greet = function(){
//     console.log("hello Nasmate");
    
// }

// multiplegreet(greet,50)



//methods object have functions

// const calculator = {
    
//     add:function(a,b){
//         return a+b;
//     },
//     sub:function(a,b){
//         return a-b;
//     },
//     mul:function(a,b){
//         return a*b;
//     },

//     div(a,b){
//         return a/b;           //this way we also can declare
//     }
// }


// console.log(calculator.add(2,2));
// console.log(calculator.div(4,2));



// this keyword

// const student = {
//     name:"sid",
//     age:21,
//     eng:95,
//     math:97,
//     phy:98,

//     getAvg(){
//         console.log(this);   // link which html file thn use in console all properties of student object store in window this object
//                                 // thn wo object se access kar rahe hai data this.eng
//         let avg = (this.eng+this.math+this.phy)/3;
//         console.log(eng+math+phy); // undifined use this 
        
//         console.log(avg);
        
//     }
// }

// console.log(student.getAvg());



