🍽️ MyCafe – Responsive Restaurant Website Template

Welcome to MyCafe, a modern, fully responsive restaurant website template built using HTML, CSS, and JavaScript. This project is ideal for cafe owners, freelance developers, students, or anyone looking to quickly launch a clean and animated restaurant site.

-------------------------------------------------------------------------------

📁 Folder Structure

mycafe-template/
├── index.html        # Main HTML file
├── style.css         # Stylesheet for layout and animations
├── script.js         # JavaScript for menu toggling and popup modals
└── images/           # Folder for image assets
    ├── hero.webp
    ├── location.jpg
    ├── gallery1.jpg
    ├── gallery2.jpg
    └── ...etc

-------------------------------------------------------------------------------

🚀 Getting Started

✅ 1. Open in Browser

You can preview the site locally:
- Open index.html in any modern browser (Chrome, Edge, Firefox)

-------------------------------------------------------------------------------

📝 2. How to Edit the Website

🔧 Change Cafe Name  
Open `index.html` and update this tag:  
```html
<h1>MyCafe</h1> <!-- Change to your restaurant name -->
🖋️ Update Text Content
Replace headings, paragraphs, and button text in index.html:

<h2>Welcome to MyCafe</h2>
<p>Experience culinary greatness...</p>
<a href="#menu" class="cta-button">Explore our menu</a>

🍽️ Edit Menu Buttons (Food / Drinks)
Inside script.js, update the content of openfoodMenu() and opendrinkMenu() functions to reflect your actual food and drink items.

🌍 Change Location Info
Find the location section in index.html:

<p>We are located at meal street, food city</p>

Replace with your real location.

🖼️ Replace Images
Navigate to the /images/ folder and replace:

hero.webp: Hero banner

location.jpg: Location image

gallery1.jpg to gallery8.jpg: Gallery photos

Use the same filenames to avoid errors, or update the image paths in index.html.

🎨 3. Customize the Design

💅 Colors & Fonts
Open style.css and change basic styles:

body {
  font-family: sans-serif;
  background-color: #fff;
  color: #222;
}
📱 Responsive Layout
The layout uses media queries in style.css to adapt to different screen sizes. It works by default on phones, tablets, and desktops.

💡 4. JavaScript Features

The JavaScript in script.js controls the following:

Menu Toggling: Show food or drink items when buttons are clicked

Popup Forms: “Send Message” and “Reserve Table” buttons trigger animated popups

Animations: Hero section, about, gallery, and other sections have fade/slide-in effects on load

✅ No frameworks are used — everything is written in plain JavaScript.

✉️ 5. Make the Contact Form Work

The contact and reservation forms use FormSubmit (https://formsubmit.co):

In both forms, find:

<form action="https://formsubmit.co/example@email.com" method="POST">


✅ Replace example@email.com with your real email
📥 You’ll receive messages in your inbox from form submissions

🎁 What’s Included

Fully responsive HTML5 layout

CSS styling and animations (no libraries used)

JavaScript-powered interactions (no jQuery)

Contact & Reservation forms

Food gallery section

Well-organized, commented code

Mobile-ready design

💼 Use Cases

Launch a simple restaurant or café website

Use as a portfolio project

Rebrand and resell as a freelance deliverable

Teach beginners how to build a full frontend website

📜 License

This template is for personal or commercial use (with attribution if resold).
Please do not redistribute this code on other marketplaces as-is.

🙌 Thank You

Thanks for using the MyCafe Template.
