
/* =====================================
   IMD318 - HARIZ
   SAGE GREEN INTERACTIVE WEBSITE
===================================== */


/* 1. DIGITAL CLOCK */

function tick() {
    var d = new Date();

    var clock = document.getElementById('clock');
    var greet = document.getElementById('greet');

    if (clock) {
        clock.textContent = d.toLocaleTimeString('en-MY', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }

    if (greet) {
        var h = d.getHours();

        greet.textContent =
            h < 12 ? '☀️ Good Morning, Hariz!' :
            h < 18 ? '🌿 Good Afternoon, Hariz!' :
            '🌙 Good Evening, Hariz!';
    }
}

tick();
setInterval(tick, 1000);


/* 2. CURRENT DATE */

function showDate() {
    var date = document.getElementById('date');

    if (date) {
        date.textContent = new Date().toLocaleDateString('en-MY', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
}

showDate();


/* 3. FONT SIZE CONTROL */

var size = 100;

function fontSize(change) {
    size = Math.max(80, Math.min(140, size + change));

    document.body.style.fontSize = size + '%';
}


/* 4. HIGH CONTRAST MODE */

function toggleContrast() {
    document.body.classList.toggle('contrast');

    var status = document.body.classList.contains('contrast');

    localStorage.setItem('contrastMode', status);
}


/* 5. RESTORE CONTRAST SETTINGS */

document.addEventListener('DOMContentLoaded', function() {

    if (localStorage.getItem('contrastMode') === 'true') {
        document.body.classList.add('contrast');
    }

});


/* 6. READING PROGRESS BAR */

window.addEventListener('scroll', function() {

    var totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    var progress = totalHeight > 0
        ? (window.scrollY / totalHeight) * 100
        : 0;

    var bar = document.getElementById('progress-bar');

    if (bar) {
        bar.style.width = progress + '%';
    }

});


/* 7. BACK TO TOP */

function backToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


/* 8. BACK TO TOP BUTTON VISIBILITY */

window.addEventListener('scroll', function() {

    var button = document.getElementById('topBtn');

    if (button) {
        button.style.display =
            window.scrollY > 300 ? 'block' : 'none';
    }

});


/* 9. FOOTER YEAR */

var year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}


/* 10. WELCOME MESSAGE */

console.log('🌿 Welcome to Hariz Personal Resume Website!');

