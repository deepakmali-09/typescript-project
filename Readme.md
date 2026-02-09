# npm init -y
The above command is used for to initialie the project.

# npm i -D typescript 
1. Installed TypeScript locally in your project
2. Saves it as a Developer Dependency
    "devDependencies": {
  "typescript": "x.x.x"
}
3. Why dev dependency?
Because TypeScript is only needed during development (to compile .ts files to .js), not in production.

# npx tsc --init
1. Runs the TypeScript compiler using npx
(npx lets you run local packages without installing globally)
2. Generates a default tsconfig.json file
This file controls how TypeScript should compile your .ts files.

# To Run independently ts file 
  *npx ts-node demo.ts*


# Types in Typescript
  **1) Types Inference**
    > Type inference is a key feature in TypeScript that allows the compiler to automatically determine the type of a variable, function return, or expression without the need for explicit type annotations. This helps make code more concise while maintaining type safety. 

  **2) Types Annotations**
    > Type annotations in TypeScript are used to explicitly specify the type of a variable, function parameter, or return value. They use the syntax of a colon (:) followed by the data type, enhancing code clarity, enabling static type checking, and improving IDE support.

# union & any in Typescript
  **union ( | )**

    > A union type is used when a variable can hold a value of multiple specific types. You define a union type using the vertical bar (|) symbol between the potential types. 
    Syntax: let value: string | number;

  **any**
  
    > The any type is a powerful but potentially dangerous feature. It allows a variable to be assigned literally any type of value, effectively opting out of TypeScript's static type-checking system for that variable. 
    Syntax: let value: any;

# Type Narrowing
  > Type narrowing in TypeScript is the process of refining a variable's type from a broader, less specific type (often a union type) to a more specific type within a certain code block or 
  
  > This process is achieved using various runtime checks and control flow analysis, which helps the TypeScript compiler understand the precise type of a variable at any given point in the code. Narrowing ensures type safety, prevents runtime errors (like calling a string method on a number), and improves editor support with better autocompletion and error checking.

  **unknown type**
  > The unknown type in TypeScript is a type-safe counterpart to the any type. It represents any value but enforces type checking, requiring a developer to explicitly narrow the type before performing most operations on it.

    Key Characteristics

    1) Assignability: Any value can be assigned to a variable of type
    let value: unknown;
    value = 10;          // OK
    value = "hello";     // OK
    value = [1, 2, 3];   // OK

    2) Restricted Operations: Unlike any, you cannot perform arbitrary operations (like accessing properties, calling methods, or using most operators) on a variable of type unknown without first asserting or narrowing its type.

    let data: unknown = "hello";
    // console.log(data.toLowerCase()); // Error: Object is of type 'unknown'.

    3) Type Narrowing Required: To use an unknown variable safely, you must use type checking mechanisms (like typeof, instanceof, or custom type guards) to prove to the compiler what the type is within a specific code block.

    let data: unknown = "hello";
    if (typeof data === "string") {
    console.log(data.toLowerCase()); // OK, type is now narrowed to string
    }


# More Types in Typescript

**Forcefully assertion**
  In TypeScript, "forceful assertion" generally refers to type assertions (**as** Type or **<Type>**) or the non-null assertion operator **(!)**. These mechanisms override TypeScript's type inference, telling the compiler that you know the value's type better than it does. 
  These are powerful tools but should be used with caution, as they disable type checking in that instance and can lead to runtime errors if your assertion is incorrect.

**never keyword**
  The never keyword in TypeScript means:
  "This value will never happen."


# type keyword
>>> The type keyword in TypeScript is used to create a type alias, which is a new name for an existing type. It allows you to give a custom name to various data shapes, including primitives, unions, tuples, and complex object structures, enhancing code readability and reusability.


# Structural typing in TS
>>> Duck typing, more formally called structural typing in TypeScript, is a mechanism for determining type compatibility based on an object's shape (its properties and methods) rather than its explicitly declared name or class hierarchy. The name originates from the "duck test" saying: "If it walks like a duck and quacks like a duck, then it must be a duck". 


# Partial keyword
>>> The Partial type is valuable in scenarios where you need to work with incomplete data structures without defining a separate type or interface.

# Required keyword 
>>> Using the Required<T> Utility Type: To convert a type with optional properties into one where all properties are mandatory, use the Required<T> utility.

# Pick keyword
>>> The Pick keyword in TypeScript is a built-in utility type that creates a new type by selecting a specific set of properties from an existing type. It is defined as Pick<Type, Keys> and is highly useful for reusing existing type definitions while only exposing the necessary fields for a given context, which improves type safety and code clarity.

# Omit Keyword
>>> The Omit utility type in TypeScript documentation is a built-in generic type that creates a new object type by excluding specific properties from an existing one. It is particularly useful for type safety and code reusability, allowing developers to create variations of a base type without duplication.

# Tuples in TS
> a tuple is a special kind of array that allows you to store a fixed number of elements, where each element can have its own specific data type and order. Tuples provide type safety for structured data where the position of each item has a distinct meaning, unlike a regular array where all elements typically share the same type and the length can be dynamic.

## named tuples
>>> A named tuple in TypeScript is a special syntax that allows you to provide descriptive labels (names) for the elements within a fixed-length, ordered collection of values.

# enum in TS
>>> An enum (enumeration) in TypeScript is a data type that allows you to define a set of named constants.

**By default, the first member is assigned the value 0, and each subsequent member is auto-incremented by 1. You can also assign a custom starting value.**


