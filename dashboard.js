const BASE_URL = "https://shop-co-backend-k5f0.onrender.com/api";
const token = localStorage.getItem("token");

const barearToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDVjODM1ZGFlZDE3OGE1NTQyYzdlZCIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiZmlyc3ROYW1lIjoiYWRtaW4iLCJsYXN0TmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc3MjY1Nzk2LCJleHAiOjE3NzczNTIxOTZ9.TCH7Oj4d5uC3LEDzR7nWeNdOucnzBwCfB6kB8YwPo6A";
const tableEl = document.querySelector(".table");
const deleteEl = document.querySelector(".delete");
const deleteModal = document.querySelector(".del-modal");
const cencelEl = deleteModal.querySelector(".confirm-cencel");
let selectedId = null;
tableEl.addEventListener("click", (e) => {
  if (e.target.closest(".delete")) {
    deleteModal.classList.add("show");
    const talbeRowEl = e.target.closest(".table-row");
    const talbeRowId = talbeRowEl.dataset.id;
    console.log(talbeRowId);
    selectedId = talbeRowId;
  }
});
cencelEl.addEventListener("click", () => {
  deleteModal.classList.remove("show");
});
async function getProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${barearToken}`,
      },
    });

    if (!res.ok) {
      throw new Error("Ma'lumotlar topilmadi");
    }

    const data = await res.json();

    console.log(await res);
    console.log(data);
    renderProducts(data, tableEl);
  } catch (error) {
    tableEl.textContent = " Ma'lumotlar topilmadi" + error.message;
  }
}
async function deleteProduct(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${barearToken}`,
      },
    });
    getProducts();
  } catch (error) {
    console.log(error);
  }
}

const delEl = deleteModal.querySelector(".confirm-del");
delEl.addEventListener("click", (e) => {
  if (selectedId) {
    deleteProduct(selectedId);
    deleteModal.classList.remove("show");
  }
});

getProducts();

function renderProducts(arr, parent) {
  parent.innerHTML = arr
    .map(
      (product) =>
        `
          <div class="table-row" data-id="${product._id}">
            <div class="cell">1</div>
            <div class="cell image-cell">
              <img src="${product.images[0]}" alt="Shorts" />
            </div>
            <div class="cell">${product.title}</div>
            <div class="cell">${product.price}</div>
            <div class="cell discount">-20%</div>
            <div class="cell rate">5<span>★</span></div>
            <div class="cell actions">
              <button class="icon-btn edit">
                <i class="fa-solid fa-pencil"></i>
              </button>
              <button class="icon-btn delete">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        `,
    )
    .join("");
}

// (delete modalni ko'rsatish)
function openModal() {
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}