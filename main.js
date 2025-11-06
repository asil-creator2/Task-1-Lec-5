const products = [
    {name: "Laptop", category: "Electronics", price: 25000, instock: true, rating: 4.7 },
    { name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2 },
    { name: "Smart Watch", category: "Electronics", price: 900, instock: true, rating: 4.5 },
    { name: "Headphones", category: "Electronics", price: 800, instock: true, rating: 3.9 } , 
    { name: "T-shirt", category: "clothing", price: 350, instock: true, rating: 4.1 }, 
    { name: "Sneakers" ,category: "Clothing", price: 900, instock: false, rating: 4.6 },
    { name: "Jacket", category: "Clothing", price: 1200, instock: true, rating: 4.8 },
    { name: "Backpack", category: "Accessories", price: 500, instock: true, rating: 4.3 },
    { name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 } ,
];


// الفلتر الي بيعرف اذا كان في متوفر
let is_in_stock = products.filter(product => product.instock)

// الفلتر الي بيعرف المنتجات الي سعرها اقل من 1000
let price = products.filter(product => product.price < 1000)

// الفلتر الي بيعرف اذ كان تقييم كل منتج اكبر من او يساوي 4.5
let rating = products.filter(product => product.rating >= 4.5)

// الفلتر الي بيفلتر المنتجات لو الصنف من الالكتروتيات و كمان سعره اقل من 5000 وكمان متوفر
let join = products.filter(product => product.category === 'Electronics' && product.price < 5000 && product.instock)


// الفنكشن الي بتعرص
function display(title , arr){
    console.log(title);
    arr.forEach((product) => {
        console.log(` ✅${product.name} - ${product.price} EGB - ⭐${product.rating}`)
    })
    
}

display("المنتجات المتوفرة 🟢", is_in_stock)
display("المنتجات الأرخص من 1000 💰", price)
display("المنتجات ذات التقييم العالي ⭐" , rating)
display("الكترونيات متوفره سعرها اقل من 5000 ⚡", join)