
<!DOCTYPE html>
<html lang="ar">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Desert Race 3D</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="game">
    <div id="hud">
      <div class="panel">
        <div>السرعة</div>
        <strong><span id="speed">0</span> KM/H</strong>
      </div>
      <div class="panel">
        <div>المسافة</div>
        <strong><span id="distance">0</span> M</strong>
      </div>
    </div>

    <div id="message">DESERT RACE 3D</div>

    <div id="controls">
      <button id="left" aria-label="يسار">◀</button>
      <button id="right" aria-label="يمين">▶</button>
    </div>

    <div id="help">استخدم الأسهم أو A و D للتحكم</div>
  </div>

  <script type="module" src="game.js"></script>
</body>
</html>
