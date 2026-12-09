let div=document.querySelector("div");
document.addEventListener("mousemove",(dets)=>{
    div.style.top=dets.clientY+"px";
    div.style.left=dets.clientX+"px";
    

});