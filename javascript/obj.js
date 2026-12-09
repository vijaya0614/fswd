let obj ={
    name:"harsh",
    time:"123",};
    let obj2={...obj};
    console.log(obj2)
    let bc=1;
    obj[bc]=123;
    obj.name="Rishi";
    obj.age=14;
    console.log(obj);
    console.log(obj2);
    console.log(JSON.stringify(obj));
    console.log(obj?.name);
    let {name:firstname}=obj;
    console.log(Object.entries(obj));
    
