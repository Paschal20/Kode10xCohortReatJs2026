class food {
    constructor(name, price) {
        this.name = name;
        this.price = price;
        food.foodNum++;
    }
   static foodNum = 0;
    
    buy(){
        console.log(`You bought ${this.name}`);
    }
}

const riceAndBeans = new food("Rice and Beans", 100);

class jollof extends food {
    constructor(name, price, maggi) {
        super(name, price);
        this.maggi = maggi;
    }

    set maggi(maggi){
        if (maggi === "knor" || maggi === ""){
            this._maggi = maggi;
        }else{
            console.log("Invalid maggi");
        }
    }

    get maggi(){
        return this._maggi;
    }
}

const nigerianJollof = new jollof("Jollof", 100, "");





console.log(nigerianJollof);