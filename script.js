// 첫 번째 이미지
const changeImage = document.querySelector(".change");

const originalSrc = changeImage.src;
const hoverSrc = "b1.jpg";

changeImage.addEventListener("mouseenter", () => {
  changeImage.src = hoverSrc;
});

changeImage.addEventListener("mouseleave", () => {
  changeImage.src = originalSrc;
});

// 두 번째 이미지
const changeImage2 = document.querySelector(".change2");

const originalSrc2 = changeImage2.src;
const hoverSrc2 = "b2.jpg";

changeImage2.addEventListener("mouseenter", () => {
  changeImage2.src = hoverSrc2;
});

changeImage2.addEventListener("mouseleave", () => {
  changeImage2.src = originalSrc2;
});

// 세 번째 이미지 (Day 02)
const changeImage3 = document.querySelector(".change3");

const originalSrc3 = changeImage3.src;
const hoverSrc3 = "b2.jpg";

changeImage3.addEventListener("mouseenter", () => {
  changeImage3.src = hoverSrc3;
});

changeImage3.addEventListener("mouseleave", () => {
  changeImage3.src = originalSrc3;
});