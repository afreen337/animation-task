
const cl = console.log;

let coder = document.getElementById("coder");

let getInnerHtml = coder.innerHTML;

cl(getInnerHtml)

let arr = [...getInnerHtml];

cl(arr)

let result = arr.map(ele => `<span>${ele}</span>`).join("");

coder.innerHTML = result;
