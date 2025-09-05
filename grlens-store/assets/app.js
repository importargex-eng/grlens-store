// Cargar JSON
fetch('assets/products.json')
  .then(r => r.json())
  .then(data => {
    DB.categories = data.categories || [];
    DB.products = data.products || [];
    buildSidebar();
  });

// Estado global
let DB = { categories: [], products: [] };
let currentCategory = null;
let currentSubcategory = null;

// Construir sidebar
function buildSidebar() {
  const sidebar = document.querySelector('.menu');
  sidebar.innerHTML = '';

  DB.categories.forEach(cat => {
    const li = document.createElement('li');
    if (Array.isArray(cat.subcategories) && cat.subcategories.length > 0) {
      const btn = document.createElement('button');
      btn.textContent = cat.name + ' ▼';
      const ul = document.createElement('ul');
      ul.style.display = 'none';
      cat.subcategories.forEach(sc => {
        const subLi = document.createElement('li');
        subLi.textContent = sc;
        subLi.addEventListener('click', () => {
          currentCategory = cat.name;
          currentSubcategory = sc;
          renderProducts();
        });
        ul.appendChild(subLi);
      });
      btn.addEventListener('click', () => {
        ul.style.display = ul.style.display === 'none' ? 'block' : 'none';
      });
      li.appendChild(btn);
      li.appendChild(ul);
    } else {
      const btn = document.createElement('button');
      btn.textContent = cat.name;
      btn.addEventListener('click', () => {
        currentCategory = cat.name;
        currentSubcategory = null;
        renderProducts();
      });
      li.appendChild(btn);
    }
    sidebar.appendChild(li);
  });
}

function renderProducts() {
  const grid = document.querySelector('.grid');
  grid.innerHTML = '';
  const filtered = DB.products.filter(p => {
    const matchCat = !currentCategory || p.category === currentCategory;
    const matchSub = !currentSubcategory || p.subcategory === currentSubcategory;
    return matchCat && matchSub;
  });
  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.textContent = p.name;
    grid.appendChild(card);
  });
}
