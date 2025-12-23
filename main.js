window.onload = function() {
 //1
    let headerEl = document.createElement('header');
 //2
    headerEl.style.padding = '50px';
    headerEl.style.backgroundColor = 'yellow';
    headerEl.style.textAlign = 'center';
    
    document.body.prepend(headerEl);
    console.log(headerEl);

  //3 
 const menuData = [

    { name: 'Головна', url: '/' },

    { name: 'Про нас', url: '/about' },

    { name: 'Послуги', url: '/services' },

    // Додайте ще пункти меню за потреби

];
  

const header = document.querySelector('header');
menuData.forEach(item =>{
    let link = document.createElement('a');

    link.textContent = item.name;
    link.href = item.url;
//4. Додайте тегам А що створені в header  атрибут target з властивістю _blank
    link.setAttribute('target', '_blank');
     header.prepend(link);
    console.log(header);
   
})
     
//5. Створіть блок за допомогою js задайте блоку стиль display flex та в середині цього
 //блоку створіть 50 div блоків з правилом border-radius, width 50px height 50px та background-color


let conteiner = document.createElement('div');
conteiner.style.display = 'flex';

document.body.prepend(conteiner);



for(let i = 0; i < 50; i++){
let divEl = document.createElement('div'); 
divEl.style.width = '50px';
divEl.style.height = '50px';
divEl.style.backgroundColor = 'black';
divEl.style.borderRadius = '10px'


conteiner.appendChild(divEl);
}
//6. Додайте всім стврореним 50 div елементам класс circle-elemt
let classEl = document.querySelectorAll('div');
classEl.forEach(div=>{
  div.classList.add('circle-elemt');
})



//Додаткове завдання: спробуйте зробити  завдання 5 так щоб в кожного div елемента 
//був унікальний бекграунд

function color(){
    let r = Math.floor(Math.random() * 256);
    let g =Math.floor(Math.random()* 256);
    let b = Math.floor(Math.random()* 256);
    return `rgb(${r}, ${g}, ${b})`;
    
}

let circle = document.querySelectorAll('.circle-elemt')
circle.forEach(div =>{
    div.style.backgroundColor = color();
})


}