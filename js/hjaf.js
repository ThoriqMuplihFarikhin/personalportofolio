<script>
  const certCards = document.querySelectorAll(".certificate-card");
  const lightbox = document.getElementById("certLightbox");

  const img = document.getElementById("certImage");
  const title = document.getElementById("certTitle");
  const source = document.getElementById("certSource");
  const closeBtn = document.querySelector(".cert-close");

  certCards.forEach(card => {
    card.addEventListener("click", () => {
      img.src = card.dataset.img;
      title.textContent = card.dataset.title;
      source.textContent = card.dataset.source;
      lightbox.classList.add("active");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => {
    if (e.target.classList.contains("cert-overlay")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });
</script>
