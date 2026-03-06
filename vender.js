document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  let started = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const isDecimal = counter.getAttribute("data-decimal");
      const prefix = counter.getAttribute("data-prefix") || "";
      const suffix = counter.getAttribute("data-suffix") || "";
      let current = 0;

      const increment = target / 80;

      const updateCounter = () => {
        current += increment;

        if (current < target) {
          counter.innerText = prefix +
            (isDecimal ? current.toFixed(1) : Math.floor(current)) +
            suffix;
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = prefix +
            (isDecimal ? target.toFixed(1) : formatNumber(target)) +
            suffix;
        }
      };

      updateCounter();
    });
  }

  function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(0);
    if (num >= 1000) return (num / 1000).toFixed(0);
    return num;
  }

  

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        animateCounters();
        started = true;
      }
    });
  }, { threshold: 0.5 });

  observer.observe(document.querySelector(".stats-section"));
});


const faqQuestions = document.querySelectorAll(".faq-question");


faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const active = document.querySelector(".faq-question.active");
    if(active && active !== question) {
      active.classList.remove("active");
      active.nextElementSibling.style.maxHeight = null;
      active.nextElementSibling.style.padding = "0 25px";
    }

    question.classList.toggle("active");
    const answer = question.nextElementSibling;
    if(question.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
      answer.style.padding = "15px 25px";
    } else {
      answer.style.maxHeight = null;
      answer.style.padding = "0 25px";
    }
  });
});
const stepsData=[
  {
    title:"Create Your Account",
    desc:"Create your free instructor account and get verified instantly.",
    icon:"bi-person-plus",
    points:["Free signup","Instant approval","Creator dashboard"]
  },
  {
    title:"Upload Course",
    desc:"Upload videos, PDFs and resources easily.",
    icon:"bi-upload",
    points:["Video upload","File manager","Fast processing"]
  },
  {
    title:"Set Pricing",
    desc:"Configure pricing, discounts & details.",
    icon:"bi-gear",
    points:["Flexible pricing","Coupons","Preview course"]
  },
  {
    title:"Launch & Earn",
    desc:"Publish your course and start earning.",
    icon:"bi-rocket",
    points:["Instant launch","Live analytics","Quick payouts"]
  }
];

const boxes=document.querySelectorAll(".step-box");
const dots=document.querySelectorAll(".dots span");

function activateStep(i){
  boxes.forEach(b=>b.classList.remove("active"));
  dots.forEach(d=>d.classList.remove("active"));

  boxes[i].classList.add("active");
  dots[i].classList.add("active");

  document.getElementById("detailTitle").innerText=stepsData[i].title;
  document.getElementById("detailDesc").innerText=stepsData[i].desc;
  document.getElementById("detailIcon").className="bi "+stepsData[i].icon;

  const ul=document.getElementById("detailList");
  ul.innerHTML="";
  stepsData[i].points.forEach(p=>{
    ul.innerHTML+=`<li><i class="bi bi-check-circle"></i>${p}</li>`;
  });
}


boxes.forEach((box,i)=>{
  box.onclick=()=>activateStep(i);

  box.querySelector(".arrow").onclick=(e)=>{
    e.stopPropagation();
    activateStep((i+1)%stepsData.length);
  };
});

dots.forEach((dot,i)=>{
  dot.onclick=()=>activateStep(i);
});

activateStep(0);


  const swiper = new Swiper('.vendor-swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    grabCursor: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });

