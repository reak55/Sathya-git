function login() {
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  // CHANGE THIS PASSWORD
  const correctPassword = "060207";

  if (password === correctPassword) {
    window.location.href = "love.html";
  } else {
    error.textContent = "Oops… wrong password 💔 Try again!";
  }
}

function openGift() {
  const giftBox = document.querySelector(".gift-box");
  const card = document.getElementById("loveCard");

  // Shake first
  giftBox.classList.add("shake");

  setTimeout(() => {
    giftBox.classList.remove("shake");
    giftBox.classList.add("open");

    // CONFETTI EXPLOSION 🎉
    createConfetti();
  }, 900);

  setTimeout(() => {
    document.querySelector(".gift-container").style.display = "none";
    card.classList.remove("hidden");
  }, 1600);
}


function createConfetti() {
  const colors = ["#ff4d6d", "#ffafcc", "#ffd166", "#cdb4db", "#a2d2ff"];

  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
}

