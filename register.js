const form = document.querySelector(".form");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const btn = document.querySelector(".btn");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let emailVal = email.value.trim();
    let passVal = password.value.trim();

    if (
        passVal === "" ||
        emailVal === ""
    )
        return iziToast.error({
            title: "Error",
            message: "Ma'lumotlarni to'ldiring",
            position: "topRight",
            timeout: 2000,
        });
    if (!emailVal.endsWith("@gmail.com"))
        return iziToast.error({
            title: "Error",
            message: "Emailni Tekshiring",
            position: "topRight",
            timeout: 2000,
        });
    if (passVal.length < 6)
        return iziToast.error({
            title: "Error",
            message: "Parol 6tadan kam bo'lmasin",
            position: "topRight",
            timeout: 2000,
        });

    regFunc(emailVal, passVal);
});

async function regFunc(email, pass) {
    try {
        const res = await fetch(
            "https://shop-co-backend-k5f0.onrender.com/api/auth/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email,
                    password: pass,
                }),
            },
        );
        const data = await res.json();
        console.log(data);
        if (data.message && data.message.includes("Email already in use")) {
            throw new Error("BU EMAIL ISHLATILINYAPTI");
        }
        if (!res.ok) {
            throw new Error("Xatolik, yana bir bor tekshirib koring");
        }
        iziToast.success({
            title: "Success",
            message: "Muvaffaqiyatli ro'yxatdan o'tdingiz",
            position: "topRight",
            timeout: 2000,
        });
    } catch (error) {
        iziToast.error({
            title: "Error",
            message: error.message,
            position: "topRight",
            timeout: 2000,
        });
    }
}