// 1-masala

// let arr = [1, 2, 3, 4, 5];
// let newArr = arr.map(item => item * 2);
// console.log(newArr);

// 2-masala

// let arr = [10, 15, 20, 25, 30];
// let newArr = arr.filter(item => item > 20)
// console.log(newArr);

// 3-masala

// let arr = ["Ali", "Vali", "Hasan", "Husan"]; 
// let newArr = arr.find(item => item === "Hasan");
// console.log(newArr);

// 4-masala

// let arr = [5, 8, 12, 20];
// let newArr = arr.reduce((acc , curr) => acc + curr, 0);
// console.log(newArr);

// 5-masala

// let a = +prompt("a sonini kiriting")
// let b = +prompt("b sonini kiriting")
// let c = +prompt("c sonini kiriting")
// let d = +prompt("d sonini kiriting")
// let e = +prompt("e sonini kiriting")
// console.log(Math.max(a, b, c, d, e));

// 6-masala

let arr = [1, 2, 3, 2, 4, 1, 5];
let result = [];
for(let i = 0; i < arr.length; i++){
    if(!result.includes(arr[i])){
        result.push(arr[i]);
    }
}
console.log(result);


// 7-masala

// let arr = [4, 9, 16, 25];
// console.log(Math.sqrt(4), Math.sqrt(9), Math,sqrt(16), Math,sqrt(25));

// 8-masala

// let arr = ["apple", "banana", "kiwi", "pear"];
// let newArr = arr.filter(item => item.length > 4)
// console.log(newArr);

// 9-masala

// let arr = [3, 7, 2, 9, 1];
// let newArr = arr.sort((a, b) => a - b);
// console.log(newArr);

// 11-masala

// let a = [1, 2, 3];
// let b = [3, 4, 5];
// let result = [... new Set([... a, ... b])]
// console.log(result);

// 12-masala

// let arr = [12, 45, 6, 78, 34];

// let newArr = Math.min(... arr)
// console.log(newArr);

// let min = arr[0];
// for(i = 1, i < arr.length, i++){
//     if (arr[i] < min){
//         min = arr[i];
//     }
// }
// console.log(min);

// 13-masala

// let arr = ["salom", "dunyo"]
// for (let i = 0; i < arr.length; i++){
//     console.log(arr[i].toUpperCase());
    
// }

// 14-masala

// let arr = [1, 2, 3, 4, 5, 6]
// for (let i = 0; i < arr.length; i++){
//     if(arr[i] % 2 == 0){
//         console.log(arr[i] * 2);
        
//     }
// }