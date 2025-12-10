<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-Content-Type-Options" content="nosniff" />
    <title>oclock</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <div id="app">
      <main id="view-container">
        <!-- Contenu genere par JavaScript -->
      </main>
      <nav id="nav-bar">
        <button class="nav-btn active" data-view="clock">Horloge</button>
        <button class="nav-btn" data-view="alarm">Alarme</button>
        <button class="nav-btn" data-view="stopwatch">Chrono</button>
        <button class="nav-btn" data-view="timer">Minuteur</button>
      </nav>
    </div>
    <script src="js/app.js" defer></script>
  </body>
</html>
