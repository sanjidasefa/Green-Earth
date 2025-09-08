const cetagory = document.getElementById('cetagory')
const cards = document.getElementById('card')
const all = document.getElementById('all')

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
      <div class="bg-white p-4 rounded-lg h-[450px]">
            <div class='w-full h-full'><img src="${j.image}" alt="${j.name}" class="rounded-lg h-[180px] w-full object-cover"></div>
            <h2 class="text-lg font-bold">${j.name}</h2>
            <p class="my-3 text-sm">${j.description}</p>
            <div class="my-3 flex justify-between items-center">
              <h1 class="bg-[#DCFCE7] rounded-full text-[#15803D] py-1 px-3">Fruit Tree</h1>
              <h3 class="font-bold text-lg">৳500</h3>
            </div>
            <button class="bg-[#15803D] text-white rounded-full py-1 w-full" >Add to Cart</button>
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
if(all){
  all.classList.add('bg-[#15803D]', 'rounded-md','mb-2','p-1')
}
allPlants()
