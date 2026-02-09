const chaiFlaviours: string[] = ["Adrak", "Masala", "Ginger"];

const chaiPrice: number[] = [10, 20, 20];

//another way to defined an array
const rating: Array<number> = [3.4, 5.0, 2.0]

//custom array type
type Chai = {
    name: string,
    price: number
}

const getChai: Chai[] = [
    {name: "Masala", price: 20},
    {name: "Adrak", price: 20}
];

//readonly arrays
const cities: readonly string[] = ["Mumbai", "Nagpur"];
// cities.push("Pune");     //cannot allowed because of readonly

//tuples in TS
const chaiTuple: [string, number] = [
    "Adrak", 20
];

let userInfor: [string, number, boolean?]
userInfor = ["Vishal", 10];
userInfor = ["Ajay", 10, false];

//readonly tuples
let locationReadonly: readonly [number, number];
locationReadonly = [28.22, 22.32];      

//named tuple
const chaiNamedTuple: [name: string, price: number] = ["Adrak", 20];

//enums
enum cupSize {
    small = "SMALL",
    medium = "MEDIUM",
    large = "LARGE"
}

//another way
enum cupSizeCopy {
    SMALL,
    MEDIUM,
    LARGE
}

let size: cupSize = cupSize.small;
console.log("Enum CupSize: ", size);

let sizeCopy = cupSizeCopy.MEDIUM;

//autoincreament enums values
enum status {
    OK = 200,
    PENDING, //201
    SERVED,  //202
    CANCELLED //203
}

//Heterogeneous enums
enum random {
    num = 10,
    name = "Ajay"
}
