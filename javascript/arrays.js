let arr=[1,2,3,4,5,6];
console.log(arr);
arr.splice(2,1);
console.log(arr.slice(2,3));
arr.sort(function(a,b){
    return b-a;
});
console.log(arr);
arr.map(function(a,b){
    console.log(a*2);
})
console.log(arr);
let arr2=[...arr];
console.log(arr2);