

let firstPromise= new Promise((resolve,reject) => {
    console.log("hello");
    // resolve(1001);
    reject(new Error('internal service error'));
});


function sayMyName(){
    console.log("my name is anurag");

}
setTimeout(sayMyName,10000);
//will print after 10sec

let promise1=new Promise((resolve,reject)=>{
    let success=true;
    if(success){
        resolve("promise fullfiled");
    }
    else(
        reject("promise rejected");
    )
});
promise1.then((message)=>{
    console.log("first message"+message);
    return "promise fulfilled second message"
}).then((message)=>{
    console.log("second message"+message);
    return "promise fulfilled third message"
}).then((message)=>{
    console.log("third message"+message);
})