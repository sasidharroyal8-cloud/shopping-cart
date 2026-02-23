var products = [];
function addProduct() {
    var nameInput = document.getElementById("name");
    var priceInput = document.getElementById("price");
    var quantityInput = document.getElementById("quantity");
    var product = {
        name: nameInput.value,
        price: Number(priceInput.value),
        quantity: Number(quantityInput.value)
    };
    products.push(product);
    displayCart();
}
function displayCart() {
    var cartList = document.getElementById("cartList");
    var totalElement = document.getElementById("total");
    cartList.innerHTML = "";
    var total = 0;
    products.forEach(function (product) {
        var li = document.createElement("li");
        li.textContent = "".concat(product.name, " - ").concat(product.price, " x ").concat(product.quantity);
        cartList.appendChild(li);
        total += product.price * product.quantity;
    });
    totalElement.textContent = total.toString();
}
