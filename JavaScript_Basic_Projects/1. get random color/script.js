let color_box = document.getElementById('C_box')
let start_btn = document.getElementById('start')
let stop_btn = document.getElementById('stop')
let save_btn = document.getElementById('save')
let color_code = document.querySelector('.color_code')
let saved_color = document.getElementById('saved_color')


let code_range = '0123456789ABCDEF';
let intervalId


function colorGenerator(){
    let final_color = '#';
    for (let index = 0; index < 6; index++) {
        let random = Math.floor((Math.random() * 16));
        final_color = final_color + code_range[random]    
        
    }
    color_box.style.cssText = `background-color: ${final_color}`
    color_code.textContent = `${final_color}`
    
}

start_btn.addEventListener('click', () => {
    if (!intervalId) { 
        intervalId = setInterval(colorGenerator, 1000);
    }
});


stop_btn.addEventListener('click',()=>{
    clearInterval(intervalId)
    intervalId = null
})



save_btn.addEventListener('click',()=>{
    let newclr = document.createElement('div')
    // newclr.textContent = '#000000'
    newclr.textContent = color_code.textContent
    saved_color.appendChild(newclr)

    newclr.style.cssText = `background-color:${newclr.textContent};
                            padding:1rem;
                            height:1rem;
                            text-align:center;
                            border: 1px solid black;
                            
        
                            `



})





let deleteall = document.getElementById('deletelast')

deleteall.addEventListener('click',()=>{
let tmp = saved_color.lastElementChild

if (saved_color.childElementCount === 0) {
    alert("nothing to remove !")
}
else{
    saved_color.removeChild(tmp)
}

})



let deleteAll = document.getElementById('deleteAll')
deleteAll.addEventListener('click',()=>{
    saved_color.innerText = ''
})