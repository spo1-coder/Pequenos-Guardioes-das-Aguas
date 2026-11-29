document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (toggle && navigation) {
    toggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const mainImage = carousel.querySelector("[data-carousel-main]");
    const thumbnails = Array.from(
      carousel.querySelectorAll("[data-carousel-thumb]"),
    );

    const previous = carousel.querySelector("[data-carousel-prev]");
    const next = carousel.querySelector("[data-carousel-next]");

    if (!mainImage) return;

    if (thumbnails.length === 0) {
      if (previous) previous.hidden = true;
      if (next) next.hidden = true;
      return;
    }

    const hasMultipleImages = thumbnails.length > 1;

    if (previous) previous.hidden = !hasMultipleImages;
    if (next) next.hidden = !hasMultipleImages;

    let currentIndex = 0;
    let timer = null;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const showImage = (index) => {
      currentIndex = (index + thumbnails.length) % thumbnails.length;

      const selected = thumbnails[currentIndex].querySelector("img");

      if (!selected) return;

      mainImage.src = selected.currentSrc || selected.src;
      mainImage.alt = selected.alt || `Imagem ${currentIndex + 1}`;

      thumbnails.forEach((button, buttonIndex) => {
        const active = buttonIndex === currentIndex;

        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const start = () => {
      if (!hasMultipleImages || reduceMotion || timer) return;

      timer = window.setInterval(() => {
        showImage(currentIndex + 1);
      }, 5000);
    };

    previous?.addEventListener("click", () => {
      showImage(currentIndex - 1);
      stop();
      start();
    });

    next?.addEventListener("click", () => {
      showImage(currentIndex + 1);
      stop();
      start();
    });

    thumbnails.forEach((button, index) => {
      button.addEventListener("click", () => {
        showImage(index);
        stop();
        start();
      });
    });

    carousel.addEventListener("pointerenter", stop);
    carousel.addEventListener("pointerleave", start);

    carousel.addEventListener("focusin", stop);

    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        start();
      }
    });

    showImage(0);
    start();
  });
});
