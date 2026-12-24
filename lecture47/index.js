// class human{
//     //property
//     age=13;
//     #weight=80;
//     height=180;

//         constructor(newage,newheight){
//             this.age=newage;
//             this.height=newheight;
//         }
//     //behavior
//     walking(){
        
//         console.log("i am walking", this.#weight)
    
//     }
//     running(){
        
//         console.log("i am running")
    
//     }
// }

// let obj=new human(50,190);
// console.log(obj.height);
// obj.walking();

//default parameter
function sayName(name="user"){
    console.log("my name is",name);
}
sayName();