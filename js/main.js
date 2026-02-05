function convertDollar(){
    var dollar=document.getElementById("dollar").value;
    var result=document.getElementById("result");

//result.innerHTML=dollar*55;
//return false;

if(dollar==""){
    result.innerHTML="Please enter a value";
    return false;

}else if(isNaN(dollar)){
    result.innerHTML="Please enter number not text";
    return false;
}else if(dollar<0){
    result.innerHTML="Please enter a positive value";
    return false;
}else if(dollar==0){
    result.innerHTML="enter number greater than zero";
    return false;
}else{
    result.innerHTML=dollar*55 +"Egyption Pound";
    return false;
}

}