function displayCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.getElementById("cart");
  const totalElement = document.getElementById("total");
  const cartCount = document.getElementById("cartCount");
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.style.marginBottom = "10px";

    li.innerHTML = `
      <strong>${item.name}</strong> - ₹${item.price} × ${item.quantity || 1}
      <br>
      <button onclick="decreaseQuantity(${index})">−</button>
      <button onclick="increaseQuantity(${index})">+</button>
      <button onclick="removeItem(${index})" style="color:white;">Remove</button>
    `;

    cartList.appendChild(li);
    total += item.price * (item.quantity || 1);
  });

  totalElement.textContent = total;
  cartCount.textContent = cart.length;
}

function increaseQuantity(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart[index].quantity) cart[index].quantity = 1;
  cart[index].quantity++;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function decreaseQuantity(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart[index].quantity) cart[index].quantity = 1;
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function pay() {
  alert("Payment Successful!");
  localStorage.removeItem("cart");
  displayCart();
}

window.onload = displayCart;
