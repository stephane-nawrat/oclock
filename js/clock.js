/* ============================================
   OCLOCK - Module Clock (Word Clock)
   ============================================ */

const Clock = {
  interval: null,
  cells: null,
  dots: null,

  /**
   * Genere le HTML de la grille avec les points
   */
  render() {
    const container = document.createElement("div");
    container.className = "clock-container";

    const dotsContainer = document.createElement("div");
    dotsContainer.className = "corner-dots";
    for (let i = 0; i < 4; i++) {
      const dot = document.createElement("span");
      dot.className = "dot";
      dotsContainer.appendChild(dot);
    }
    container.appendChild(dotsContainer);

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

    return container;
  },

  /**
   * Demarre l'horloge
   */
  start() {
    this.cells = document.querySelectorAll(".cell");
    this.dots = document.querySelectorAll(".dot");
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
   * Met a jour l'affichage
   */
  update() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    const wordsToLight = this.getWordsForTime(hours, minutes);
    const positionsToLight = this.getPositions(wordsToLight);

    this.cells.forEach((cell) => cell.classList.remove("on"));
    positionsToLight.forEach(([row, col]) => {
      const cell = document.querySelector(
        `.cell[data-row="${row}"][data-col="${col}"]`
      );
      if (cell) cell.classList.add("on");
    });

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
  },

  /**
   * Convertit une heure en liste de mots
   */
  getWordsForTime(hours, minutes) {
    const words = ["IL", "EST"];

    // IMPORTANT : floor et non round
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
