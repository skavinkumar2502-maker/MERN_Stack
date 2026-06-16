function handleSubmit(event){
    event.preventDefault();
    console.log(called);
    const name= document.getElementById("username").value;
    const email=document.getElementById("email.Id").value;
    const error=document.getElementById("error");
    if (name === "" || email === ""){
        error.innerHTML="all box need to filled!"
        return;
    }else{
        error.innerHTML= "";
        alert("form has been completed");
        return;
    }
    console.log(name,email);
}