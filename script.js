document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.getElementById("nav-links");

  hamburger.addEventListener("click", () => {
    const expanded = hamburger.getAttribute("aria-expanded") === "true" || false;
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", !expanded);
  });

  const counters = document.querySelectorAll(".counter-number");
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;

    const maxTarget = Math.max(...Array.from(counters).map(c => parseInt(c.getAttribute("data-target"))));
    const duration = 500; 
    const frameDuration = 100; 
    const totalFrames = Math.round(duration / frameDuration);

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute("data-target"));
      let frame = 0;

      const countToAddPerFrame = target / totalFrames;

      const counterInterval = setInterval(() => {
        frame++;
        const currentCount = Math.min(Math.round(countToAddPerFrame * frame), target);
        counter.innerText = currentCount.toLocaleString("en-US");

        if (frame >= totalFrames) {
          clearInterval(counterInterval);
          counter.innerText = target.toLocaleString("en-US");
        }
      }, frameDuration);
    });

    countersAnimated = true;
  }

  function isInViewport(element, offset = 0) {
    const rect = element.getBoundingClientRect();
    return rect.top <= (window.innerHeight || document.documentElement.clientHeight) * (1 - offset);
  }

  window.addEventListener("scroll", () => {
    const counterSection = document.querySelector(".counter-section");
    if (counterSection && isInViewport(counterSection, 0.3)) {
      animateCounters();
    }

    document.querySelectorAll(".how-to-section, .feature-section, .ecommerce-section, .domain-section, .call-to-action").forEach(section => {
      if (isInViewport(section, 0.2)) {
        section.classList.add("visible");
      }
    });
  });

  const counterSection = document.querySelector(".counter-section");
  if (counterSection && isInViewport(counterSection, 0.3)) {
    animateCounters();
  }
  document.querySelectorAll(".how-to-section, .feature-section, .ecommerce-section, .domain-section, .call-to-action").forEach(section => {
    if (isInViewport(section, 0.2)) {
      section.classList.add("visible");
    }
  });

  const templateButtons = document.querySelectorAll(".template-btn");
  const templateGroups = document.querySelectorAll(".template-group");

  templateButtons.forEach((btn, index) => {
    btn.addEventListener("click", e => {
      e.preventDefault();

      templateButtons.forEach(b => b.classList.remove("active"));
      templateGroups.forEach(g => g.classList.remove("active"));

      btn.classList.add("active");
      if (templateGroups[index]) {
        templateGroups[index].classList.add("active");
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const revealSections = document.querySelectorAll(
    "#feature-section, #ecommerce-section, #domain-section"
  );

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < windowHeight * 0.85) {
        section.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
});

const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;

    question.addEventListener("click", () => {
    
      faqItems.forEach(faq => {
        faq.querySelector(".faq-answer").classList.remove("active");
        faq.querySelector(".faq-question").classList.remove("active");
      });

    
      question.classList.toggle("active");
      answer.classList.toggle("active");
    });
  });
