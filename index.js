let homePoints = 0
let guestPoints = 0

const pointHome = document.getElementById("home-pt")
const pointGuest = document.getElementById("guest-pt")

function addHomePoint(value) {
    homePoints += value
    pointHome.textContent = homePoints
}

function addGuestPoint(value) {
    guestPoints += value
    pointGuest.textContent = guestPoints
}
