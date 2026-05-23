const container = document.querySelector('#pixi-container');

async function start() {
  const app = new PIXI.Application();

  await app.init({
    background: 0xffffff,
    height: 360,
    width: 640
  });

  container.appendChild(app.canvas);

  const rectangle = new PIXI.Graphics();
  rectangle.rect(-100, -50, 200, 100).fill(0xff0000);

  app.stage.addChild(rectangle);

  rectangle.x = app.screen.width / 2;
  rectangle.y = app.screen.height / 2;

  app.ticker.add((ticker) => {
    rectangle.rotation += 0.025 * ticker.deltaTime;
  });
}

start().catch((error) => {
  container.textContent = `Ошибка запуска PixiJS: ${error.message}`;
  console.error(error);
});
