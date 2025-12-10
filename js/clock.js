/* ============================================
   OCLOCK - Module Clock (Word Clock)
   ============================================ */

const Clock = {
  interval: null,
  cells: null,
  dots: null,
  grid: null,

  // Mode actuel : 'words' ou 'seconds'
  mode: "words",

  // Patterns des chiffres 0-9 (positions relatives sur 10 lignes x 5 colonnes)
  digitPatterns: {
    0: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 0],
      [1, 4],
      [2, 0],
      [2, 4],
      [3, 0],
      [3, 4],
      [4, 0],
      [4, 4],
      [5, 0],
      [5, 4],
      [6, 0],
      [6, 4],
      [7, 0],
      [7, 4],
      [8, 0],
      [8, 4],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
    1: [
      [0, 2],
      [1, 2],
      [2, 2],
      [3, 2],
      [4, 2],
      [5, 2],
      [6, 2],
      [7, 2],
      [8, 2],
      [9, 2],
    ],
    2: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 1],
      [4, 2],
      [4, 3],
      [5, 0],
      [6, 0],
      [7, 0],
      [8, 0],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
    3: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 1],
      [4, 2],
      [4, 3],
      [5, 4],
      [6, 4],
      [7, 4],
      [8, 4],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
    4: [
      [0, 0],
      [0, 4],
      [1, 0],
      [1, 4],
      [2, 0],
      [2, 4],
      [3, 0],
      [3, 4],
      [4, 1],
      [4, 2],
      [4, 3],
      [4, 4],
      [5, 4],
      [6, 4],
      [7, 4],
      [8, 4],
      [9, 4],
    ],
    5: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 1],
      [4, 2],
      [4, 3],
      [5, 4],
      [6, 4],
      [7, 4],
      [8, 4],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
    6: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 1],
      [4, 2],
      [4, 3],
      [5, 0],
      [5, 4],
      [6, 0],
      [6, 4],
      [7, 0],
      [7, 4],
      [8, 0],
      [8, 4],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
    7: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 4],
      [5, 4],
      [6, 4],
      [7, 4],
      [8, 4],
      [9, 4],
    ],
    8: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 0],
      [1, 4],
      [2, 0],
      [2, 4],
      [3, 0],
      [3, 4],
      [4, 1],
      [4, 2],
      [4, 3],
      [5, 0],
      [5, 4],
      [6, 0],
      [6, 4],
      [7, 0],
      [7, 4],
      [8, 0],
      [8, 4],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
    9: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 0],
      [1, 4],
      [2, 0],
      [2, 4],
      [3, 0],
      [3, 4],
      [4, 1],
      [4, 2],
      [4, 3],
      [4, 4],
      [5, 4],
      [6, 4],
      [7, 4],
      [8, 4],
      [9, 1],
      [9, 2],
      [9, 3],
    ],
  },

  /**
   * Genere le HTML de la grille avec les points
   */
  render() {
    const container = document.createElement("div");
    container.className = "clock-container";

    // Points des coins
    const dotsContainer = document.createElement("div");
    dotsContainer.className = "corner-dots";
    for (let i = 0; i < 4; i++) {
      const dot = document.createElement("span");
      dot.className = "dot";
      dotsContainer.appendChild(dot);
    }
    container.appendChild(dotsContainer);

    // Grille de lettres
    const grid = document.createElement("div");
    grid.className = "grid";

    LANG_FR.grid.forEach((row, rowIndex) => {
      row.forEach((letter, colIndex) => {
        const cell = document.createElement("span");
        cell.className = "cell";
        cell.textContent = letter;
        cell.dataset.row = rowIndex;
        cell.dataset.col = colIndex;
        grid.appendChild(cell);
      });
    });
    container.appendChild(grid);

    // Toggle au clic
    container.addEventListener("click", () => this.toggleMode());

    return container;
  },

  /**
   * Demarre l'horloge
   */
  start() {
    this.cells = document.querySelectorAll(".cell");
    this.dots = document.querySelectorAll(".dot");
    this.grid = document.querySelector(".grid");
    this.mode = "words";
    this.update();
    this.interval = setInterval(() => this.update(), 1000);
  },

  /**
   * Arrete l'horloge
   */
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  },

  /**
   * Bascule entre mode mots et mode secondes
   */
  toggleMode() {
    this.mode = this.mode === "words" ? "seconds" : "words";
    this.update();
  },

  /**
   * Met a jour l'affichage
   */
  update() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Mise a jour des points (toujours visibles)
    const roundedMinutes = Math.floor(minutes / 5) * 5;
    const usesMoins = roundedMinutes > 30;
    const extraMinutes = minutes % 5;

    const dotsCount = usesMoins
      ? extraMinutes === 0
        ? 0
        : 5 - extraMinutes
      : extraMinutes;

    this.dots.forEach((dot, index) => {
      dot.classList.toggle("on", index < dotsCount);
    });

    // Eteindre toutes les cellules
    this.cells.forEach((cell) => cell.classList.remove("on"));

    if (this.mode === "words") {
      // Mode mots : illuminer les lettres
      const wordsToLight = this.getWordsForTime(hours, minutes);
      const positionsToLight = this.getPositions(wordsToLight);

      positionsToLight.forEach(([row, col]) => {
        const cell = document.querySelector(
          `.cell[data-row="${row}"][data-col="${col}"]`
        );
        if (cell) cell.classList.add("on");
      });
    } else {
      // Mode secondes : afficher les chiffres dans la grille
      const tensDigit = Math.floor(seconds / 10);
      const unitsDigit = seconds % 10;

      // Chiffre des dizaines (colonnes 0-4)
      this.lightDigit(tensDigit, 0);

      // Chiffre des unites (colonnes 6-10)
      this.lightDigit(unitsDigit, 6);
    }
  },

  /**
   * Illumine un chiffre a une position donnee
   * @param {number} digit - Chiffre 0-9
   * @param {number} colOffset - Decalage de colonne (0 pour gauche, 6 pour droite)
   */
  lightDigit(digit, colOffset) {
    const pattern = this.digitPatterns[digit];

    pattern.forEach(([row, col]) => {
      const actualCol = col + colOffset;
      const cell = document.querySelector(
        `.cell[data-row="${row}"][data-col="${actualCol}"]`
      );
      if (cell) cell.classList.add("on");
    });
  },

  /**
   * Convertit une heure en liste de mots
   */
  getWordsForTime(hours, minutes) {
    const words = ["IL", "EST"];

    const roundedMinutes = Math.floor(minutes / 5) * 5;
    const usesMoins = roundedMinutes > 30;

    let displayHour = hours % 12;
    if (usesMoins) {
      displayHour = (displayHour + 1) % 12;
    }

    if ((hours === 0 || hours === 24) && !usesMoins) {
      displayHour = 0;
    }
    if (hours === 12 && !usesMoins) {
      displayHour = 12;
    }

    words.push(LANG_FR.hourToWord[displayHour]);

    if (displayHour !== 0 && displayHour !== 12) {
      words.push(displayHour === 1 ? "HEURE" : "HEURES");
    }

    if (roundedMinutes === 0) {
      // Heure pile
    } else if (usesMoins) {
      words.push("MOINS");
      this.addMinuteWords(words, 60 - roundedMinutes);
    } else {
      this.addMinuteWords(words, roundedMinutes);
    }

    return words;
  },

  /**
   * Ajoute les mots pour les minutes
   */
  addMinuteWords(words, minutes) {
    switch (minutes) {
      case 5:
        words.push("CINQ_M");
        break;
      case 10:
        words.push("DIX_M");
        break;
      case 15:
        words.push("LE", "QUART");
        break;
      case 20:
        words.push("VINGT");
        break;
      case 25:
        words.push("VINGT_CINQ");
        break;
      case 30:
        words.push("ET", "DEMIE");
        break;
    }
  },

  /**
   * Convertit une liste de mots en positions
   */
  getPositions(words) {
    const positions = [];
    words.forEach((word) => {
      if (LANG_FR.words[word]) {
        positions.push(...LANG_FR.words[word]);
      }
    });
    return positions;
  },
};
