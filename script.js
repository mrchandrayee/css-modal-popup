function openModal() {
  document.querySelector(".modal").classList.add("show");
}

function closeModal() {
  document.querySelector(".modal").classList.remove("show");
}

// Optional convenience: close when clicking the dark backdrop.
document.querySelector(".modal").addEventListener("click", function (event) {
  if (event.target === this) {
    closeModal();
  }
});

// Close with Escape.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});
