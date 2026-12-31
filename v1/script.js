const elevator = document.getElementById("elevator")
const floors = document.querySelector(".floors")
// let y = 0 // current position (px)
// const speed = 120 // px per second
// let last = performance.now()

// function tick(now) {
//   const dt = (now - last) / 1000 // seconds since last frame
//   last = now

//   y += speed * dt
//   if (y > window.innerHeight - 50) y = 0 // wrap around

//   box.style.transform = `translateY(${y}px)`
//   requestAnimationFrame(tick)
// }
// requestAnimationFrame(tick)

elevator.animate(
  [{ transform: "translateY(0)" }, { transform: "translateY(408px)" }],
  { duration: 3000 },
)

floors.addEventListener("click", (e) => {
  const button = e.target.closest(".floorButton")
  if (!button) {
    return
  }
  console.log("button:", button)
})
