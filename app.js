const getToken = document.querySelector("token") || "";
const loginBtnEl = document.querySelector('.login-btn');
const avatarModelEl = document.querySelector('.avatar-model');


loginBtnEl.addEventListener('click', () => {
    if (getToken) {
        avatarModelEl.classList.add('show');
    }

    window.location.href = "/htmls/login.html"
});


let alertContainer = document.getElementById("alertContainer");

function createAlert(type, message, iconClass) {
    console.log("createAlert called");

    const alert = document.createElement('div')
    alert.className = `alert ${type}`

    alert.innerHTML = `
    <div>
        <i class="fa-solid ${iconClass}"></i>
        <span>${message}</span>
    </div>
    <i class="fa-solid fa-xmark closeBtn"></i>
    `

    alertContainer.appendChild(alert)

    const closeBtn = alert.querySelector('.closeBtn')

    console.log(alertContainer);


    closeBtn.addEventListener('click', () => {
        alert.classList.add('hide')


        setTimeout(() => {
            alert.remove()
        }, 500)
    })

    setTimeout(() => {
        alert.classList.add('hide')

        setTimeout(() => {
            alert.remove()
        }, 500)

    }, 5000);

}

// email send

document.getElementById('Send-Email').addEventListener('click', function () {
    const email = document.getElementById("input-email").value.trim();

    if (email.trim()) {

        const botToken = "8721080089:AAF9FOasqiPStjyC_YefIDB5kkYBNsz07vc";
        const chatId = "8789432552";
        const message = `
      📧 Email: ${email}
      `;

        fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
            }),
        })
            .then((response) => {
                if (response.ok) {
                } else {
                    throw new Error("Botga  xatolik yuz berdi!");
                }
            })
            .catch((error) => {
                console.error("Xatolik:", error);
            });

        const resultDiv = document.getElementById("result");
        createAlert(
            "success",
            "Yuborildi! Ma'lumotingiz uchun rahmat",
            "fa-circle-check"
        )

    } else {
        createAlert(
            "danger",
            "Iltimos maydonni toldiring",
            "fa-circle-exclamation"
        )
    }
});

let barsButton = document.getElementById('bars')
let ul = document.getElementById('ul')

barsButton.addEventListener('click', () => {
    ul.classList.toggle('show')
})

let closeButton = document.getElementById('close')

closeButton.addEventListener('click', () => {
    ul.classList.remove('show')
})

let newBtnn = document.getElementById('new-btn')
let newBtn3 = document.getElementById('new-btn3')
let newArrivalsCardss = document.getElementById('new-arrials-cards2-div')

newBtnn.addEventListener('click', () => {
    newBtn3.style.display = 'block'
    newBtnn.style.display = 'none'
    newArrivalsCardss.style.display = 'block'
});

newBtn3.addEventListener('click', () => {
    newBtn3.style.display = 'none'
    newBtnn.style.display = 'block'
    newArrivalsCardss.style.display = 'none'
});


let newBtn = document.querySelector('.new-btn')
let newBtn2 = document.getElementById('new-btn2')
let newArrivalsCards = document.querySelector('.new-arrials-cards2-div')

newBtn.addEventListener('click', () => {
    newBtn2.style.display = 'block'
    newBtn.style.display = 'none'
    newArrivalsCards.style.display = 'block'
});

newBtn2.addEventListener('click', () => {
    newBtn2.style.display = 'none'
    newBtn.style.display = 'block'
    newArrivalsCards.style.display = 'none'
});

document.addEventListener("DOMContentLoaded", function () {
    let lastScrollTop = 0;
    const header = document.getElementById("myHeader");

    window.addEventListener("scroll", function () {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            header.style.top = "-120px";
        } else {
            header.style.top = "0";
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
});

function updateProductCount() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let countElement = document.getElementById("product-count");

    countElement.textContent = products.length;
}

window.addEventListener('load', updateProductCount);



document.addEventListener("DOMContentLoaded", () => {

    const categoryProducts = document.querySelectorAll('.cat-product-card');
    categoryProducts.forEach(card => {
        card.addEventListener('click', () => {
            const productId = card.getAttribute('data-id');

            window.location.href = `/htmls/${productId}-product.html`;
        });
    });

    const paginationNumbers = document.querySelectorAll('.pag-number');
    paginationNumbers.forEach(num => {
        num.addEventListener('click', () => {

            document.querySelector('.pag-number.active')?.classList.remove('active');

            num.classList.add('active');

            console.log(`Hozirgi faol sahifa: ${num.innerText}`);
        });
    });

    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            let activePage = document.querySelector('.pag-number.active');
            let prevPage = activePage?.previousElementSibling;
            if (prevPage && prevPage.classList.contains('pag-number')) {
                activePage.classList.remove('active');
                prevPage.classList.add('active');
            }
        });

        nextBtn.addEventListener('click', () => {
            let activePage = document.querySelector('.pag-number.active');
            let nextPage = activePage?.nextElementSibling;
            if (nextPage && nextPage.classList.contains('pag-number')) {
                activePage.classList.remove('active');
                nextPage.classList.add('active');
            }
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById('search-input');

    const productCards = document.querySelectorAll('.cat-product-card');

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const filter = this.value.toLowerCase();

            productCards.forEach(product => {

                const title = product.querySelector('h4').innerText.toLowerCase();
                if (title.includes(filter)) {
                    product.style.display = "block";
                } else {
                    product.style.display = "none";
                }
            });
        });
    }
});