let input_box = document.querySelector('#user_name_box')
// let FV = input_box.value;
// let inp_txt = input_box.textContent
let showimage = document.getElementById('showimage')
let profilelink = document.getElementById('profilelink')
let Followerscount = document.getElementById('Followerscount')


let hed = document.querySelector('#heading')
let btn = document.querySelector('#search_btn')

btn.addEventListener('click',()=>{ hed.textContent = input_box.value })


async function run(name){
    let data = await fetch(`https://api.github.com/users/${name}`)
    let result = await data.json()
    console.log(result)
    showimage.setAttribute('src',`${result.avatar_url}`)
    profilelink.setAttribute('href',`${result.html_url}`)
    Followerscount.innerText = `${result.followers}`

    
}


input_box.addEventListener('change',(e)=>{
    let val = e.target.value
    run(val)
})

