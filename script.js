//your code here
const mainContainer = document.querySelector("main") ;
const con = document.querySelector("#con") ;
const clickedButtons = [] ;
const resetBtn = document.querySelector("#reset") ;
const verifyBtn = document.querySelector("#verify") ;
const res = document.querySelector("#para") 

for(let i = 1 ; i < 6 ; i++) {      
	const img = document.createElement("img") ;
	img.classList.add(`img${i}`)
	mainContainer.append(img) ;

}  
let r = Math.floor(Math.random()*10) ;
     if(r>5) r=5 ;
const img = document.createElement("img") ;
	img.classList.add(`img${r}`) 
	mainContainer.append(img) ;

mainContainer.addEventListener("click" , (e)=>{
	if(e.target.tagName==='IMG') {
		clickedButtons.push(e.target.getAttribute("class")) ;
	resetBtn.classList.remove('hide') ;
	}
	if(clickedButtons.length===2) {
		verifyBtn.classList.remove('hide') ;
	}
	if(clickedButtons.length>2) {
		verifyBtn.classList.add('hide') ;
	}
	
	
})

verifyBtn.addEventListener("click",(e)=>{
	 con.innerHTML = "";
	res.textContent = "" ;
	
	if(clickedButtons[0] && clickedButtons[0]==clickedButtons[1]) {
		
		res.textContent = "You are a human. Congratulations!"
	}
	if(clickedButtons[0]!==clickedButtons[1]) {
		res.textContent = "We can't verify you as a human. You selected the non-identical tiles."
	}
	verifyBtn.classList.add('hide') ;
})

resetBtn.addEventListener("click",(e)=>{
	// con.innerHTML += "Hello"
	clickedButtons.length = 0 ;
	resetBtn.classList.add('hide') ;
	res.innerHTML = ""

})
                     
 

