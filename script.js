const STORAGE_KEY = "reviews";

const form = document.getElementById("f");
const reviewList = document.getElementById("review-list");

function render() {

    if (!reviewList) return;

    const reviews = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    reviewList.innerHTML = reviews.map(review => `

        <div class="review">

            <h3>${review.n}</h3>

            <p>${review.r}</p>

        </div>

    `).join("");

}

render();

form?.addEventListener("submit", e => {

    e.preventDefault();

    const name = document.getElementById("n").value.trim();
    const text = document.getElementById("r").value.trim();

    if (!text)
        return;

    const reviews = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    reviews.unshift({

        n: name || "Anonymous",

        r: text

    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));

    form.reset();

    render();

});