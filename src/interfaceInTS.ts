
function makeChai(order: { type: string, sugar: number, strong: boolean }) {
    console.log(order);
}
// makeChai({type: "masala", sugar: 2, strong: true});

function orderChai(order: {type: string, sugar: number, strong: boolean}) {
    console.log(order);
}

orderChai({type: "Ginger", sugar: 1, strong: false});


//Below is enhancing code readability and reusability.

type Order = {
    type: string,
    sugar: number,
    strong: boolean
}

function makeChaiCopy(order: Order) {
    console.log(order);
}

makeChaiCopy({type: "GreenTea", sugar: 0, strong: false});

function orderChaiCopy(order: Order) {
    console.log(order);
}

orderChaiCopy({type: "Blue", sugar: 0, strong: false});

type TeaRecipe = {
    water: number,
    milk: number
}

class MakeTea implements TeaRecipe {
    water = 80;
    milk = 20
}

// type CupSize = "large" | "Medium";

//doesn't allow customize type. Use interface.
// class Chai implements CupSize {
//     cupSize = "large";
// }

interface cupSizeCopy {
    size: "large" | "small"
}

class Chai implements cupSizeCopy {
    size: "large" | "small" = "small"
}

type BaseChai = {teaLeaves: number}
type Extra = {masala: number}

type MasalaChai1 = BaseChai & Extra;

const prepareMasalaChai1: MasalaChai1 = {
    teaLeaves: 2,
    masala: 1
}

//readOnly keyword
type appConfig = {
    readonly appName: string;
    version: number;
}

const app: appConfig = {
    appName: "Consultant",
    version: 1
}

//cannot assign appName because it is readonly
// app.appName = "Sahayata";