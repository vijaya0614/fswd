let idk=document.querySelector("#idk");
let frm=document.querySelector("#frm");
let output = document.querySelector("#output");
sbt.addEventListener("click", function(event){
    event.preventDefault();
    let name=idk.value;
    output.textContent="hello"+name;
});
idk.addEventListener("change",function(event){
    event.preventDefault();
    let name=idk.value;
    output.textContent="hello"+name;
});