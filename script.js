  function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cartCount").innerText = cart.length;
    alert(`${name} added to cart!`);
  }

  window.onload = function () {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cartCount").innerText = cart.length;
  };

  let links = document.getElementsByClassName("link"); 
  let currentValue = 1;

  function activeLink(event) { 
  for(let l of links){
    l.classList.remove("active");
  }
  event.target.classList.add("active");
  currentValue = parseInt(event.target.getAttribute("data-value"));
  }

  function backbtn(){
    if(currentValue > 1){
      currentValue--;
      updateActiveLink();
    }
  }
  
  function nextbtn(){
    if(currentValue < links.length){
      currentValue++;
      updateActiveLink();
      }
  }

  function updateActiveLink() {
   for(let l of links){
     l.classList.remove("active");
   }
   links[currentValue - 1].classList.add("active");
  }

