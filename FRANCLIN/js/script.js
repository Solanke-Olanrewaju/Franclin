// onload function
function preload(){

    var preloader = document.getElementById("preloader");
    preloader.style.display = "none";
}


// onscroll function

var topbar = document.querySelector(".topbar");
var backt = document.querySelector(".back");

window.addEventListener("scroll", () => {
    if(window.pageYOffset > 400){
        topbar.classList.add("topbackground");
        backt.style.display= "block";
    }else {
        topbar.classList.remove("topbackground");
        backt.style.display= "none";
    }
})

// onclick function
var icon = document.querySelector(".toggle i");
var submenu = document.getElementById("nav");

if (icon && submenu) {
    icon.onclick = function(e) {
        e.preventDefault();
        submenu.classList.toggle("kingsley");
        if (icon.classList.contains("fa-bars")) {
            icon.classList.replace("fa-bars", "fa-close");
        } else {
            icon.classList.replace("fa-close", "fa-bars");
        }
    };
}
