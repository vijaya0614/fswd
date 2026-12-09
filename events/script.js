let crazy=document.querySelector("#crazy");
crazy.addEventListener("dblclick",function(){
    crazy.style.color="red";
});
let ht=document.querySelector(".ht");
ht.addEventListener("mousemove",function(){
    ht.style.backgroundColor="yellow";
})
let wtf=document.getElementById("wtf");
wtf.addEventListener("input",function(data){
    let h1=document.createElement("h1");
    h1.textContent="You Have entered your name"+data.data;
    document.body.append(h1);
})
wtf.addEventListener("keydown",function(event){
     let h1=document.createElement("h2");
    h1.textContent="You clicked"+event.key;
    document.body.append(h1);
    
});