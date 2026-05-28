document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.pag-number');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');

    pages.forEach(page => {
        page.addEventListener('click', () => {
            document.querySelector('.pag-number.active').classList.remove('active');
            page.classList.add('active');
            console.log(`Hozirgi sahifa: ${page.innerText}`);
        });
    });

    prevBtn.addEventListener('click', () => {
        alert('Oldingi sahifaga o\'tish');
    });

    nextBtn.addEventListener('click', () => {
        alert('Keyingi sahifaga o\'tish');
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.pag-number');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    
    pages.forEach(page => {
        page.addEventListener('click', () => {

            document.querySelector('.pag-number.active').classList.remove('active');
            page.classList.add('active');
            
            console.log("Tanlangan sahifa:", page.innerText);
        });
    });

    prevBtn.addEventListener('click', () => {
        const current = document.querySelector('.pag-number.active');
        // Agar 1-sahifada bo'lmasa, oldingisiga o'tish
        if (current.previousElementSibling && current.previousElementSibling.classList.contains('pag-number')) {
            current.classList.remove('active');
            current.previousElementSibling.classList.add('active');
        }
    });

    nextBtn.addEventListener('click', () => {
        const current = document.querySelector('.pag-number.active');
        if (current.nextElementSibling && current.nextElementSibling.classList.contains('pag-number')) {
            current.classList.remove('active');
            current.nextElementSibling.classList.add('active');
        }
    });
});