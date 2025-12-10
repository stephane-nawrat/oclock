/* ============================================
   OCLOCK - Module Clock (Word Clock)
   ============================================ */

const Clock = {
  // Reference a l'intervalle de mise a jour
  interval: null,

  // Reference aux cellules de la grille
  cells: null,

  /**
   * Genere le HTML de la grille
   */
  render() {
    const grid = document.createElement("div");
    grid.className = "grid";

    // Parcourir chaque ligne et colonne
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

    return grid;
  },

  /**
   * Demarre l'horloge
   */
  start() {
    // Mettre en cache les cellules
    this.cells = document.querySelectorAll(".cell");

    // Premiere mise a jour immediate
    this.update();

    // Mise a jour chaque seconde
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

    // Obtenir les mots a illuminer
    const wordsToLight = this.getWordsForTime(hours, minutes);

    // Obtenir toutes les positions a illuminer
    const positionsToLight = this.getPositions(wordsToLight);

    // Eteindre toutes les cellules
    this.cells.forEach((cell) => cell.classList.remove("on"));

    // Allumer les cellules correspondantes
    positionsToLight.forEach(([row, col]) => {
      const cell = document.querySelector(
        `.cell[data-row="${row}"][data-col="${col}"]`
      );
      if (cell) cell.classList.add("on");
    });
  },

  /**
   * Convertit une heure en liste de mots
   */
  getWordsForTime(hours, minutes) {
    const words = ["IL", "EST"];

    // Arrondir aux 5 minutes
    const roundedMinutes = Math.round(minutes / 5) * 5;

    // Determiner si on utilise MOINS (apres 30 minutes)
    const usesMoins = roundedMinutes > 30;

    // Calculer l'heure a afficher
    let displayHour = hours % 12;
    if (usesMoins) {
      displayHour = (displayHour + 1) % 12;
    }

    // Gerer minuit (0h et 24h)
    if ((hours === 0 || hours === 24) && !usesMoins) {
      displayHour = 0;
    }
    // Gerer midi
    if (hours === 12 && !usesMoins) {
      displayHour = 12;
    }

    // Ajouter l'heure
    words.push(LANG_FR.hourToWord[displayHour]);

    // Ajouter HEURE/HEURES (sauf MIDI et MINUIT)
    if (displayHour !== 0 && displayHour !== 12) {
      words.push(displayHour === 1 ? "HEURE" : "HEURES");
    }

    // Ajouter les minutes
    if (roundedMinutes === 0) {
      // Heure pile, rien a ajouter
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
