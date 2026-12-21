const products = [
    {
        id: 1,
        name: "Laptop Pro 14",
        price: 16990000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Smartphone Pro",
        price: 21990000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Tai nghe Wireless",
        price: 2990000,
        image: "assets/images/item-03.jpg"
    }
];
let cart = [];
function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}

function addToCart(id) {

    const product = products.find(function (item) {
        return item.id === id;
    });

    const item = cart.find(function (item) {
        return item.id === id;
    });

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    renderCart();
}
function renderCart() {

    const cartItems = document.getElementById("cart-items");

    let html = "";
    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        html = `
            <tr class="empty-cart">
                <td colspan="5">
                    Giỏ hàng đang trống.
                </td>
            </tr>
        `;

    }

    cart.forEach(function (item) {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        html += `
            <tr>

                <td>
                    <div class="cart-product">
                        <img src="${item.image}" alt="${item.name}">
                        <span>${item.name}</span>
                    </div>
                </td>

                <td>
                    ${formatMoney(item.price)}
                </td>

                <td>
                    <div class="quantity-control">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>
                </td>

                <td class="cart-item-price">
                    ${formatMoney(subtotal)}
                </td>

                <td>
                    <button class="remove-button"
                        onclick="removeItem(${item.id})">
                        Xóa
                    </button>
                </td>

            </tr>
        `;

    });

    cartItems.innerHTML = html;

    document.getElementById("cart-count").innerText = count;

    document.getElementById("cart-total").innerText =
        formatMoney(total);

}
function changeQuantity(id, amount) {

    const item = cart.find(function (item) {
        return item.id === id;
    });

    if (item) {

        item.quantity += amount;

        if (item.quantity < 1) {
            item.quantity = 1;
        }

    }

    renderCart();

}
function removeItem(id) {

    cart = cart.filter(function (item) {
        return item.id !== id;
    });

    renderCart();

}
function clearCart() {

    cart = [];

    renderCart();

}
function checkout(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();

    const email = document.getElementById("customer-email").value.trim();

    const phone = document.getElementById("customer-phone").value.trim();

    const message = document.getElementById("form-message");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phonePattern = /^[0-9]{10}$/;


    if (cart.length === 0) {

        message.innerText = "Vui lòng thêm sản phẩm vào giỏ hàng!";

        return;
    }

    if (name === "") {

        message.innerText = "Vui lòng nhập họ và tên!";

        return;
    }

    if (!emailPattern.test(email)) {

        message.innerText = "Email không hợp lệ!";

        return;
    }

    if (!phonePattern.test(phone)) {

        message.innerText = "Số điện thoại phải có 10 chữ số!";

        return;
    }


    alert("Đặt hàng thành công!");

    cart = [];

    renderCart();

    document.getElementById("checkout-form").reset();

    message.innerText = "";

}

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const id = Number(button.dataset.id);

        addToCart(id);

    });

});
document.getElementById("clear-cart").addEventListener("click", clearCart);
document.getElementById("checkout-form").addEventListener("submit", checkout);
renderCart();

