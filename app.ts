interface Product {
    name: string;
    price: number;
    quantity: number;
}

let products: Product[] = [];

function addProduct(): void {
    const nameInput = document.getElementById("name") as HTMLInputElement;
    const priceInput = document.getElementById("price") as HTMLInputElement;
    const quantityInput = document.getElementById("quantity") as HTMLInputElement;

    const product: Product = {
        name: nameInput.value,
        price: Number(priceInput.value),
        quantity: Number(quantityInput.value)
    };

    products.push(product);

    displayCart();
}

function displayCart(): void {
    const cartList = document.getElementById("cartList")!;
    const totalElement = document.getElementById("total")!;

    cartList.innerHTML = "";

    let total = 0;

    products.forEach(product => {
        const li = document.createElement("li");
        li.textContent = `${product.name} - ${product.price} x ${product.quantity}`;
        cartList.appendChild(li);

        total += product.price * product.quantity;
    });

    totalElement.textContent = total.toString();
}