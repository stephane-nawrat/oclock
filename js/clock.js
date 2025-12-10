/* ============================================
   OCLOCK - Module Clock (Word Clock)
   ============================================ */

const Clock = {
  // Reference a l'intervalle de mise a jour
  interval: null,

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
    // TODO: logique d'illumination
    console.log("[Clock] update", new Date().toLocaleTimeString());
  },
};
