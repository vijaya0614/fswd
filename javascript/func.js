function abcd (...val){
    for(let i=0;i<val.length;i++){
        console.log(val[i]+2);
    }
}
abcd(1,2,3,6,4,5,6,7,8,9,0,123);
let func=function(){
    console.log("Helloooo!!");
};
func();
let x=10;
function num(a){
    return a+x;
}
console.log(num(10));
x=20;
console.log(num(10));
//closure
function outer(){
    let a=100;
return    function inner(){
        return a++;
    }

}
let cnt=outer();
console.log(cnt());
console.log(cnt());
let cnt2=outer();
console.log(cnt2());
console.log(cnt2());
console.log(cnt());
