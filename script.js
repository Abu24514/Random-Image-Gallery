// Select elements
const imgContainer = document.querySelector(".img-container");
const btn = document.querySelector(".btn");

// Create popup element once
const span = document.createElement("span");
span.classList.add("pop");
span.textContent = "Added Images";
document.body.appendChild(span);

// Button click event to add images and show popup
btn.addEventListener("click", () => {
  updateImage();
  showPopup();
});

// Function to add images
function updateImage() {
  const imgNum = 8;
  for (let i = 0; i < imgNum; i++) {
    const newImg = document.createElement("img");
    newImg.src = `https://picsum.photos/300?random=${Math.floor(
      Math.random() * 1000
    )}`;
    imgContainer.appendChild(newImg);
  }
}

// Function to show popup
function showPopup() {
  span.classList.add("show");         // show popup
  setTimeout(() => {
    span.classList.remove("show");    // hide popup after 1.5s
  }, 1500);
}
