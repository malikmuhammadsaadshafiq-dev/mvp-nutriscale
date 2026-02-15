document.addEventListener('DOMContentLoaded', function() {
  let items = JSON.parse(localStorage.getItem('items') || '[{"id":1,"name":"Mediterranean Chicken Bowl","calories":450,"protein":35,"carbs":48,"fat":12,"date":"2024-01-15","servings":4,"favorite":true},{"id":2,"name":"Protein Pancakes","calories":320,"protein":28,"carbs":38,"fat":8,"date":"2024-01-14","servings":2,"favorite":false},{"id":3,"name":"Thai Coconut Curry","calories":380,"protein":22,"carbs":42,"fat":18,"date":"2024-01-13","servings":6,"favorite":true},{"id":4,"name":"Greek Yogurt Parfait","calories":280,"protein":24,"carbs":32,"fat":6,"date":"2024-01-12","servings":1,"favorite":false},{"id":5,"name":"Salmon Quinoa Salad","calories":420,"protein":38,"carbs":35,"fat":14,"date":"2024-01-11","servings":2,"favorite":true},{"id":6,"name":"Turkey Chili","calories":340,"protein":30,"carbs":28,"fat":10,"date":"2024-01-10","servings":8,"favorite":false}]');

  const recipeList = document.getElementById('recipeList');
  const emptyState = document.getElementById('emptyState');
  const recipeForm = document.getElementById('recipeForm');
  const subForm = document.getElementById('subForm');
  const toast = document.getElementById('toast');
  const servingSlider = document.getElementById('servingSlider');
  const servingValue = document.getElementById('servingValue');
  const settingsBtn = document.getElementById('settingsBtn');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  renderItems();
  setupEventListeners();

  function setupEventListeners() {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        switchTab(tabId);
      });
    });

    settingsBtn.addEventListener('click', function() {
      showToast('Settings saved!');
    });

    document.getElementById('vault').addEventListener('click', function(e) {
      if (e.target.classList.contains('favorite-btn')) {
        const id = parseInt(e.target.getAttribute('data-id'));
        toggleFavorite(id);
      }
    });

    recipeForm.addEventListener('submit', function(e) {
      e.preventDefault();
      addRecipe();
    });

    subForm.addEventListener('submit', function(e) {
      e.preventDefault();
      calculateSubstitution();
    });

    servingSlider.addEventListener('input', function() {
      updateServingCalculation();
    });
  }

  function switchTab(tabId) {
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    tabContents.forEach(content => {
      content.classList.toggle('active', content.id === tabId);
    });
  }

  function renderItems() {
    recipeList.innerHTML = '';
    
    if (items.length === 0) {
      emptyState.classList.remove('hidden');
      return;
    }
    
    emptyState.classList.add('hidden');
    
    items.forEach(item => {
      const recipeEl = document.createElement('div');
      recipeEl.className = 'recipe-item';
      recipeEl.innerHTML = `
        <div class="recipe-info">
          <h3>${escapeHtml(item.name)}</h3>
          <div class="recipe-meta">
            <span>${item.calories} cal</span>
            <span>${item.protein}g protein</span>
            <span>${item.date}</span>
          </div>
        </div>
        <div class="recipe-actions">
          <button class="favorite-btn ${item.favorite ? 'active' : ''}" data-id="${item.id}" title="Toggle Favorite">${item.favorite ? '★' : '☆'}</button>
          <button class="delete-btn" data-id="${item.id}" title="Delete">🗑️</button>
        </div>
      `;
      
      const deleteBtn = recipeEl.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', function() {
        const id = parseInt(this.getAttribute('data-id'));
        deleteRecipe(id, recipeEl);
      });
      
      recipeList.appendChild(recipeEl);
    });
  }

  function addRecipe() {
    const nameInput = document.getElementById('recipeName');
    const calInput = document.getElementById('recipeCal');
    const proteinInput = document.getElementById('recipeProtein');
    const carbsInput = document.getElementById('recipeCarbs');
    
    const newRecipe = {
      id: Date.now(),
      name: nameInput.value.trim(),
      calories: parseInt(calInput.value),
      protein: parseInt(proteinInput.value),
      carbs: parseInt(carbsInput.value),
      fat: Math.floor(Math.random() * 15) + 5,
      date: new Date().toISOString().split('T')[0],
      servings: 4,
      favorite: false
    };
    
    items.unshift(newRecipe);
    localStorage.setItem('items', JSON.stringify(items));
    renderItems();
    
    nameInput.value = '';
    calInput.value = '';
    proteinInput.value = '';
    carbsInput.value = '';
    
    showToast('Saved!');
  }

  function deleteRecipe(id, element) {
    element.style.opacity = '0';
    element.style.transform = 'translateX(20px)';
    
    setTimeout(() => {
      items = items.filter(item => item.id !== id);
      localStorage.setItem('items', JSON.stringify(items));
      renderItems();
      showToast('Deleted!');
    }, 200);
  }

  function toggleFavorite(id) {
    const item = items.find(i => i.id === id);
    if (item) {
      item.favorite = !item.favorite;
      localStorage.setItem('items', JSON.stringify(items));
      renderItems();
      showToast(item.favorite ? 'Added to favorites!' : 'Removed from favorites');
    }
  }

  function calculateSubstitution() {
    const orig = document.getElementById('origIngredient').value;
    const sub = document.getElementById('newIngredient').value;
    
    if (orig && sub) {
      document.getElementById('subResult').classList.remove('hidden');
      showToast('Impact calculated!');
    }
  }

  function updateServingCalculation() {
    const value = servingSlider.value;
    servingValue.textContent = `${value} servings`;
    
    const ratio = value / 4;
    const baseCal = 450;
    const baseProtein = 35;
    const baseCarbs = 48;
    const baseFat = 12;
    
    document.getElementById('calPreview').textContent = Math.round(baseCal * ratio);
    document.getElementById('proteinPreview').textContent = Math.round(baseProtein * ratio) + 'g';
    document.getElementById('carbsPreview').textContent = Math.round(baseCarbs * ratio) + 'g';
    document.getElementById('fatPreview').textContent = Math.round(baseFat * ratio) + 'g';
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('show');
    }, 2500);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});