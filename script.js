    );

    item.style.setProperty(
      "--size",
      `${isHeart
        ? 16 + Math.random() * 13
        : 11 + Math.random() * 8}px`
    );

    // Каждое слово падает около 4 секунд
    item.style.setProperty(
      "--duration",
      `${3.6 + Math.random() * .8}s`
    );

    // Светящийся кометный хвост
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

    item.addEventListener(
      "animationend",
      () => item.remove(),
      { once: true }
    );
  }

  function startFalling() {
    spawnComet();

    // Частота появления слов и сердечек
    window.setInterval(spawnComet, 260);
  }

  // Адаптация к изменению размера экрана
  window.addEventListener("resize", () => {
    matrix.replaceChildren();

    if (!bootScreen.hidden) {
      seedMatrix();
    }
  });

  // Запуск проекта
  startBoot();

})();
