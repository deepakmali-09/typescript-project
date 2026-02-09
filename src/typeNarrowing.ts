
//Type Narrowing

// function padLeft(padding: number | string, input: string): string {
//     return " ".repeat(padding) + input;
// }


//Below example handled the type narrowing
function padLeftNarrowing(padLeft: number | string, input: string): string {
    if(typeof padLeft === "number") {
        return " ".repeat(padLeft) + input;
    }
    return padLeft + input;
}