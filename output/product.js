class Product {
    name;
    price;
    pId;
    inCart = false;
    isOrdered = false;
    constructor(name, price, pid) {
        this.name = name;
        this.price = price;
        this.pId = pid;
    }
    addToCart() {
        this.inCart = true;
    }
    buyProduct() {
        if (this.inCart) {
            return `product ${this.name} is ordered in ${this.price}`;
        }
        else {
            return `no product in cart`;
        }
    }
}
class Order extends Product {
    constructor() {
        super('laptop', 10000, 403);
    }
    getPrice() {
        return this.price;
    }
}
var product = new Product('samsung', 2000, 5486);
product.addToCart();
console.log(product.buyProduct());
console.log(Product.name); //private property can only acces on class
var order = new Order();
console.log(order.getPrice());
export {};
