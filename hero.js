
document.addEventListener("DOMContentLoaded", function () {

  
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .btn-login');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navbarCollapse).hide();
            }
        });
    });


    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });


    const navbar = document.querySelector('.custom-nav');

    function onScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll);
    onScroll(); 


 
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href'))
                ?.scrollIntoView({ behavior: 'smooth' });
        });
    });

});
const ourBtn = document.getElementById("ourBtn");
const otherBtn = document.getElementById("otherBtn");

const data = {
  our: [
    { value: 90, title: "90%", sub: "Up to 18%", label: "Up to 5–15%" },
    { value: 100, title: "100%", sub: "Instant", label: "Instant" },
    { value: 100, title: "100%", sub: "Free Forever", label: "Paid Only" }
  ],
  other: [
    { value: 40, title: "40%", sub: "Low Commission", label: "Up to 5%" },
    { value: 60, title: "60%", sub: "Delayed", label: "24–48 hrs" },
    { value: 20, title: "20%", sub: "Paid Plans", label: "Subscription" }
  ]
};

function updateUI(type) {
  data[type].forEach((item, i) => {
    document.getElementById(`circle${i+1}`).style.setProperty('--value', item.value);
    document.getElementById(`val${i+1}`).innerText = item.title;
    document.getElementById(`sub${i+1}`).innerText = item.sub;
    document.getElementById(`label${i+1}`).innerText = item.label;
  });
}

ourBtn.onclick = () => {
  ourBtn.classList.add("active");
  otherBtn.classList.remove("active");
  updateUI("our");
};

otherBtn.onclick = () => {
  otherBtn.classList.add("active");
  ourBtn.classList.remove("active");
  updateUI("other");
};

