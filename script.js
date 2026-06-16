let day=1;
switch (day){
    case 1:
    console.log("monday");
    break;

    case 2:
        console.log("tuesday");
            break;

            case 3:
                console.log("wednesday");
                break;

                default:
                    console.log("invalid");
}


let m=44;

let result= m >= 45 ? "pass" : "fail";
console.log(result);

for(i=10;i>0;--i){
    console.log(i);
}

const bikes=["ktm","duke","Xpulse","Rx"];

for(let models of bikes){
    console.log(models);
}


function changetext(){
    const heading= document.getElementById ("title");
    console.log(heading);
    heading.innerText="hello fuckers";
    heading.style.color= "olive";
}

let count=0;

function increasetext(){
    const st=document.getElementById("start");
    count++;
    st.innerText = "num:" + count;
}

function detext(){
    
    const st=document.getElementById("start");
    count--;
    st.innerText = "num:" + count;
}

function getdata(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=> {
            console.log("recivied");
            resolve("input data");
        },2000);
        });
    }
getdata().then((data)=>console.log(data));