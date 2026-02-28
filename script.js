let products = [
    { name: "Laptop", category: "electronics", price: 500, rating: 4.5 },
    { name: "Shirt", category: "clothing", price: 30, rating: 4.2 },
    { name: "Phone", category: "electronics", price: 300, rating: 4.8 },
    { name: "Jeans", category: "clothing", price: 50, rating: 4.0 }
];

function displayProducts(items) {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    items.forEach(product => {
        productList.innerHTML += `
            <div class="card">
                <h4>${product.name}</h4>
                <p>Price: $${product.price}</p>
                <p>Rating: ${product.rating}</p>
            </div>
        `;
    });
}

function filterProducts() {
    let category = document.getElementById("categoryFilter").value;
    if (category === "all") {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p => p.category === category));
    }
}

function sortProducts(criteria) {
    let sorted = [...products];
    if (criteria === "priceLow") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (criteria === "ratingHigh") {
        sorted.sort((a, b) => b.rating - a.rating);
    }
    displayProducts(sorted);
}

displayProducts(products);