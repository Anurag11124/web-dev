//compile time error

// console.log("hello";
//syntax error

//run time error
// console.log(x);
//this will print error as the no x is defined

//lets create a custom error

try{
    //reference error
    console.log(x);
}
catch(err){
    throw new Error("bhai pehle declare karo ");
    
}