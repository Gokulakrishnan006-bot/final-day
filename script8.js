let room = 1;

function checkCode() {
    answer = document.getElementById("answer").value.trim();
    roomTitle = document.getElementById("roomTitle");
    clue = document.getElementById("clue");
    result = document.getElementById("result");
    if (room === 1 && answer === "5") {
        room = 2;
        roomTitle.textContent = "Room 2";
        clue.textContent = "Clue: Number of days in a weekend?";
        result.style.color = "lightgreen";
        result.textContent = "✅ Correct! Entering Room 2...";
    }
    else if (room === 2 && answer === "2") {
        room = 3;
        roomTitle.textContent = "Room 3";
        clue.textContent = "Clue: Number of wheels on a bicycle?";
        result.style.color = "lightgreen";
        result.textContent = "✅ Correct! Entering Room 3...";
    }
    else if (room === 3 && answer === "2") {
        result.style.color = "yellow";
        result.textContent = "🎉 Congratulations! You escaped all three rooms!";
        document.getElementById("answer").style.display = "none";
        document.querySelector("button").style.display = "none";
    }
    else {
        result.style.color = "red";
        result.textContent = "❌ Wrong answer! Try again.";
    }

    document.getElementById("answer").value = "";
}