let btn1 = document.getElementById('btn1')
let key = document.getElementById('key')
let keyCode = document.getElementById('keyCode')


window.addEventListener('keydown',(e)=>{
    console.log(e);
    console.log(e.key);
    key.innerText = (e.key === " " ? "space" : e.key) 
    keyCode.innerText = e.keyCode    
})


