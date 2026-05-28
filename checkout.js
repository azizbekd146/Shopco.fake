function renderProductCards() {
    const cardsContainer = document.querySelector('.cards');
    const products = JSON.parse(localStorage.getItem('products')) || [];

    cardsContainer.innerHTML = '';

    products.forEach((product, index) => {
        // Ensure quantity exists
        if (!product.quantity) product.quantity = 1;

        const numericPrice = parseInt(product.price.replace(/\s/g, ''));
        const totalPrice = numericPrice * product.quantity;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.border = '1px solid #ccc';
        card.style.padding = '10px';
        card.style.margin = '10px';
        card.style.borderRadius = '8px';
        card.style.position = 'relative';

        card.innerHTML = `
            <div class="card">
                <img src="${product.image}" alt="Product Image" style="width: 100px;" />
                <div>
                    <h3>${product.name}</h3>
                    <div class="color">
                        <p class="color2">Color:</p>
                        <div style="width: 20px; height: 20px; background-color: ${product.color}; border-radius: 50%;"></div>
                    </div>
                    <p class="narx"><span class="product-price">${totalPrice.toLocaleString('ru-RU')}&nbsp;</span> so'm</p>
                    <button class="delete-btn" data-index="${index}" style="
                        position: absolute;
                        top: 10px;
                        right: 10px;
                        background: transparent;
                        border: none;
                        font-size: 18px;
                        cursor: pointer;
                        color: red;">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    <div class="btn-footer-flex">
                        <div>
                            <i class="fa-solid fa-minus minus-flex" data-index="${index}" style="cursor:pointer;"></i>
                            <h5 class="content-flex">${product.quantity}</h5>
                            <i class="fa-solid fa-plus plus-flex" data-index="${index}" style="cursor:pointer;"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;

        cardsContainer.appendChild(card);
    });

    // Attach event listeners for minus, plus, and delete
    document.querySelectorAll('.minus-flex').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            updateQuantity(index, -1);
        });
    });

    document.querySelectorAll('.plus-flex').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            updateQuantity(index, 1);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            deleteProduct(index);
        });
    });

    
    updateProductCount()

    updateTotalPrice(); 
}

function updateQuantity(index, delta) {
    let products = JSON.parse(localStorage.getItem('products')) || [];
    products[index].quantity = (products[index].quantity || 1) + delta;
    if (products[index].quantity < 1) products[index].quantity = 1;
    localStorage.setItem('products', JSON.stringify(products));
    renderProductCards();
}

function deleteProduct(index) {
    let products = JSON.parse(localStorage.getItem('products')) || [];
    products.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(products));
    renderProductCards();
}

function updateProductCount() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let countElement = document.getElementById("product-count");
    countElement.textContent = products.length;
}

window.addEventListener('load', renderProductCards, updateProductCount);


function updateTotalPrice() {
    let total = document.getElementById('umumiy-narx');
    let totalPriceElements = document.querySelectorAll('.narx');

    let sum = 0;
    totalPriceElements.forEach(priceEl => {
        let price = parseFloat(priceEl.textContent.replace(/[^\d]/g, '')) || 0;
        sum += price;
    });

    let formattedSum = sum.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

    total.textContent = formattedSum + " so'm";
}

document.addEventListener("DOMContentLoaded", () => {

    const cartItems = document.querySelectorAll(".cart-item");
    const totalAmountEl = document.getElementById("umumiy-narx");

    function calculateTotal() {
        let total = 0;
        const activeItems = document.querySelectorAll(".cart-item");
        
        activeItems.forEach(item => {
            const price = parseFloat(item.getAttribute("data-price"));
            const quantity = parseInt(item.querySelector(".quantity").textContent);
            total += price * quantity;
        });

        if (totalAmountEl) {
            totalAmountEl.textContent = `$${total}`;
        }
    }

    cartItems.forEach(item => {
        const minusBtn = item.querySelector(".minus-btn");
        const plusBtn = item.querySelector(".plus-btn");
        const quantityTxt = item.querySelector(".quantity");
        const deleteBtn = item.querySelector(".delete-btn");

        plusBtn.addEventListener("click", () => {
            let currentQty = parseInt(quantityTxt.textContent);
            quantityTxt.textContent = currentQty + 1;
            calculateTotal();
        });

        minusBtn.addEventListener("click", () => {
            let currentQty = parseInt(quantityTxt.textContent);
            if (currentQty > 1) {
                quantityTxt.textContent = currentQty - 1;
                calculateTotal();
            }
        });

        deleteBtn.addEventListener("click", () => {
    
            item.style.transition = "all 0.3s ease";
            item.style.opacity = "0";
            item.style.transform = "translateX(-30px)";
            
            setTimeout(() => {
                item.remove();
                calculateTotal();
            }, 300);
        });
    });

    calculateTotal();
});

document.addEventListener('DOMContentLoaded', () => {
    
    const qoshishBtn = document.getElementById('qoshish');

    if (qoshishBtn) {
        qoshishBtn.addEventListener('click', () => {

            window.location.href = 'checkout.html'; 
        });
    } else {
        console.error("Xatolik: 'qoshish' ID-li tugma topilmadi!");
    }

});
