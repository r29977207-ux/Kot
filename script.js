(() => {
  "use strict";

  const bootScreen = document.getElementById("bootScreen");
  const flowerScreen = document.getElementById("flowerScreen");
  const progressFill = document.getElementById("progressFill");
  const progressNumber = document.getElementById("progressNumber");
  const terminalCopy = document.getElementById("terminalCopy");
  const matrix = document.getElementById("matrix");
  const sideCode = document.getElementById("sideCode");
  const fallLayer = document.getElementById("fallLayer");

  // Проверяем наличие необходимых элементов
  if (
    !bootScreen ||
    !flowerScreen ||
    !progressFill ||
    !progressNumber ||
    !terminalCopy ||
    !matrix ||
    !fallLayer
  ) {
    console.error("Не найдены необходимые элементы HTML!");
    return;
  }

  // Первый экран — 15 секунд
  const bootDuration = 15000;

  const lines = [
    "Initializing system...",
    "Loading modules...",
    "Accessing core...",
    "Bypassing security...",
    "Decrypting data...",
    "Establishing connection...",
    "Downloading files...",
    "SNOS.EXE is running...",
    "Progress: 100%",
    "Please wait..."
  ];

  const hackerChars = "01アイウエオカキクケコ#$%&<>[]{}=/\\";

  function seedMatrix() {
    matrix.replaceChildren();

    const count = Math.min(
      190,
      Math.floor(innerWidth * innerHeight / 7500)
    );

    for (let i = 0; i < count; i++) {
      const node = document.createElement("span");

      node.className = "matrix-char";
      node.textContent =
        hackerChars[Math.floor(Math.random() * hackerChars.length)];

      node.style.left = `${Math.random() * 100}%`;
      node.style.top = `${Math.random() * 100}%`;

      node.style.setProperty(
        "--dur",
        `${1.2 + Math.random() * 3.5}s`
      );

      node.style.setProperty(
        "--delay",
        `${-Math.random() * 4}s`
      );

      matrix.appendChild(node);
    }

    if (sideCode) {
      const code = Array.from({ length: 90 }, () =>
        Array.from({ length: 22 }, () =>
          hackerChars[Math.floor(Math.random() * hackerChars.length)]
        ).join("")
      ).join("\n");

      sideCode.textContent = code;
    }
  }

  function addTerminalLines() {
    const step = bootDuration / lines.length;

    lines.forEach((message, index) => {
      setTimeout(() => {
        const line = document.createElement("div");

        line.className =
          "terminal-line" +
          (index === 7 ? " alert" : "");

        line.textContent = message;
        terminalCopy.appendChild(line);
      }, 350 + index * step);
    });

    const snippets = [
      "const payload = await openGateway();",
      "if (access.granted) decrypt('SNOS');",
      "system.checkIntegrity();"
    ];

    snippets.forEach((snippet, index) => {
      setTimeout(() => {
        const line = document.createElement("div");

        line.className = "terminal-line alert";
        line.style.opacity = ".82";
        line.style.fontSize = ".82em";
        line.textContent = snippet;

        terminalCopy.appendChild(line);
      }, 950 + index * 850);
    });
  }

  function showFlower() {
    bootScreen.style.transition = "opacity .45s ease";
    bootScreen.style.opacity = "0";

    setTimeout(() => {
      bootScreen.hidden = true;
      flowerScreen.hidden = false;

      startFalling();
    }, 460);
  }

  function startBoot() {
    seedMatrix();
    addTerminalLines();

    const start = performance.now();

    function tick(now) {
      const ratio = Math.min(
        1,
        (now - start) / bootDuration
      );

      const percent = Math.min(
        100,
        Math.max(1, Math.floor(1 + ratio * 99))
      );

      progressFill.style.width = `${percent}%`;
      progressNumber.textContent = `${percent}%`;

      if (ratio < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(showFlower, 180);
      }
    }

    requestAnimationFrame(tick);
  }

  // Второй экран — розовая лилия и падающие слова
  const phrases = [
    "люблю тебя",
    "киця࿕",
    "с нашим новым годом"
  ];

  const pinks = [
    "#ff42b5",
    "#ff78cf",
    "#f725a5",
    "#ff9cda",
    "#e83291",
    "#ff5bc0"
  ];

  let lastPhrase = -1;
  let fallingStarted = false;

  function spawnComet() {
    const item = document.createElement("span");
    const isHeart = Math.random() < 0.34;

    if (isHeart) {
      item.className = "falling heart";
      item.textContent = Math.random() < 0.5 ? "♡" : "♥";
    } else {
      item.className = "falling";

      let index = Math.floor(Math.random() * phrases.length);

      if (index === lastPhrase) {
        index = (index + 1) % phrases.length;
      }

      lastPhrase = index;
      item.textContent = phrases[index];
    }

    let x = Math.random() * 90 + 5;

    if (x > 30 && x < 70 && Math.random() < 0.76) {
      x = Math.random() < 0.5
        ? Math.random() * 23 + 3
        : Math.random() * 23 + 74;
    }

    item.style.setProperty("--x", `${x}%`);

    item.style.setProperty(
      "--tone",
      pinks[Math.floor(Math.random() * pinks.length)]
    );

    item.style.setProperty(
      "--size",
      `${isHeart ? 16 + Math.random() * 13 : 11 + Math.random() * 8}px`
    );

    item.style.setProperty(
      "--duration",
      `${3.6 + Math.random() * 0.8}s`
    );

    item.style.setProperty(
      "--tail",
      `${25 + Math.random() * 48}px`
    );

    item.style.setProperty(
      "--tilt",
      `${-9 + Math.random() * 18}deg`
    );

    item.style.setProperty(
      "--drift",
      `${-35 + Math.random() * 70}px`
    );

    fallLayer.appendChild(item);

    item.addEventListener("animationend", () => {
      item.remove();
    }, { once: true });
  }

  function startFalling() {
    if (fallingStarted) return;

    fallingStarted = true;

    spawnComet();
    setInterval(spawnComet, 260);
  }

  window.addEventListener("resize", () => {
    if (!bootScreen.hidden) {
      seedMatrix();
    }
  });

  // Запускаем анимацию
  startBoot();

})();
