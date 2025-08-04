
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });


      // ✅ سكريبت للقائمة الفرعية
      document.addEventListener("DOMContentLoaded", function () {
        var submenus = document.querySelectorAll(".dropdown-submenu");

        submenus.forEach(function (submenu) {
          submenu.addEventListener("mouseenter", function () {
            const dropdown = submenu.querySelector(".dropdown-menu");
            if (dropdown) {
              dropdown.style.display = "block";
            }
          });

          submenu.addEventListener("mouseleave", function () {
            const dropdown = submenu.querySelector(".dropdown-menu");
            if (dropdown) {
              dropdown.style.display = "none";
            }
          });
        });
      });
// bc عدادات التقييم
   function startCounting(counter) {
    const target = +counter.getAttribute("data-count");
    let count = 0;
    const step = Math.ceil(target / 100);

    const interval = setInterval(() => {
      count += step;
      if (count >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = count;
      }
    }, 20);
  }

  function resetCounters() {
    document.querySelectorAll(".counter-number").forEach(counter => {
      counter.textContent = "0";
    });
  }

  window.addEventListener("scroll", () => {
    const section = document.querySelector(".bac");
    const sectionTop = section.getBoundingClientRect().top;
    const sectionBottom = section.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight && sectionBottom > 0) {
      // lببلش يعد
      document.querySelectorAll(".counter-number").forEach(counter => {
        if (counter.textContent === "0") {
          startCounting(counter);
        }
      });
    } else {
      // بيعيد الرقم للصفر
      resetCounters();
    }
  });

      const backToTopBtn = document.getElementById("backToTop");
      const header = document.getElementById("mainHeader"); 

      window.addEventListener("scroll", function () {
        if (window.scrollY > header.offsetHeight) {
          backToTopBtn.style.display = "block"; 
        } else {
          backToTopBtn.style.display = "none"; 
        }
      });

      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });