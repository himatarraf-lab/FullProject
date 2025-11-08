let products = [
  {
    "id": 1,
    "name": "بيتزا مارغريتا",
    "image": "../imags/plate-3.png",
    "price": 120,
    "discount": 10
  },
  {
    "id": 2,
    "name": "برجر دجاج",
    "image": "../imags/plate-2.png",
    "price": 90,
    "discount": 5
  },
  {
    "id": 3,
    "name": "سوشي رول",
    "image": "../imags/plate-1.png",
    "price": 200,
    "discount": 15
  },
  {
    "id": 4,
    "name": "باستا ألفريدو",
    "image": "../imags/plate-2.png",
    "price": 150,
    "discount": 20
  },
  {
    "id": 5,
    "name": "شاورما لحم",
    "image": "../imags/plate-1.png",
    "price": 80,
    "discount": 10
  },
  {
    "id": 6,
    "name": "كريب نوتيلا",
    "image": "../imags/plate-2.png",
    "price": 70,
    "discount": 5
  },
  {
    "id": 7,
    "name": "سلطة سيزر",
    "image": "../imags/plate-3.png",
    "price": 100,
    "discount": 10
  },
  {
    "id": 8,
    "name": "ستيك لحم",
    "image": "../imags/plate-2.png",
    "price": 300,
    "discount": 25
  },
  {
    "id": 9,
    "name": "سمك مشوي",
    "image": "../imags/plate-1.png",
    "price": 250,
    "discount": 20
  },
  {
    "id": 10,
    "name": "كبسة دجاج",
    "image": "../imags/plate-3.png",
    "price": 180,
    "discount": 15
  },
  {
    "id": 11,
    "name": "كنافة بالجبن",
    "image": "../imags/plate-2.png",
    "price": 110,
    "discount": 10
  },
  {
    "id": 12,
    "name": "ميلك شيك شوكولاتة",
    "image": "../imags/plate-1.png",
    "price": 50,
    "discount": 5
  }
]

let container = document.querySelector('.container');

repeatCards()
function repeatCards() {

  let item = '';
  for (let i = 0; i < products.length; i++) {
    item += `
            <div class="card">
                <div>
                    <img src="${products[i].image}" alt="plates">
                </div>
                <div>
                    <h2>${products[i].name}</h2>
                    <p>description Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, at?</p>
                    <div>
                        <b>${products[i].price}$</b>
                        <del>${products[i].discount}$</del>
                    </div>
                    <button id ="addToCart" onclick = "addProduct(${i})">add to cart</button>
                </div>
            </div> <!--card-->
    `
  }
  container.innerHTML = item;
}

// to top rocket
let toTop = document.querySelector(".toTop");

window.onscroll = function () {
  if (scrollY > 1000) {
    toTop.style.bottom = '10%';
  } else {
    toTop.style.bottom = '-20%';
  }
};

toTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
})



// handel cart 

let cart = document.querySelector('.cart');
let cartIcon = document.querySelector('.fa-cart-shopping');
let closeCart = document.querySelector('.fa-circle-xmark')

cartIcon.addEventListener('click', () => {
  cart.classList.add('open')

});


closeCart.addEventListener('click', () => {
  cart.classList.remove('open');

})


let items_container = document.querySelector('.items');
let cartAdding = document.querySelector('.cartAdding');
let addingHeader = document.querySelector('.addingHeader');
let divContainer = document.querySelector('.divContainer')
let verifiedIcon = document.querySelector('.fa-clipboard-check');
let overlay = document.querySelector('.overlay');
let audio1 = document.querySelector('.audio1');
let audio2 = document.querySelector('.audio2');
let containerTotal = document.querySelector('.containerTotal');
let totalPrice = document.querySelector('.totalPrice');
let cartLength = document.querySelector('.cartLength');


let data = [];

function addProduct(e) {
  data.push(products[e]);


  // for specific desigen ==> apper 'your broduct added '
  cartAdding.classList.add('show');

  // for overlay'
  overlay.classList.add('show');

  // to make a sound during add to cart
  audio1.play()
  audio2.play()

  setTimeout(function () {
    addingHeader.innerHTML = 'your product has been added';
    divContainer.style.display = 'none';
    cartAdding.classList.add('changeColor');
    verifiedIcon.classList.add('activeIcon')
    audio1.pause()
    audio2.pause()
  }, 2000) // 2sec

  if (e.target == 'body') {
    overlay.classList.remove('show');
  }

  setTimeout(function () {
    cartAdding.classList.remove('show');
    overlay.classList.remove('show');
    audio1.pause()
    audio2.pause()

  }, 4000) // 4sec

  addingHeader.innerHTML = 'adding';
  cartAdding.classList.remove('changeColor');
  verifiedIcon.classList.remove('activeIcon');
  divContainer.style.display = 'flex';

  dipsplayingProduct();

};




function dipsplayingProduct() {

  let total = 0
  let card = '';
  for (let i = 0; i < data.length; i++) {
      total+= products[i].price
    card += `        
      <div class="item">
          <div>
              <img src="${data[i].image}" alt="">
              <div>
                  <p>${data[i].name}</p>
                  <div>
                      <b>${data[i].price}</b>
                      <del>${data[i].discount}</del>
                  </div>
              </div>
          </div>
          <div>
              <div>
                  <button class= "increament">+</button>
                  <p class = 'p_counter'>1</p>
                  <button class= "decreament">-</button>
              </div>
              <i  title="delete product" class="fa-regular fa-trash-can" onclick="deleteSingleItem(${i})"></i>
          </div>
      </div><!--item-->
    `
  }

  items_container.innerHTML = card;

  if(data.length >0 ){
    cartLength.textContent = data.length
  }else{
    cartLength.textContent = "0"
    
  }
  totalPrice.innerHTML = total

  let plusSign = document.querySelectorAll('.increament');
  let minSign = document.querySelectorAll('.decreament');
  let p_counter = document.querySelectorAll('.p_counter');


  plusSign.forEach((ele, index) => {
    let count = 1
    ele.addEventListener('click', function () {
      count += 1;
      p_counter[index].textContent = count

    })
  })

  minSign.forEach((ele, index) => {
    let count = 1
    ele.addEventListener('click', function () {
      console.log(true);
      count -= 1;
      p_counter[index].textContent = count



    })
  })
}

function deleteSingleItem(e) {
  data.splice(e, 1);
  dipsplayingProduct()
}








