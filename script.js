
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const allFilterBtns = document.querySelectorAll('.filter-btn');
const allCards = document.querySelectorAll('.card');

function updateButtonLabel(isLightMode) {
    themeBtn.innerText = isLightMode ? "Dark Mode" : "Light Mode";
}

function filterProjects(category) {
    if (typeof category !== 'string') {
        console.error("Invalid category provided to filterProjects");
        return;
    }

    allCards.forEach(card => {
        const isAll = category === 'all';
        const hasCategory = card.classList.contains(category);
        
        card.style.display = (isAll || hasCategory) ? 'flex' : 'none';
    });
}


function toggleTheme() {
    try {

        const isLight = body.classList.toggle('light-mode');
        
        
        updateButtonLabel(isLight);

        
        localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');

    } catch (error) {
        
        console.warn("Theme could not be saved to LocalStorage:", error);
        
    }
}

if (themeBtn) {
    themeBtn.addEventListener('click', (event) => {
        console.log("Event Triggered: Theme Toggle Clicked");
        toggleTheme();
    });
} else {
    
    console.error("Critical Error: theme-toggle button not found in the DOM.");
}

allFilterBtns.forEach(btn => {
    btn.addEventListener('click', (event) => {
        
        const selectedCategory = event.target.getAttribute('onclick').match(/'([^']+)'/)[1];
        
       
        allFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        
        filterProjects(selectedCategory);
    });
});
window.addEventListener('DOMContentLoaded', () => {
    console.log("DOM fully loaded and parsed. Initializing script...");
});