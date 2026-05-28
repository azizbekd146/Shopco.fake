const form = document.querySelector(".form");
const email = document.querySelector(".email");
const password = document.querySelector(".pass");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    loginFunc(email.value, password.value);
});

async function loginFunc(gmail, pass) {
    try {
        const res = await fetch(
            "https://shop-co-backend-k5f0.onrender.com/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: gmail,
                    password: pass,
                }),
            }
        );

        const data = await res.json();
        console.log(data);
        if (!res.ok) {
            throw new Error("Ro'yxatdan o'tishda xatolik");
        } else {
            localStorage.setItem("token", data.token)
            if (email.value === "admin@gmail.com" && password.value === "admin123") {
                iziToast.success({
                    title: "Successful",
                    message: "Siz muvaffaqiyatli ro'yxatdan o'tdingiz!",
                    position: "topRight",
                    timeout: 1500,
                    onClosing: function () {
                        window.location.href = "/htmls/dashboard.html";
                    },
                });
            } else {
                iziToast.success({
                    title: "Successful",
                    message: "Siz muvaffaqiyatli ro'yxatdan o'tdingiz!",
                    position: "topRight",
                    timeout: 1500,
                    onClosing: function () {
                        window.location.href = "/index.html";
                    },
                });
            }
        }

    } catch (error) {
        iziToast.error({
            title: "Error",
            message: error.message,
        });
    }
}