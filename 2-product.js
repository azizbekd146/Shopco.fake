const date = new Date();
let barsButton = document.getElementById('bars')
let ul = document.getElementById('ul')

barsButton.addEventListener('click', () => {
    ul.classList.toggle('show')
})

let closeButton = document.getElementById('close')

closeButton.addEventListener('click', () => {
    ul.classList.remove('show')
})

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




let btnRang = document.getElementById('btns-rang1')
let btnRang2 = document.getElementById('btns-rang2')
let btnRang3 = document.getElementById('btns-rang3')
let imgLeft = document.querySelector('.imgsLeft')
let imgRight = document.querySelector('.imgs-right-img')

btnRang.classList.add('fa-solid', 'fa-check')
btnRang.style.color = 'white'
btnRang.style.fontSize = '18px'

btnRang.addEventListener('click', () => {
    imgRight.src = '/src/jensi.png'
    btnRang.style.color = 'white'
    btnRang.style.fontSize = '18px'
    btnRang.classList.add('fa-solid', 'fa-check')
    btnRang2.classList.remove('fa-solid', 'fa-check')
    btnRang3.classList.remove('fa-solid', 'fa-check')
    imgRight.classList.add('animate__animated', 'animate__bounceIn')
    setTimeout(() => {
        imgRight.classList.remove('animate__animated', 'animate__bounceIn')
    }, 1000);
})

btnRang2.addEventListener('click', () => {
    imgRight.src = 'https://avatars.mds.yandex.net/i?id=067f0d33ae4cd8cbad83345e2909acd7f553cb4a-9701815-images-thumbs&n=13'
    btnRang.classList.remove('fa-solid', 'fa-check')
    btnRang2.classList.add('fa-solid', 'fa-check')
    btnRang3.classList.remove('fa-solid', 'fa-check')
    btnRang2.style.color = 'white'
    btnRang2.style.fontSize = '18px'
    imgRight.classList.add('animate__animated', 'animate__bounceIn')
    setTimeout(() => {
        imgRight.classList.remove('animate__animated', 'animate__bounceIn')
    }, 1000);
})

btnRang3.addEventListener('click', () => {
    imgRight.src = 'https://ir.ozone.ru/s3/multimedia-1-k/7185656792.jpg'
    btnRang.classList.remove('fa-solid', 'fa-check')
    btnRang2.classList.remove('fa-solid', 'fa-check')
    btnRang3.classList.add('fa-solid', 'fa-check')
    btnRang3.style.color = 'white'
    btnRang3.style.fontSize = '18px'
    imgRight.classList.add('animate__animated', 'animate__bounceIn')
    setTimeout(() => {
        imgRight.classList.remove('animate__animated', 'animate__bounceIn')
    }, 1000);
})



let yulduzInput = document.getElementById('yulduz');
let nameInput = document.getElementById('name');
let messagInput = document.getElementById('messag');
let btnSharh = document.getElementById('btn-sharh');
let cardsInner = document.querySelector('.cards-inner');

let commentCount = 0;

function updateYulduz(commentIdPrefix, value) {
    const starIds = [
        'birYulduz', 'yarim1', 'ikkiYulduz', 'yarim2',
        'uchYulduz', 'yarim3', 'tortYulduz', 'yarim4', 'beshYulduz'
    ];
    starIds.forEach(id => {
        const el = document.getElementById(commentIdPrefix + id);
        if (el) el.style.display = 'none';
    });

    // Show stars based on rating value
    function show(id) {
        const el = document.getElementById(commentIdPrefix + id);
        if (el) el.style.display = 'inline-block';
    }

    if (value === 1 || value < 1.5) {
        show('birYulduz');
    } else if (value === 1.5 || value < 2) {
        show('birYulduz');
        show('yarim1');
    } else if (value === 2 || value < 2.5) {
        show('birYulduz');
        show('ikkiYulduz');
    } else if (value === 2.5 || value < 3) {
        show('birYulduz');
        show('ikkiYulduz');
        show('yarim2');
    } else if (value === 3 || value < 3.5) {
        show('birYulduz');
        show('ikkiYulduz');
        show('uchYulduz');
    } else if (value === 3.5 || value < 4) {
        show('birYulduz');
        show('ikkiYulduz');
        show('uchYulduz');
        show('yarim3');
    } else if (value === 4 || value < 4.5) {
        show('birYulduz');
        show('ikkiYulduz');
        show('uchYulduz');
        show('tortYulduz');
    } else if (value === 4.5 || value < 5) {
        show('birYulduz');
        show('ikkiYulduz');
        show('uchYulduz');
        show('tortYulduz');
        show('yarim4');
    } else if (value === 5) {
        show('birYulduz');
        show('ikkiYulduz');
        show('uchYulduz');
        show('tortYulduz');
        show('beshYulduz');
    }
}

btnSharh.addEventListener('click', () => {
    const value = parseFloat(yulduzInput.value);
    if (isNaN(value) || value < 1 || value > 5) {
        createAlert(
            "danger",
            "Iltimos, 1 dan 5 gacha bo'lgan yulduz qiymatini kiriting.",
            "fa-circle-exclamation"
        )
        return;
    }
    if (!nameInput.value.trim() || !messagInput.value.trim()) {
        createAlert(
            "danger",
            "Iltimos, ism va ma'lumotni to'ldiring.",
            "fa-circle-exclamation"
        )
        return;
    }
    if (messagInput.value.length < 15) {
        createAlert(
            "danger",
            "Iltimos ma'lumotni  15 ta harfdan ko'p kiriting ",
            "fa-circle-exclamation"
        )
        return;
    }

    commentCount++;

    createAlert(
        "success",
        "Success! Harakat muvaffaqiyatli bajarildi.",
        "fa-circle-check"
    )

    // const date = new Date();

    // Create HTML with unique IDs for stars and date elements
    const commentHTML = `
        <div class="card-inner">
            <div class="i-div">
                <i id="comment${commentCount}birYulduz" class="fa-solid fa-star" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}yarim1" class="fa-solid fa-star-half" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}ikkiYulduz" class="fa-solid fa-star" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}yarim2" class="fa-solid fa-star-half" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}uchYulduz" class="fa-solid fa-star" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}yarim3" class="fa-solid fa-star-half" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}tortYulduz" class="fa-solid fa-star" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}yarim4" class="fa-solid fa-star-half" style="color: #FFC633; display:none;"></i>
                <i id="comment${commentCount}beshYulduz" class="fa-solid fa-star" style="color: #FFC633; display:none;"></i>
            </div>
            <h3>${nameInput.value} <button><i class="fa-solid fa-check"></i></button></h3>
            <p>${messagInput.value}</p>
            <div class="div-qachon">
                <p id="comment${commentCount}yilQachon">${date.getFullYear()}</p>- yil 
                <p id="comment${commentCount}oyNumber">${date.getDate()}</p>- 
                <p id="comment${commentCount}oyNom">${date.toLocaleString('default', { month: 'long' })}</p> joylashtirilgan
            </div>
        </div>
    `;

    cardsInner.insertAdjacentHTML('beforeend', commentHTML);

    // Update stars display for this comment only
    updateYulduz(`comment${commentCount}`, value);

    // Clear inputs
    nameInput.value = '';
    messagInput.value = '';
    yulduzInput.value = '';
});



let rotateIcons = document.querySelectorAll('.rotate-i-accordion');

rotateIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        icon.classList.toggle('rotate');
        let accordionContent = icon.closest('.accordion').querySelector('.accordion-none');
        accordionContent.classList.toggle('showAccordion');
    });
});



// btn navs

let btnNavs1 = document.getElementById('btn-navs1')
let btnNavsH3 = document.getElementById('btnNavsH3')
let btnNavsH32 = document.getElementById('btnNavsH32')
let btnNavsH33 = document.getElementById('btnNavsH4')
let btnNavs2 = document.getElementById('btn-navs2')
let btnNavs3 = document.getElementById('btn-navs3')
let cardsInnerDiv = document.getElementById('cards-inner-')
let accordionDivs = document.querySelector('.accordion-divs')
let mahsulot = document.getElementById('new-arrials-id')
let newArrialsNone = document.getElementById('new-arrials-id2')
let newArrialsNone2 = document.getElementById('new-arrials-id3')
let newArrialsNone3 = document.getElementById('new-arrials-id4')

mahsulot.style.display = 'none'
newArrialsNone.style.display = 'none'
newArrialsNone2.style.display = 'none'
newArrialsNone3.style.display = 'none'
accordionDivs.style.display = 'none'
cardsInnerDiv.style.display = 'block '

btnNavs1.addEventListener('click', () => {
    btnNavsH3.style.color = 'black'
    btnNavsH32.style.color = 'rgb(177, 177, 177)'
    btnNavs1.style.borderBottom = '2px solid black'
    btnNavs2.style.borderBottom = 'none'
    btnNavs3.style.borderBottom = 'none'
    btnNavsH32.style.color = 'rgb(177, 177, 177)'
    btnNavsH33.style.color = 'rgb(177, 177, 177)'
    cardsInnerDiv.style.display = 'none'
    accordionDivs.style.display = 'none'
    mahsulot.style.display = 'block'
    newArrialsNone.style.display = 'block'
    newArrialsNone2.style.display = 'block'
    newArrialsNone3.style.display = 'block'

})

btnNavs2.addEventListener('click', () => {
    btnNavsH3.style.color = 'rgb(177, 177, 177)'
    btnNavsH32.style.color = 'black'
    btnNavs2.style.borderBottom = '2px solid black'
    btnNavs1.style.borderBottom = 'none'
    btnNavs3.style.borderBottom = 'none'
    btnNavsH33.style.color = 'rgb(177, 177, 177)'
    cardsInnerDiv.style.display = 'block'
    accordionDivs.style.display = 'none'
    mahsulot.style.display = 'none'
    newArrialsNone.style.display = 'none'
    newArrialsNone2.style.display = 'none'
    newArrialsNone3.style.display = 'none'
})

btnNavs3.addEventListener('click', () => {
    btnNavsH3.style.color = 'rgb(177, 177, 177)'
    btnNavsH32.style.color = 'rgb(177, 177, 177)'
    btnNavsH33.style.color = 'black'
    btnNavs1.style.borderBottom = 'none'
    btnNavs2.style.borderBottom = 'none'
    btnNavs3.style.borderBottom = '2px solid black'
    cardsInnerDiv.style.display = 'none'
    accordionDivs.style.display = 'block'
    mahsulot.style.display = 'none'
    newArrialsNone.style.display = 'none'
    newArrialsNone2.style.display = 'none'
    newArrialsNone3.style.display = 'none'
})

// btn navs



let qoshish = document.getElementById('qoshish');
let nom = document.getElementById('nom');
let narx = document.getElementById('narx');

qoshish.addEventListener('click', () => {
    let rangBtn = document.querySelector('.btn-ran.fa-solid.fa-check');

    let existingProducts = JSON.parse(localStorage.getItem("products")) || [];

    let newProduct = {
        name: nom.textContent,
        price: narx.textContent,
        image: imgRight.src,
        color: rangBtn ? window.getComputedStyle(rangBtn).backgroundColor : null
    };

    // Find if product with same properties already exists
    let existingProductIndex = existingProducts.findIndex(product =>
        product.name === newProduct.name &&
        product.price === newProduct.price &&
        product.image === newProduct.image &&
        product.color === newProduct.color
    );

    if (existingProductIndex !== -1) {
        // Product exists, increase quantity
        existingProducts[existingProductIndex].quantity = (existingProducts[existingProductIndex].quantity || 1) + 1;
    } else {
        // Product doesn't exist, set quantity = 1 and add to array
        newProduct.quantity = 1;
        existingProducts.push(newProduct);
    }

    // Save updated product list to localStorage
    localStorage.setItem("products", JSON.stringify(existingProducts));

    createAlert(
        "success",
        "Buyurtmangiz savatga qoshildi",
        "fa-circle-check"
    )

    updateProductCount();
});

function updateProductCount() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let countElement = document.getElementById("product-count");

    // Count unique products, ignoring quantity
    countElement.textContent = products.length;
}


// Update product count on page load
window.addEventListener('load', updateProductCount);


// email send

document.getElementById('Send-Email').addEventListener('click', function () {
    const email = document.getElementById("input-email").value.trim();

    if (email.trim()) {
        // Telegram botga yuborish
        const botToken = "7749193515:AAFoYCfB3Ks-2tVvocOlJYg6s97Do8p46NA"; // Bot tokeningizni shu yerga kiriting
        const chatId = "7144918641"; // O'z chat ID yoki kanal ID ni qo'ying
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

        // Erkak va qiz ismlarini tekshirish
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

const qoshishBtn = document.getElementById('qoshish');

qoshishBtn.addEventListener('click', () => {

    window.location.href = './checkout.html'; 
});


