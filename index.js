let homeScoreboard = document.getElementById("homeScoreboard")
let homeScore = 0
let awayScoreboard = document.getElementById("awayScoreboard")
let awayScore = 0

function home1() {
    console.log("add 1 point to home")
    homeScore += 1
    homeScoreboard.textContent = homeScore
}

function home2() {
    console.log("add 2 points to home")
    homeScore += 2
    homeScoreboard.textContent = homeScore
}

function home3() {
    console.log("add 3 points to home")
    homeScore += 3
    homeScoreboard.textContent = homeScore
}

function away1() {
    console.log("add 1 point to away")
    awayScore += 1
    awayScoreboard.textContent = awayScore
}

function away2() {
    console.log("add 2 points to away")
    awayScore += 2
    awayScoreboard.textContent = awayScore
}

function away3() {
    console.log("add 3 points to away")
    awayScore += 3
    awayScoreboard.textContent = awayScore
}