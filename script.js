const filterSelect = document.querySelector('#filter-select');
const sortSelect = document.querySelector('#sort-select');
const search = document.querySelector('.searchBar');
let productsData = [];

async function load() {
    try {
        const data = await fetch('./file.json');
        productsData = await data.json();
        // applyFiltersAndSort();
        showData(productsData);
    } catch (error) {
        console.error('error ', error);
    }
}

function showData(data) {
    const outer = document.querySelector('.product-grid');

    outer.innerHTML = ' ';

    data.forEach(product => {
        const article = document.createElement('article');
        article.classList.add('product-card');

        const imageDiv = document.createElement('div');
        imageDiv.classList.add('product-image');

        const imagePlace = document.createElement('div');
        imagePlace.classList.add('image-placeholder');
        // imagePlace.innerHTML = product.image;

        const img = document.createElement('img');
        img.classList.add('image');
        img.src = product.image;
        img.alt = product.name;
        imagePlace.appendChild(img);

        imageDiv.appendChild(imagePlace);
        article.appendChild(imageDiv);

        const div1 = document.createElement('div');
        const span = document.createElement('span');
        span.classList.add('product-category');
        span.innerHTML = product.category;

        div1.appendChild(span);

        const h3 = document.createElement('h3');
        h3.innerHTML = product.name;
        h3.classList.add('product-title');
        div1.appendChild(h3);

        const div3 = document.createElement('div');
        div3.classList.add('product-meta');

        const span2 = document.createElement('span');
        span2.classList.add('product-price');
        span2.innerHTML = ` $${product.price}`;

        div3.appendChild(span2);

        div1.appendChild(div3);
        article.appendChild(div1);
        outer.appendChild(article);
    });
}

function filtersAndSort() {
    const selectedFilter = filterSelect ? filterSelect.value : 'all';
    const sortOrder = sortSelect ? sortSelect.value : 'default';

    let filteredProducts = [...productsData];

    if (selectedFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product =>
            product.category.toLowerCase() === selectedFilter.toLowerCase()
        );
    }

    if (sortOrder === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    showData(filteredProducts);
}

search.addEventListener('input', (e) => {

    const searchVal = search.value.toLowerCase();
    let val = [...productsData];
    val = val.filter(p =>

        p.name.toLowerCase().includes(searchVal)

    )

    showData(val);


}


);




load();

filterSelect.addEventListener('change', filtersAndSort);


sortSelect.addEventListener('change', filtersAndSort);
