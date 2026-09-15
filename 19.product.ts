class Product{
   private name:string;
   protected price:number;
    pId:number;
    inCart = false;
    isOrdered =false;
    constructor(name:string,price:number,pid:number){
        this.name = name;
        this.price = price;
        this.pId = pid;
    }
    addToCart():void{
        this.inCart = true;
    }
    buyProduct():string{
        if(this.inCart){
            return `product ${this.name} is ordered in ${this.price}`
        }else{
            return `no product in cart`
        }
    }
}

class Order extends Product{
    constructor(){
        super('laptop',10000,403)
    }
    getPrice(){
        return this.price;
    }
}

var product = new Product('samsung',2000,5486);
product.addToCart();
console.log(product.buyProduct());

console.log(Product.name) //private property can only acces on class

var order = new Order()
console.log(order.getPrice())