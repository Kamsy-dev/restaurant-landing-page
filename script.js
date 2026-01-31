// Get references to the food and drink menu buttons, and the menu display area
const foodbtn = document.getElementById('foodbtn');
const drinkbtn = document.getElementById('drinkbtn');
const menuDisplay = document.getElementById('menuDisplay');

// Initialize the menu display with food items when the page loads
menuDisplay.innerHTML = `
<h2>Starters</h2> 
<p>Garlic Bread, Soup of the day, Chicken wings, spring rolls</p> </br>

<h2>Main Course</h2>
<p>Grilled Chicken, Pasta Primavera, Beef Steak, Vegetarian Curry</p> </br>

<h2>Desserts</h2>
<p>Chocolate Cake, Ice Cream, Fruit Salad, Cheesecake</p> </br>
`;

/**
 * Opens the drink menu and updates button styles.
 */
function opendrinkMenu() {
    // Set drink button to active style
    drinkbtn.style.backgroundColor = `#333`;
    drinkbtn.style.color = `#fff`;

    // Set food button to inactive style
    foodbtn.style.backgroundColor = `#fff`;
    foodbtn.style.color = `#333`;

    // Update menu display with drink items
    menuDisplay.innerHTML = `
        <h2>Soft Drinks</h2>
        <p>Coca Cola, Sprite, Fanta, Iced Tea</p> </br>

        <h2>Alcoholic Beverages</h2>
        <p>Beer, Wine, Cocktails, Whiskey</p> </br>

        <h2>Hot Beverages</h2>
        <p>Coffee, Tea, Hot Chocolate, Cappuccino</p> </br>

        <h2>Juices</h2>
        <p>Orange Juice, Apple Juice, Mango Juice, Lemonade</p> </br>
    `;
}

/**
 * Opens the food menu and updates button styles.
 */
function openfoodMenu() {
    // Set drink button to inactive style
    drinkbtn.style.backgroundColor = `#fff`;
    drinkbtn.style.color = `#333`;

    // Set food button to active style
    foodbtn.style.backgroundColor = `#333`;
    foodbtn.style.color = `#fff`;

    // Update menu display with food items
    menuDisplay.innerHTML = `
        <h2>Starters</h2> 
        <p>Garlic Bread, Soup of the day, Chicken wings, spring rolls</p> </br>

        <h2>Main Course</h2>
        <p>Grilled Chicken, Pasta Primavera, Beef Steak, Vegetarian Curry</p> </br>

        <h2>Desserts</h2>
        <p>Chocolate Cake, Ice Cream, Fruit Salad, Cheesecake</p> </br>
    `;
}

/**
 * Opens a specified popup by removing the 'hidden' class.
 * @param {string} id - The ID of the popup element to open.
 */
function openPopup(id) {
    document.getElementById(id).classList.remove('hidden');
}
   
/**
 * Closes a specified popup by adding the 'hidden' class.
 * @param {string} id - The ID of the popup element to close.
 */
function closePopup(id) {
    document.getElementById(id).classList.add('hidden');
}

/**
 * Reveals elements with animation classes when they scroll into view.
 */
function revealOnScroll() {
    // Select all elements that should animate on scroll
    var elements = document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    var windowHeight = window.innerHeight; // Get the current height of the browser window
    var revealPoint = 100; // The point (in pixels from the bottom of the viewport) where an element should start revealing

    // Loop through each element
    for (var i = 0; i < elements.length; i++) {
        // Get the top position of the element relative to the viewport
        var elementTop = elements[i].getBoundingClientRect().top;

        // If the element's top position is within the reveal point (meaning it's visible or nearly visible)
        if (elementTop < windowHeight - revealPoint) {
            elements[i].classList.add('show'); // Add the 'show' class to trigger the animation
        }
    }
}
   
/**
 * Fades in the hero section when the page loads.
 */
function fadeInHero() {
    var hero = document.querySelector('.hero-section'); // Get the hero section element
    hero.classList.add('show'); // Add the 'show' class to trigger its fade-in animation
}
   
// Event listener for when the window finishes loading
window.onload = function () {
    fadeInHero(); // Call the function to fade in the hero section
    revealOnScroll(); // Also call revealOnScroll to check for elements already in view on load
};

// Event listener for scroll events to trigger reveal animations
window.onscroll = function () {
    revealOnScroll(); // Call revealOnScroll every time the user scrolls
};