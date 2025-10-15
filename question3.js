let products=[
    {name:"glasses" , price:1000, quantity:"1"},
    {name:"Bags" , price:14000, quantity:"2"},
    {name:"watch" , price:100000, quantity:"5"}

]
let total = products.map (product =>product.price * product.quantity )
console.log(total);//map()

let totalValue = products.reduce((sum,product) => {
    return sum + product.price * product.quantity;
}, 0);
console.log(totalValue);//reduce()