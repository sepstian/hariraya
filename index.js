/* GIFT */

function openGift() {
  let gift = document.getElementById("gift");

  gift.classList.add("open");

  spawnMoney();
  spawnFireworks();

  setTimeout(() => {
    gift.classList.remove("open");
  }, 700);
}

/* STAR */

function createStar() {
  for (let i = 0; i < 3; i++) {
    // membuat 3 bintang sekaligus

    let star = document.createElement("div");
    star.className = "star";

    let side = Math.random() < 0.5 ? "left" : "right";

    star.style.top = Math.random() * window.innerHeight + "px";

    /* ukuran random */

    let size = Math.random() * 3 + 2;
    star.style.width = size + "px";
    star.style.height = size + "px";

    if (side === "right") {
      star.style.left = window.innerWidth + "px";
      star.style.animation = "starRight 3s linear forwards";
    } else {
      star.style.left = "-20px";
      star.style.animation = "starLeft 3s linear forwards";
    }

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 6000);
  }
}

/* spawn lebih cepat */

setInterval(createStar, 200);

// function createStar() {
//   let star = document.createElement("div");
//   star.className = "star";

//   let side = Math.random() < 0.5 ? "left" : "right";

//   star.style.top = Math.random() * window.innerHeight + "px";

//   if (side === "right") {
//     star.style.left = window.innerWidth + "px";
//     star.style.animation = "starRight 3s linear forwards";
//   } else {
//     star.style.left = "-20px";
//     star.style.animation = "starLeft 3s linear forwards";
//   }

//   document.body.appendChild(star);

//   setTimeout(() => star.remove(), 4000);
// }

// setInterval(createStar, 600);

/* MONEY */

function spawnMoney() {
  for (let i = 0; i < 30; i++) {
    let money = document.createElement("div");

    money.className = "money";
    money.innerText = "💸";

    money.style.left = Math.random() * window.innerWidth + "px";
    money.style.bottom = "200px";

    document.body.appendChild(money);

    setTimeout(() => money.remove(), 3000);
  }
}

/* MODAL */

function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function openHintModal() {
  document.getElementById("hintModal").style.display = "flex";
}

function closeHintModal() {
  document.getElementById("hintModal").style.display = "none";
}

window.onclick = function (e) {
  let modalHint = document.getElementById("hintModal");
  let modal = document.getElementById("modal");

  if (e.target === modalHint) {
    closeHintModal();
  }

  if (e.target === modal) {
    closeModal();
  }
};

/* PIN */

function verify() {
  let input = document.getElementById("pinInput");
  let successText = document.getElementById("successText");
  let failText = document.getElementById("failText");
  let btn = document.getElementById("verifyBtn");

  input.addEventListener("input", function () {
    failText.style.display = "none";
    input.style.border = "";
  });

  let value = input.value;

  let now = new Date();

  let h = String(now.getHours()).padStart(2, "0");
  let m = String(now.getMinutes()).padStart(2, "0");
  let y = String(now.getFullYear()).slice(-2);

  let pin = h + m + y;

  if (value === pin) {
    successText.style.display = "block";
    failText.style.display = "none";

    /* tombol loading */

    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner"></span>Memverifikasi...';

    setTimeout(() => {
      window.location.href =
        "https://link.dana.id/danakaget?c=sx5kvkyxx&r=knEMXS&orderId=20260312101214875115010300166827469556100";
    }, 2000);
  } else {
    failText.style.display = "block";
    successText.style.display = "none";

    input.style.border = "2px solid red";
    input.style.animation = "shake .3s";

    setTimeout(() => {
      input.style.border = "";
      input.style.animation = "";
    }, 300);
  }
}

/* FIREWORK */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function spawnFireworks() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      let x = Math.random() * canvas.width;
      let y = (Math.random() * canvas.height) / 2;

      for (let j = 0; j < 60; j++) {
        particles.push({
          x: x,
          y: y,
          angle: Math.random() * Math.PI * 2,
          speed: Math.random() * 5 + 2,
          life: 80,
          color: `hsl(${Math.random() * 360},100%,60%)`,
        });
      }
    }, i * 200);
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.life--;

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  });

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* VISUALIZER */

let vis = document.getElementById("visualizer");

function createBars() {
  vis.innerHTML = "";

  let barCount = Math.floor(window.innerWidth / 10);

  for (let i = 0; i < barCount; i++) {
    let bar = document.createElement("div");

    bar.className = "bar";
    bar.style.animationDelay = Math.random() + "s";

    vis.appendChild(bar);
  }
}

createBars();

window.addEventListener("resize", createBars);

/* MUSIC */
window.addEventListener("load", () => {
  const music = document.getElementById("bgMusic");

  music.muted = false;

  const playPromise = music.play();

  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // jika masih diblokir browser
      document.body.addEventListener(
        "click",
        () => {
          music.play();
        },
        { once: true }
      );
    });
  }
});

function fadeInMusic() {
  const music = document.getElementById("bgMusic");

  music.volume = 0;

  let fade = setInterval(() => {
    if (music.volume < 1) {
      music.volume += 0.05;
    } else {
      clearInterval(fade);
    }
  }, 200);
}

fadeInMusic();
