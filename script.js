//your code here!
let list = document.querySelector("#infi-list");
let count = 0;
function addItem(n){
for(let i=0;i<n;i++){
	count++;
	let li = document.createElement("li");
	list.appendChild(li);
}
}

addItem(10);

window.addEventListener("scroll",()=>{
	 if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
    addItems(2);
  }
})
