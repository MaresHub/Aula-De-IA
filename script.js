let currentSlide = 1
const totalSlides = 9

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateSlideCounter()
  createIndicators()
  updateNavButtons()
})

// Navigation functions
function goToSlide(slideNumber) {
  if (slideNumber < 1 || slideNumber > totalSlides) return

  // Hide current slide
  const currentSlideEl = document.querySelector(".slide.active")
  if (currentSlideEl) {
    currentSlideEl.classList.remove("active")
  }

  // Show new slide
  const newSlideEl = document.querySelector(`.slide[data-slide="${slideNumber}"]`)
  if (newSlideEl) {
    newSlideEl.classList.add("active")
  }

  currentSlide = slideNumber
  updateSlideCounter()
  updateIndicators()
  updateNavButtons()
}

function nextSlide() {
  if (currentSlide < totalSlides) {
    goToSlide(currentSlide + 1)
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    goToSlide(currentSlide - 1)
  }
}

function updateSlideCounter() {
  document.getElementById("currentSlide").textContent = currentSlide
  document.getElementById("totalSlides").textContent = totalSlides
}

function updateNavButtons() {
  const prevBtn = document.getElementById("prevBtn")
  const nextBtn = document.getElementById("nextBtn")

  prevBtn.disabled = currentSlide === 1
  nextBtn.disabled = currentSlide === totalSlides
}

function createIndicators() {
  const indicatorsContainer = document.getElementById("indicators")
  indicatorsContainer.innerHTML = ""

  for (let i = 1; i <= totalSlides; i++) {
    const indicator = document.createElement("div")
    indicator.className = "indicator"
    if (i === currentSlide) {
      indicator.classList.add("active")
    }
    indicator.addEventListener("click", () => goToSlide(i))
    indicatorsContainer.appendChild(indicator)
  }
}

function updateIndicators() {
  const indicators = document.querySelectorAll(".indicator")
  indicators.forEach((indicator, index) => {
    if (index + 1 === currentSlide) {
      indicator.classList.add("active")
    } else {
      indicator.classList.remove("active")
    }
  })
}

// Event listeners
document.getElementById("prevBtn").addEventListener("click", prevSlide)
document.getElementById("nextBtn").addEventListener("click", nextSlide)

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    prevSlide()
  } else if (e.key === "ArrowRight") {
    nextSlide()
  }
})
