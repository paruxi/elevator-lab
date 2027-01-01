const elevator = document.getElementById("elevator")
const floors = document.querySelector(".floors")
const floorPosition = [408, 306, 204, 102, 0]
// let currentFloor = floorPosition[0]

const elState = {
  callingFloor: 1,
  currentFloor: 1,
}

function getElMovingState() {
  if (elState.currentFloor === elState.callingFloor) {
    return "idle"
  }
  return "moving"
}

floors.addEventListener("click", (e) => {
  const button = e.target.closest(".floorButton")
  if (!button) {
    return
  }
  if (getElMovingState() === "moving") {
    return
  }
  // console.log("button:", button)
  let clickedFloor = button.textContent
  elState.callingFloor = floorPosition[clickedFloor - 1]

  moveElevator()
})

async function moveElevator() {
  const animation = elevator.animate(
    [
      { transform: `translateY(${elState.currentFloor}px)` },
      { transform: `translateY(${elState.callingFloor}px)` },
    ],
    { duration: 3000, fill: "forwards", easing: "ease-in-out" },
  )
  await animation.finished
  elState.currentFloor = elState.callingFloor
}
