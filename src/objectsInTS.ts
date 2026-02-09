
//creating an object.
let tea: {
    name: string,
    price: number,
    isHot: boolean
}

tea = {
    name: "Ginger Tea",
    price: 20,
    isHot: true
}

type Tea = {
    name: string,
    price: number,
    ingredients: string[]
}

const adrakChai: Tea = {
    name: "Adrak Tea",
    price: 20,
    ingredients: ["Adrak Masala", "Tea leaves"]
}

//structural typing in TS

type Cup = {size: string}
let smallCup: Cup = {size: "200ml"}
let bigCup = {size: "250ml", material: "Steel Glass"}
smallCup = bigCup

type Brew = {brewTime: number}
const coffee = {brewTime: 5, beans: "Arabica"}
const chaiBrew: Brew = coffee;

type Item = {name: string, qyantity: number}
type Address = {street: string, pin: number}

type Order = {
    id: string,
    item: Item[],
    address: Address
}


type PartialChai = {
    name: string,
    quantity: number,
    isHot: boolean
}

const updatePartialChai = (updates: Partial<PartialChai>) => {
    console.log("Updating partiallly", updates)
}

//Partial make all the type optional, without making the actual variable optional(?)
updatePartialChai({name: "Ginger Tea"});


type RequiredChai = {
    name?: string,
    quantity?: number,
    isHot?: boolean
}

const updateRequiredChai = (updates: Required<RequiredChai>) => {
    console.log("Updating RequiredChai", updates);
}

updateRequiredChai({name: "Masala", quantity: 2, isHot: true });

type PickChai = {
    name: string,
    quantity: number,
    isHot: boolean,
    ingredients: string[]
}

const updatePickChai = (updates: Pick<PickChai, "name" | "isHot">) => {
    console.log("updating PickChai", updates);
}

updatePickChai({name: "Adrak", isHot: true});

type OmitChai = {
    name: string,
    quantity: number,
    isHot: boolean,
    ingredients: string[]
}

type updateOmitChai =  Omit<OmitChai, "ingredients">;