//console.log("HelloWorld")

//Chapter 1 exercise

//----------------------------------ex.1) works.
// var  block = "";

// while (block.length < 7){
//     block += '#'
//     console.log(block)
// 
//}
//-------------------------------ex.2/A) works.
// for (i = 100; i > 0; i--){
//      if (i % 3 == 0){
//          console.log("Bingo");
//     } 
//      else if(i % 5 == 0){
//          console.log("Bango");
//      } 
//      else if(i % 5 == 0 && i % 3 == 0){
//          console.log("BingoBango");
//      } 
//      else (consol2e.log(i));
// }
//-----------------------------------------ex.2/B) works.
// for(i = 100; i > 0; i--){
//     switch(true){
//         case i % 3 === 0:console.log("Bingo");
//         break;
//         case i % 5 === 0:console.log("Bango");
//         break;
//         case i % 3 === 0 && i % 5 == 0: console.log("BingoBango");
//         break;
//         default:console.log(i);
//     }
// }
// -----------------------------------------------ex.3 (works.)
// for (i = 4; i>0; i--){
//     let grid = "";
//     if (i % 8 == 0){
//        console.log("\n");
//     };
//     if (i % 2 == 0) {
//         grid += "# # # # "
//     }
//     else grid +=" # # # #";
//     console.log(grid)
// }
//--------------------------------------------

// Chapter 3
//--------------------------------------------ex.1(A/B))works.
// let least = (little , big) => {
//     if (little > big) {
//         let x = little;
//         little = big ;
//         big = x;
//         return little;
//     }
//     else if (little < big) {
//         return little;
//     }
// }
// console.log(least(2,90)) ;
//----------------------------------
// let lleast = (little, big) => {
//     if (little > big){
//         return big;
//     }
//     else if( big > little){
//         return little ;
//     }

// }
// console.log(lleast(2,90))
// ------------------------------ex.2)(works!)
/* const ifEven = (N) =>{
    if (N == 0)
        {
            console.log("even")
        }
    else if (N == 1 )
        {
           console.log("odd")
        } 
        else (N = ifEven(N-2));
}
ifEven(1);
*/ //----------------------------------- Works!! if I wnat to .somthing it i have to add String.Prototype. instead of const.
//write a programm that counts all capital B's in an string
// tips string[N] gives you string letter postion, and it starts at 0

/*const countBs = (word,findMe) => {
    let lettercount = 0;
    for (let i = 0; i < word.length; i++){
        if (word[i] === findMe){
            lettercount++; 
        }
    }
    return lettercount;
}
console.log(countBs("berbbebBbBbbB", "B")); pass strings not literals
//----------------------------------------------------------Chapter 4 deepEqual last two work.

/*
let mike = 4;
let ringo = 5;
let felto = 0;
let persila = 0;
let jango = mike;

console.log(mike == ringo); false
console.log(mike == jango); true
console.log(felto == persila); true
console.log(felto === persila); true
*/

/* we want to check if they have to same value or property. use === */
//let peppa = { age: 5, animal: "pig" };
// let peppaClone = peppa;
// let henry = { age: 3, animal: "pig" };
// let chispa = { age: 10, animal: "dog", breed: "chiwawa" }
// let peke = { age: 10, animal: "dog", breed: "chiwawa" }
// let chato = { age: 2, animal: "dog", breed: "pug" }
// let chori = { age: 1, animal: "dog", breed: "pug" }


// let deepEqual = (a, b) => {
//     if (a === b) { // basic values are =
//         return true;
//     }
//     else if ((a !== b)){
//         return false;
//     }
//     else if ((typeof (a) === typeof (b))) { // if they are the same type of do this.
//         if ((Object.keys (a).length !== Object.keys(b).length)) {// if the length of the object is not the same give me false already.
//             return false;
//         }
//         else if (Object.keys (a).length === Object.keys(b).length) {
//             // if its not false then lets compare all the values in this object
//             //the hard part how do I compare. loop threw the object a and b and compare the values
//             //Object.keys(object) turns the object into a array that we can loop threw by name
//             /* this will be usefull later. 
//                     let random = Object.keys(object);
//                     //this tursn random into an array
//                     object[random[i]] this will help us go threw the array and compare a and b.
//             */
//             for (i = 0; i < Object.keys (a).length; i++) {
//                 aarray = Object.keys(a);
//                 barray = Object.keys(b);
//                 if (a[aarray[i]] === b[barray[i]]) {
//                     return true;
//                 }
//                 else false;
//             }

//         }
//     }
// }---------------------------------------could not figure it out so I chat gpt it, I was so close but I had to use recursion. it also used that advanced array loop which i was not ready for without it on a manual level we would have used alot more !
//----------------------------------chat gpt version basically
// let deepEqual = (a, b) => {
//     if (a === b) { // simple value comparison
//         return true;
//     }

//     if (a == null || b == null || typeof a != "object" || typeof b != "object") {
//         // makes sure nothing we don't want gets in
//         return false;
//     }

//     let aKeys = Object.keys(a);
//     let bKeys = Object.keys(b); // initializing arrays for a and b

//     if (aKeys.length !== bKeys.length) {
//         // makes sure objects have the same number of properties
//         return false;
//     }

//     for (let key of aKeys) {
//         if (!bKeys.includes(key)) {
//             return false;
//         }

//         // recursion for values under each key
//         if (!deepEqual(a[key], b[key])) {
//             return false;
//         }
//     }

//     return true; // if no differences found
// };
//----------------------------------------------------fucking insane wth I was close but not this close, you can even use an 'in' operator.
// let deepEqual = (a, b) => {
//   if (a === b) { // simple value comparison
//     return true;
//   }

//   if (a == null || b == null || typeof a !== "object" || typeof b !== "object") {
//     // ensures both are non-null objects
//     return false;
//   }

//   let aKeys = Object.keys(a);
//   let bKeys = Object.keys(b);

//   if (aKeys.length !== bKeys.length) {
//     // different number of properties → not equal
//     return false;
//   }

//   for (let key of aKeys) {
//     if (!(key in b)) { // check if b has the key directly
//       return false;
//     }

//     if (!deepEqual(a[key], b[key])) { // recursive check for values
//       return false;
//     }
//   }

//   return true; // all keys and values matched
// };

//------------------------------------------------------------------chapter 4 The Sum of a Range. *Works*
// make functino that makes an array that has the numbers between two values and includes those values.
// then make a function that adds those values.

// let theBibi = (a, b) => {
//     let large = Math.max(a, b);
//     let small = Math.min(a, b);
//     let theDigi = [];
//     for (count = small; count <= large; count++) {
//         theDigi.push(count);
//     }
//     return theDigi //array of numbers passed threw the Bibi;
// }

// let elWiwi = (elJiJi) => {
//     let count = 0;
//     for (let i = 0; i < elJiJi.length; i++)   //there for sure is a nother way to do this like for i of elJiji or something ill check later(I never do but ill will figure out the short hand.)
//         count += elJiJi[i];
//     return count; //eterate threw all the array and add 
// }
//---------------------------------------------------------------
//Next we want inverse the elements of an array into another array.
 //let bingo = [0, 1, 2, 3, 4, 5, 6];
// let flipABitch = (bitch) => {
//     let flipped = [];
//     for (let i of bitch) {
//         flipped.unshift(i);
//     }
//     return flipped; //this works I needed to move the flipped outside the loop.
//}

//after that we want to inverse an array and keep the elements in that same array-----------(Works*)
// let inverseArr = (arr) => {
//     let holder1 = 0;
//     let holder2 = arr.length - 1;
//    while (holder1<holder2){
//     let temp = arr[holder1];
//     arr[holder1] = arr[holder2];
//     arr[holder2] = temp;
//     holder1++;
//     holder2--;
//    }
//    return arr;
// }
//
//--------------------------------------------list example thing
// let firma = {
//     value: 1,
//     rest:{
//         value: 2,
//         rest:{
//             value: 3,
//             rest: null
//         }
//     }
// };
//---------------------------------------------------------------------Chapter 5. 
