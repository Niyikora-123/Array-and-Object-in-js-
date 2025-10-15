let person = {name:"Mignone", age:26, country: "Rwanda"}
person.hobby= "Dancing"//adding
person.age = 20;//update
delete person.country; // delete

console.log(person.hobby);
console.log(person.age);
console.log(person);
for(let key in person){
    console.log(key + ":" + person[key]);
} // for...in