var headingEl = document.querySelector('h1')!;
var anchorEl =document.querySelector('a')!;
var anchorElClass =document.querySelector('.anchorStyle')! as HTMLAnchorElement; 
//when search with class it can't guess which type element so need to write as element type

console.log(headingEl?.textContent)
console.log(anchorEl.textContent)
console.log(anchorElClass.href)

//we use ? mark so it check numm if add ! then no need to add ? while accessing content
//! by using this tell tsThis value will definitely not be null