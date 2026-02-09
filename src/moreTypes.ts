//Forcefully assertion

let value: any = "Learnig TypeScript";

// Force TypeScript to treat it as a string
let valLength: number = (value as string).length;

console.log("Value Length: ",valLength);

//another example
type Book = {
    name: string;
}

let bookString = '{"name": "Law of Attraction"}'

let bookObject = JSON.parse(bookString) as Book;

console.log("Bool Object: ",bookObject)

//DOM
// const input = document.getElementById("name") as HTMLInputElement;
// input.value="Deepak";

let data: any;

data = "Random data";
data = 1;
data = ['A', 'B', 'C', 'D'];
data = 3.14;
data.toUpperCase();

//console.log(data); // ❌ Runtime error


let newValue: unknown;

newValue = "Random data";
newValue = 1;
newValue = ['A', 'B', 'C', 'D'];
newValue = 3.14;

if(typeof newValue === "string") {
    newValue.toUpperCase();
}

//Double assertion (very forceful)
let value2: any = "123";

let num = value2 as unknown as number;

//never keyword
function infiniteLoop(): never {
  while (true) {}
}

