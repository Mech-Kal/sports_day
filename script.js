// Utility function to log messages on the webpage and console
function logMessage(message) {
  console.log(message);
  const logDiv = document.getElementById("log");
  logDiv.innerHTML += message + "<br>";
}

// Opening Ceremony Function
function OpeningCeremony(callback) {
  logMessage("🏁 Opening Ceremony has started!");

  let score = { red: 0, blue: 0, green: 0, yellow: 0 };
  let seconds = 0;

  // Logs every second before the race starts
  let interval = setInterval(() => {
    seconds++;
    logMessage(`Opening Ceremony ongoing... (${seconds}s)`);
  }, 1000);

  // After 3 seconds, stop the ceremony and move to Race100M
  setTimeout(() => {
    clearInterval(interval);
    logMessage("🎉 Opening Ceremony over! Let the games begin!");
    callback(score);
  }, 3000);
}

// 100M Race Function
function Race100M(score, callback) {
  logMessage("<hr><b>🏃 100M Race started!</b>");

  // Generate random times (1–10 sec) for each color
  const times = {
    red: Math.floor(Math.random() * 10) + 1,
    blue: Math.floor(Math.random() * 10) + 1,
    green: Math.floor(Math.random() * 10) + 1,
    yellow: Math.floor(Math.random() * 10) + 1,
  };

  setTimeout(() => {
    logMessage(`Race results (in seconds): ${JSON.stringify(times)}`);

    // Sort colors by time
    const sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);
    const first = sorted[0][0];
    const second = sorted[1][0];

    // Update scores
    score[first] += 50;
    score[second] += 25;

    logMessage(`🏆 ${first} gets 50 points`);
    logMessage(`🥈 ${second} gets 25 points`);
    logMessage(`Updated Scores: ${JSON.stringify(score)}`);

    callback(score);
  }, 3000);
}

// Long Jump Function
function LongJump(score, callback) {
  logMessage("<hr><b>🤾 Long Jump event started!</b>");

  setTimeout(() => {
    const colors = ["red", "blue", "green", "yellow"];
    const selectedColor = colors[Math.floor(Math.random() * colors.length)];

    score[selectedColor] += 150;
    logMessage(`🎯 ${selectedColor} won the Long Jump and earned 150 points!`);
    logMessage(`Updated Scores: ${JSON.stringify(score)}`);

    callback(score);
  }, 2000);
}

// High Jump Function
function HighJump(score, callback) {
  logMessage("<hr><b>🏋️ High Jump event started!</b>");

  // Prompt user input
  const userInput = prompt(
    "Who made the highest jump? (red, blue, green, yellow)"
  );

  if (userInput === null || userInput.trim() === "") {
    logMessage("⚠️ Event was cancelled — No input given.");
    return callback(score);
  }

  const color = userInput.toLowerCase();

  if (score[color] !== undefined) {
    score[color] += 100;
    logMessage(`💪 ${color} won the High Jump and earned 100 points!`);
  } else {
    logMessage("❌ Invalid color entered.");
  }

  logMessage(`Updated Scores: ${JSON.stringify(score)}`);
  callback(score);
}

// Award Ceremony Function
function AwardCeremony(score) {
  logMessage("<hr><b>🏅 Award Ceremony</b>");
  logMessage(`Final Scores: ${JSON.stringify(score)}`);

  const sorted = Object.entries(score).sort((a, b) => b[1] - a[1]);
  logMessage(
    `🥇 1st Place: <span class='highlight'>${sorted[0][0]}</span> with ${sorted[0][1]} points`
  );
  logMessage(
    `🥈 2nd Place: <span class='highlight'>${sorted[1][0]}</span> with ${sorted[1][1]} points`
  );
  logMessage(
    `🥉 3rd Place: <span class='highlight'>${sorted[2][0]}</span> with ${sorted[2][1]} points`
  );
  logMessage("👏 Congratulations to all participants!");
}

// Execute the callback chain
OpeningCeremony(function (score) {
  Race100M(score, function (score) {
    LongJump(score, function (score) {
      HighJump(score, function (score) {
        AwardCeremony(score);
      });
    });
  });
});
