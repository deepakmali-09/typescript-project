function makeChai(name: string, quantity: number) {
    console.log(`Making ${name} of ${quantity} cups`);
}

function chaiPrice(): number {
    return 25
}

function makeOrder(order: string) {
    if(!order) return null
    return order
}

function logChai(): void {
    console.log("Chai is ready");
}

function orderChai(order: string = "Masala") {
    console.log(order);
}

function createChai(order: {
    name: string,
    quatity: number,
    isHot: boolean
}) {

}



