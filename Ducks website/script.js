const link = document.getElementById('link');

link.addEventListener('click', function() {
    console.log('Link was clicked!');
});

const specialword = document.getElementById("highlight");

specialword.addEventListener("mouseenter", function() {
    specialword.style.color = "#ffab25";
});

specialword.addEventListener("mouseleave", function() {
    specialword.style.color = "";
});