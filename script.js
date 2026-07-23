function checkgrade(){
    let grade=Number(document.getElementById("grade").value);
    let result=document.getElementById("result");
    if(grade<0||grade>100){
        result.innerHTML="Invalid Grade";
    }
    else if(grade>=90&&grade<=100){
        result.innerHTML="Excellent";
    }
     else if(grade>=75&&grade<=89){
        result.innerHTML="Very Good";
    }
     else if(grade>=50&&grade<=74){
        result.innerHTML="Pass";
    }
    else{
        result.innerHTML="Fail";
    }
}