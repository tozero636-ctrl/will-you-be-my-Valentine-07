// script.js

let noClickCount = 0;
let noImageIndex = 0;

const noMessages = [
    "You sure?",
    "why baby",
    "come on baby i love you",
    "you better say yes"
];

// NO images (cycle)
const noImages = [
    "no1.jpg.jpeg",
    "no2.jpg.jpeg",
    "no3.jpg.jpeg",
    "no4.jpg.jpeg",
    "no5.jpg.jpeg",
    "no6.jpg.jpeg"
];

// YES image
const yesImage = "yes.jpg.jpeg";

// Function to handle button click events
function selectOption(option) {

    if (option === 'yes') {

        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none';
            showImage(yesImage);
            document.getElementById('options').style.display = 'none';
        });

    } else if (option === 'no') {

        // Message cycling
        var noButton = document.getElementById('no-button');
        noButton.innerText = noMessages[noClickCount % noMessages.length];
        noClickCount++;

        // Image cycling
        showImage(noImages[noImageIndex]);
        noImageIndex = (noImageIndex + 1) % noImages.length;

        // Grow YES button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 1.4;
        yesButton.style.fontSize = newSize + 'px';

    } else {
        alert('Invalid option!');
    }
}

// Show image helper
function showImage(src) {
    var container = document.getElementById('image-container');
    container.innerHTML = "";

    var img = new Image();
    img.src = src;
    img.style.maxWidth = "100%";

    container.appendChild(img);
}

// Rainbow flash
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;

    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) callback();
    }, 2000);
}

// Initial image (optional)
showImage(noImages[0]);