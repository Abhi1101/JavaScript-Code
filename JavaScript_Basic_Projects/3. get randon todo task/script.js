console.log('okk');
let body = document.querySelector('body');
let btn1 = document.querySelector('#btn1')



/* //Using .then .catch

// fetch('https://dummyjson.com/users')
// .then((res)=>res.json())
// .then((res)=>{
//     console.log(res)

//     let tmp1 = res.users[0].username
//     let dyn_div1 = document.createElement('div')
//     dyn_div1.innerText = tmp1
    
//     body.insertAdjacentElement('afterbegin',dyn_div1)
    
// })

*/





// using async await 

async function apicall(){
    // let Adata1 = await fetch('https://dummyjson.com/todos')
    let res = await fetch('https://dummyjson.com/todos')
    let Fd = await res.json()
    console.log(Fd);  

    let random_num = Math.floor(Math.random() * (Fd.todos.length))
    console.log(random_num);

    let tmp2 = Fd.todos[random_num].todo
    let dyn_div = document.createElement('div')
    
    dyn_div.setAttribute('class','dyn_div')
    dyn_div.className = 'container' //animated gradient border class 
    
    dyn_div.style.cssText = `   background-color: white;
                                font-size: 1.3rem;
                                margin: .7rem;
                                padding: 0.2rem; 
                                border-radius: 0.5rem;
                                color: #000000;
                            
                            `
    
    dyn_div.innerText = tmp2
    body.insertAdjacentElement('beforeend',dyn_div)

}
// apicall()

btn1.addEventListener('click',apicall)








