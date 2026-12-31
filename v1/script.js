const elevator = document.getElementById("elevator")
const floors = document.querySelector(".floors")
const floorPosition = [408, 306, 204, 102, 0]
let currentFloor = floorPosition[0]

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

floors.addEventListener("click", (e) => {
  const button = e.target.closest(".floorButton")
  if (!button) {
    return
  }
  // console.log("button:", button)
  let clickedFloor = button.textContent
  let callingFloor = floorPosition[clickedFloor - 1]
  console.log("callingFloor", callingFloor)
  moveElevator(currentFloor, callingFloor)
  currentFloor = callingFloor
})

function moveElevator(currentFloor, callingFloor) {
  elevator.animate(
    [
      { transform: `translateY(${currentFloor}px)` },
      { transform: `translateY(${callingFloor}px)` },
    ],
    { duration: 3000, fill: "forwards", easing: "ease-in-out" },
  )
}
