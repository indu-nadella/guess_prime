function clickBtn(){
    let random=Math.ceil(Math.random()*100);
    let para=document.getElementById("para")
    let count=0
    if(random<2){
        para.textContent="not prime"
    }
    else{
        for(let i=2;i<=Math.sqrt(random);i++){
        if(random%i==0){
            count+=1
        }
    }
    }
    if(count==0){
        para.textContent="Number: "+ random+" is Prime"
        para.style.color="green"
    }
    else{
        para.textContent="Number: "+ random+" is not prime"
        para.style.color="red"
    }
}
function clickReset(){
    para.textContent=""
}