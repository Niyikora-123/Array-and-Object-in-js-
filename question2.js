let students =[
    {name: "baby", grade: 90 },
     {name: "Anni", grade: 85 },
      {name: "Ruti", grade: 70 },
       {name: "Zaina", grade: 72}
]
 for(let student of students){
    console.log(student.name + " scored " + student.grade);
 }// for...of

 let winner= students.filter(student => student.grade >= 75);
 console.log(winner);//filter()
let names = students.map(student => student.name)
 console.log(names); //map()