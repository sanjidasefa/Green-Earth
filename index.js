const cetagory = document.getElementById('cetagory')
const cards = document.getElementById('card')
const all = document.getElementById('all')
const addCart = document.getElementById('add-cart')
const modalDetails = document.getElementById('modal-details')
const modalaDialog = document.getElementById('modal-dailog')

const catagory = ()=>{
  fetch("https://openapi.programming-hero.com/api/categories")
  .then((res)=>res.json())
  .then((data)=>{
    const cetagorys = data.categories
    list(cetagorys)
  })
  .catch((err)=>{
    console.log(err)
  })
}
const list = (cetagorys)=>{
  cetagorys.forEach(i => {
      cetagory.innerHTML += `
      <li id='${i.id}' class="hover:bg-[#36ca6c] hover:rounded-md hover:text-white hover:w-full hover:px-2 hover:py-1">${i.category_name}</li>
      `
    });
    cetagory.addEventListener('click',(e)=>{
      const li = document.querySelectorAll('li')
      li.forEach(li =>{
        li.classList.remove('bg-[#15803D]', 'rounded-md','mb-2','p-1')
      })
       if(e.target.localName === 'li'){
         e.target.classList.add('bg-[#15803D]', 'rounded-md','mb-2','p-1')
         plant(e.target.id)
        }
    } )
}
catagory()


const plant =(plantId)=>{
  fetch(`https://openapi.programming-hero.com/api/category/${plantId}`)
  .then(res=>res.json())
  .then(data=>{
    newCard = data.plants
    plantCard(newCard)
  })
  .catch(err=>{
    console.log(err)
  })
}
const plantCard = (card) =>{
  cards.innerHTML=''
  card.forEach(j =>{
    cards.innerHTML += `
      <div id= '${j.id}' class="bg-white p-4 rounded-lg gap-3 shadow-lg flex flex-col justify-between">
            <img src="${j.image}" alt="${j.name}" class="rounded-lg h-[180px] w-full object-cover">
            <h2 class="text-lg font-bold">${j.name}</h2>
            <p class=" text-sm">${j.description}</p>
            <div class=" flex justify-between items-center">
              <h1 class="bg-[#DCFCE7] rounded-full text-[#15803D] py-1 px-3">${j.category}</h1>
              <h3 class="price font-bold text-lg">৳${j.price}</h3>
            </div>
            <button class="bg-[#15803D] text-white rounded-full py-1 w-full mt-auto" >Add to Cart</button>
      </div>
    `
  })
}
const allPlants =()=>{
  fetch('https://openapi.programming-hero.com/api/plants')
  .then(res=>res.json())
  .then(data=>{
  plantCard(data.plants)
})
  .catch(err=>
  console.log(err)
)
}
const li = ()=>{
  const items = document.querySelectorAll('#cetagory li ,#all')
  items.forEach(item => {
    item.classList.remove('bg-[#15803D]', 'rounded-md','mb-2','p-1')
  }) 
}
if(all){
  all.addEventListener('click',()=>{
    li()
    all.classList.add('bg-[#15803D]', 'rounded-md','mb-2','p-1')
    allPlants()
  })
}
allPlants()
if(all){
  all.classList.add('bg-[#15803D]', 'rounded-md','mb-2','p-1')
}

let add = []
cards.addEventListener('click',(e)=>{
  if(e.target.innerText === 'Add to Cart'){
    cart(e)
    alert("selected tree's added in your cart section ")
  }
  if(e.target.tagName === 'H2'){
    modal(e)
  }
})
const cart = (e)=>{
  const name = e.target.parentNode.children[1].innerText
  const id = e.target.parentNode.id
  let price = e.target.parentNode.children[3].children[1].innerText
    const pp = parseInt(price.replace(/[৳]/g,""))
  add.push({
        name: name,
        id: id,
        price : price,
        pp: pp
    })
   yourCart(add)
}
const yourCart = (add)=>{
  addCart.innerHTML=""
  let total = 0;
  add.forEach(k => {
    total+=k.pp
    addCart.innerHTML+=`
    <div class="bg-[#F0FDF4] p-3 flex justify-between items-center rounded-lg my-4">
            <div class="">
              <h1 class="text-lg font-semibold">${k.name}</h1>
              <h3>${k.price} &times; 1</h3>
            </div>
            <button onclick="remove('${k.id}')"><i class="fa-solid fa-circle-xmark"></i></button>
    </div>
    `
  });
  addCart.innerHTML+=`
  <hr>
    <div class= "flex justify-between font-semi-bold text-lg mt-3">
      <h1>total</h1>
      <h3>৳${total}</h3>
    </div>
  `
}
const remove =(removeCart)=>{
const change = add.filter(j=>j.id !== removeCart)
add = change;
yourCart(add)
}

const modal = (e)=>{
  const id = e.target.parentNode.id
  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  .then(res=> res.json())
  .then(data=>{
  console.log(data)
  showModal(data.plants)
  })
  .catch(err => {
    console.log(err)
  })
}
const showModal = (plants)=>{
modalDetails.innerHTML=""
modalaDialog.showModal()
modalDetails.innerHTML+=`
<h1 class="font-bold text-xl my-3">Name : ${plants.name}</h1>
    <img src="${plants.image}" alt="${plants.name}" class="rounded-lg w-full max-h-44">
    <h2 class="font-bold text-lg my-2">Category: ${plants.category} </h2>
    <h3 class="font-bold text-lg">Price: ${plants.price}</h3>
    <p class=" text-sm my-2">description : ${plants.description}</p> 
    <div class="modal-action">
      <form method="dialog">
        <!-- if there is a button in form, it will close the modal -->
        <button class="btn bg-gray-300 hover:bg-green-400 text-black">Close</button>
      </form>
    </div>
`
}