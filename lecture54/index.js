// //code1 
// const t1=performance.now();

// for(let i=1; i<=100; i++){
//     let para=document.createElement('p');
//     para.textContent="this is para"+i;
//     document.body.appendChild(para);
// }
// const t2=performance.now();
// console.log("total time by code1:"+(t2-t1));

// //code2

// let mydiv=document.createElement('div');

// const t3=performance.now();
// for(let i=1; i<=100;i++){
//     let para=document.createElement('p');
//     para.textContent="this is para"+1;
//     mydiv.appendChild(para);
// }
// document.body.appendChild(mydiv);
// const t4=performance.now();
// console.log("total time by code2:"+(t4-t3));


//best code

let fragment=document.createDocumentFragment();
for(let i=1; i<=100;i++){
    let para=document.createElement('p');
    para.textContent="this is para"+1;
    //no reflow and no repaint for the below line
    fragment.appendChild(para);
}
///takes one reflow and repaint
document.body.appendChild(fragment);