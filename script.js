const gallery = document.getElementById("gallery");
const images = gallery.querySelectorAll("img");

images.forEach((img) => {
  img.addEventListener("click", () => {
    img.style.opacity = "0.5";
  });
});