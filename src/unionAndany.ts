let sub: string | number = 10; 

sub = '1M';

//In the above variable number & string can both store because of union type.

let apiRequestStatus: "Success" | "Put" | "Patch" = "Put"

let airLineSeat: "aisle" | "window" | "middle" = "aisle"

//In the abobe example we have created a custom type for a specific functionslity variable.

let anyTypeVariable: any;

//Above example can store any type of data.