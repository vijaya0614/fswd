let abcd = document.querySelector("a");
abcd.setAttribute("href","https:www.google.com");
let ht=document.getElementById("ht");
ht.setAttribute("class","unkown");
console.log(ht.getAttribute("class"));
ht.removeAttribute("class");


abcd.innerHTML ="<b>heehehehehehehe</b>";
let h3=document.createElement("h3");
h3.innerHTML="I am not sure";
document.body.prepend(h3);
h3.setAttribute("id","uk");

h3.style.backgroundColor="yellow";
let index=0;
let element=document.querySelectorAll("p");
for(let i of element){
    i.innerHTML=index +" "+"love of god";
    index++;
}

