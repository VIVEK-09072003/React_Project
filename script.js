// var h1=document.createElement("h1");
// h1.innerHTML='hello by js';
// console.log(h1);
// document.body.appendChild(h1);
import arr from "./app.js";
import {user} from "./app.js";// named import
//import age from "./app.js";//this will give me default value that is arr because age is not exported defaultly
import {age} from "./app.js";// you have to import it by named import now it will give you 21
console.log(arr);
console.log(user);
console.log(age);