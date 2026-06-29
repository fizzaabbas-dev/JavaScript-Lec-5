// Arrays
const fruits = ["apple","banana","orange"];
console.log(fruits[1]);
fruits.push("grape");
fruits.unshift("kiwi")

console.log(fruits);

fruits.pop();
fruits.shift();

console.log(fruits.length);
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("kiwi"));
console.log(fruits.includes("kiwi"));
console.log(fruits.includes("apple"));
// Filter
const ages=[10,20,30,40];
const eligibleAges = ages.filter((age)=>{
    if (age >= 18){
        return age;
    }
});
console.log(eligibleAges)
console.log(ages)
// Map
fruits.map((fr)=>{
console.log(fr);
})

const ages=[10,20,30,40];
const updateAges = ages.map((age)=>{
    return age+2;
});
console.log(updateAges)

// Arrow functions-Name less

const sayHello=()=>{
    console.log("Hello Fizza!");
}
sayHello();
// Data Structure - Objects

const student ={
    name:"Fizza",
    course :"Web B18",
    enrolledAt: "June 2026",
    hasFreezed: false,
    noOfCourses:1,
accessories:["Mobile","Laptop"],
};

console.log(student.name);
console.log(student.enrolledAt);
console.log(student.accessories[1]);

// Array of Objects
const students = [
    {id:1,name:"Fizza",course:"Bootcamp B18"},
    {id:2,name:"Farwa",course:"Bootcamp B17"}
];
console.log(student[1])

