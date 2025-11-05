// Home Page

const input = document.getElementById('myInput');
const inp = document.getElementById("inputvalue")

input.addEventListener('click', function() {
    inp.value = "weight loss program";
});

const icons = document.querySelectorAll(".icon"); 

icons.forEach(icon => {
    let isOriginal = true; 

    icon.addEventListener('click', () => {
        icon.style.backgroundColor = isOriginal ? "black" : ""; 
        isOriginal = !isOriginal;
    });
});



const details = document.querySelectorAll("details");

details.forEach(item => {
    const icon = item.querySelector("i");

    item.addEventListener("toggle", () => {
        if (item.open) {
            icon.classList.remove("fa-angle-down");
            icon.classList.add("fa-angle-up");
        } else {
            icon.classList.remove("fa-angle-up");
            icon.classList.add("fa-angle-down");
        }
    });
});

function toggleMenu() {
    const menu = document.getElementById('dropdownMenu');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

window.addEventListener('click', function(e) {
    if (!e.target.closest('.profile-menu')) {
        document.getElementById('dropdownMenu').style.display = 'none';
    }
});

function toggleMenu1() {
    const menu = document.getElementById('dropdownMenu1');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

window.addEventListener('click', function(e) {
    if (!e.target.closest('.icon-menu')) {
        document.getElementById('dropdownMenu1').style.display = 'none';
    }
});

function toggleMenu2() {
    const menu = document.getElementById('dropdownMenu2');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    const paymentMenu = document.querySelector('.payment-menu');
    paymentMenu.classList.toggle('open');
}

function showForm(type) {
    const menu = document.querySelector('.payment-menu');
    const forms = document.querySelectorAll('.payment-form');

    menu.classList.add('fade-out');

    forms.forEach(form => form.classList.remove('active'));

    if (type === 'credit') {
        document.getElementById('creditForm').classList.add('active');
    }

    const formElement = document.getElementById('creditForm');
    formElement.scrollIntoView({ behavior: 'smooth' });
}


window.addEventListener('click', function(e) {
    if (!e.target.closest('.payment-menu')) {
        document.getElementById('dropdownMenu2').style.display = 'none';
    }
});

