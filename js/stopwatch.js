/* ============================================
   OCLOCK - Module Stopwatch (Chronometre)
   ============================================ */

const Stopwatch = {
  // Etats possibles
  STATES: {
    IDLE: "idle",
    RUNNING: "running",
    PAUSED: "paused",
  },

  // Etat actuel
  state: "idle",

  // Temps en millisecondes
  elapsedTime: 0,
  startTimestamp: null,

  // Liste des tours
  laps: [],

  // Intervalle de mise a jour
  interval: null,

  // References DOM
  display: null,
  btnMain: null,
  btnSecondary: null,
  lapsList: null,

  /**
   * Genere le HTML du chronometre
   */
  render() {
    const container = document.createElement("div");
    container.className = "stopwatch-container";

    // Affichage du temps
    const display = document.createElement("div");
    display.className = "stopwatch-display";
    display.textContent = "00:00.00";
    container.appendChild(display);

    // Boutons
    const buttons = document.createElement("div");
    buttons.className = "stopwatch-buttons";

    const btnMain = document.createElement("button");
    btnMain.className = "stopwatch-btn main";
    btnMain.textContent = "Start";
    btnMain.addEventListener("click", () => this.onMainClick());
    buttons.appendChild(btnMain);

    const btnSecondary = document.createElement("button");
    btnSecondary.className = "stopwatch-btn secondary";
    btnSecondary.textContent = "";
    btnSecondary.style.display = "none";
    btnSecondary.addEventListener("click", () => this.onSecondaryClick());
    buttons.appendChild(btnSecondary);

    container.appendChild(buttons);

    // Liste des tours
    const lapsList = document.createElement("ul");
    lapsList.className = "stopwatch-laps";
    container.appendChild(lapsList);

    return container;
  },

  /**
   * Demarre le module
   */
  start() {
    this.display = document.querySelector(".stopwatch-display");
    this.btnMain = document.querySelector(".stopwatch-btn.main");
    this.btnSecondary = document.querySelector(".stopwatch-btn.secondary");
    this.lapsList = document.querySelector(".stopwatch-laps");
  },

  /**
   * Arrete le module
   */
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  },

  /**
   * Clic sur le bouton principal
   */
  onMainClick() {
    switch (this.state) {
      case this.STATES.IDLE:
        this.startTimer();
        break;
      case this.STATES.RUNNING:
        this.pauseTimer();
        break;
      case this.STATES.PAUSED:
        this.resumeTimer();
        break;
    }
  },

  /**
   * Clic sur le bouton secondaire
   */
  onSecondaryClick() {
    switch (this.state) {
      case this.STATES.RUNNING:
        this.recordLap();
        break;
      case this.STATES.PAUSED:
        this.resetTimer();
        break;
    }
  },

  /**
   * Demarre le chronometre
   */
  startTimer() {
    this.state = this.STATES.RUNNING;
    this.startTimestamp = Date.now();
    this.interval = setInterval(() => this.update(), 10);
    this.updateButtons();
  },

  /**
   * Met en pause
   */
  pauseTimer() {
    this.state = this.STATES.PAUSED;
    this.elapsedTime += Date.now() - this.startTimestamp;
    clearInterval(this.interval);
    this.interval = null;
    this.updateButtons();
  },

  /**
   * Reprend apres pause
   */
  resumeTimer() {
    this.state = this.STATES.RUNNING;
    this.startTimestamp = Date.now();
    this.interval = setInterval(() => this.update(), 10);
    this.updateButtons();
  },

  /**
   * Reinitialise
   */
  resetTimer() {
    this.state = this.STATES.IDLE;
    this.elapsedTime = 0;
    this.startTimestamp = null;
    this.laps = [];
    this.display.textContent = "00:00.00";
    this.lapsList.innerHTML = "";
    this.updateButtons();
  },

  /**
   * Enregistre un tour
   */
  recordLap() {
    const currentTime = this.elapsedTime + (Date.now() - this.startTimestamp);
    this.laps.push(currentTime);

    const li = document.createElement("li");
    li.textContent = `Tour ${this.laps.length} : ${this.formatTime(
      currentTime
    )}`;
    this.lapsList.insertBefore(li, this.lapsList.firstChild);
  },

  /**
   * Met a jour l'affichage
   */
  update() {
    const currentTime = this.elapsedTime + (Date.now() - this.startTimestamp);
    this.display.textContent = this.formatTime(currentTime);
  },

  /**
   * Met a jour les boutons selon l'etat
   */
  updateButtons() {
    switch (this.state) {
      case this.STATES.IDLE:
        this.btnMain.textContent = "Start";
        this.btnSecondary.style.display = "none";
        break;
      case this.STATES.RUNNING:
        this.btnMain.textContent = "Stop";
        this.btnSecondary.textContent = "Tour";
        this.btnSecondary.style.display = "block";
        break;
      case this.STATES.PAUSED:
        this.btnMain.textContent = "Resume";
        this.btnSecondary.textContent = "Reset";
        this.btnSecondary.style.display = "block";
        break;
    }
  },

  /**
   * Formate le temps en MM:SS.cc
   */
  formatTime(ms) {
    const totalCentiseconds = Math.floor(ms / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}.${centiseconds.toString().padStart(2, "0")}`;
  },
};
