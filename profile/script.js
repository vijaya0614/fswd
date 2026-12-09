form=document.querySelector("form");
input=document.querySelectorAll("input");
form.addEventListener("submit",(dets)=>{
dets.preventDefault();
let card=document.createElement("div");
card.classList.add("card");
let profile=document.createElement("div");
profile.classList.add("profile");
let img=document.createElement("img");
img.setAttribute("src",input[0].value);
let name=document.createElement("h3");
name.textContent=input[1].value;
let age=document.createElement("h4");
age.textContent=input[2].value;
profile.appendChild(img);
card.appendChild(profile);
card.appendChild(name);
card.appendChild(age);
document.body.appendChild(card);







})