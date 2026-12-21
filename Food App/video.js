const track = document.getElementById("videoTrack");
const dots = document.querySelectorAll(".dot");

// Click a dot to scroll to the corresponding 2-column slide
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const slideIndex = Number(dot.dataset.slide);
    track.scrollTo({
      left: track.clientWidth * slideIndex,
      behavior: "smooth"
    });
    updateActiveDot(slideIndex);
  });
});

// Update active dot when scrolling/swiping horizontally
track.addEventListener("scroll", () => {
  const currentIndex = Math.round(track.scrollLeft / track.clientWidth);
  updateActiveDot(currentIndex);
});

function updateActiveDot(activeIndex) {
  dots.forEach((d, idx) => {
    d.classList.toggle("active", idx === activeIndex);
  });
}
