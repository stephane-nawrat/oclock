/* ============================================
   OCLOCK - Module Timer (Minuteur)
   ============================================ */

const Timer = {
  // Etats possibles
  STATES: {
    IDLE: "idle",
    RUNNING: "running",
    PAUSED: "paused",
    FINISHED: "finished",
  },

  // Etat actuel
  state: "idle",

  // Temps en secondes
  initialTime: 0,
  remainingTime: 0,

  // Intervalle
  interval: null,

  // References DOM
  inputs: { hours: null, minutes: null, seconds: null },
  display: null,
  btnMain: null,
  btnReset: null,
  inputsContainer: null,

  /**
   * Genere le HTML du minuteur
   */
  render() {
    const container = document.createElement("div");
    container.className = "timer-container";

    // Zone de saisie
    const inputsContainer = document.createElement("div");
    inputsContainer.className = "timer-inputs";

    inputsContainer.appendChild(this.createInputGroup("hours", "H"));
    inputsContainer.appendChild(this.createSeparator());
    inputsContainer.appendChild(this.createInputGroup("minutes", "M"));
    inputsContainer.appendChild(this.createSeparator());
    inputsContainer.appendChild(this.createInputGroup("seconds", "S"));

    container.appendChild(inputsContainer);

    // Affichage decompte (cache au debut)
    const display = document.createElement("div");
    display.className = "timer-display";
    display.style.display = "none";
    container.appendChild(display);

    // Boutons
    const buttons = document.createElement("div");
    buttons.className = "timer-buttons";

    const btnMain = document.createElement("button");
    btnMain.className = "timer-btn main";
    btnMain.textContent = "Start";
    btnMain.addEventListener("click", () => this.onMainClick());
    buttons.appendChild(btnMain);

    const btnReset = document.createElement("button");
    btnReset.className = "timer-btn reset";
    btnReset.textContent = "Reset";
    btnReset.style.display = "none";
    btnReset.addEventListener("click", () => this.resetTimer());
    buttons.appendChild(btnReset);

    container.appendChild(buttons);

    return container;
  },

  /**
   * Cree un groupe input (+ valeur -)
   */
  createInputGroup(name, label) {
    const group = document.createElement("div");
    group.className = "timer-input-group";

    const btnUp = document.createElement("button");
    btnUp.className = "timer-input-btn";
    btnUp.textContent = "+";
    btnUp.addEventListener("click", () => this.increment(name));

    const value = document.createElement("span");
    value.className = "timer-input-value";
    value.dataset.name = name;
    value.textContent = "00";

    const btnDown = document.createElement("button");
    btnDown.className = "timer-input-btn";
    btnDown.textContent = "-";
    btnDown.addEventListener("click", () => this.decrement(name));

    group.appendChild(btnUp);
    group.appendChild(value);
    group.appendChild(btnDown);

    return group;
  },

  /**
   * Cree un separateur
   */
  createSeparator() {
    const sep = document.createElement("span");
    sep.className = "timer-separator";
    sep.textContent = ":";
    return sep;
  },

  /**
   * Demarre le module
   */
  start() {
    this.inputs.hours = document.querySelector('[data-name="hours"]');
    this.inputs.minutes = document.querySelector('[data-name="minutes"]');
    this.inputs.seconds = document.querySelector('[data-name="seconds"]');
    this.display = document.querySelector(".timer-display");
    this.btnMain = document.querySelector(".timer-btn.main");
    this.btnReset = document.querySelector(".timer-btn.reset");
    this.inputsContainer = document.querySelector(".timer-inputs");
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
   * Incremente une valeur
   */
  increment(name) {
    if (this.state !== this.STATES.IDLE) return;

    let value = parseInt(this.inputs[name].textContent);
    const max = name === "hours" ? 23 : 59;
    value = value + 1 > max ? 0 : value + 1;
    this.inputs[name].textContent = value.toString().padStart(2, "0");
  },

  /**
   * Decremente une valeur
   */
  decrement(name) {
    if (this.state !== this.STATES.IDLE) return;

    let value = parseInt(this.inputs[name].textContent);
    const max = name === "hours" ? 23 : 59;
    value = value - 1 < 0 ? max : value - 1;
    this.inputs[name].textContent = value.toString().padStart(2, "0");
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
      case this.STATES.FINISHED:
        this.resetTimer();
        break;
    }
  },

  /**
   * Demarre le minuteur
   */
  startTimer() {
    const h = parseInt(this.inputs.hours.textContent);
    const m = parseInt(this.inputs.minutes.textContent);
    const s = parseInt(this.inputs.seconds.textContent);

    this.initialTime = h * 3600 + m * 60 + s;

    if (this.initialTime === 0) return;

    this.remainingTime = this.initialTime;
    this.state = this.STATES.RUNNING;

    this.inputsContainer.style.display = "none";
    this.display.style.display = "block";
    this.updateDisplay();

    this.interval = setInterval(() => this.tick(), 1000);
    this.updateButtons();
  },

  /**
   * Met en pause
   */
  pauseTimer() {
    this.state = this.STATES.PAUSED;
    clearInterval(this.interval);
    this.interval = null;
    this.updateButtons();
  },

  /**
   * Reprend apres pause
   */
  resumeTimer() {
    this.state = this.STATES.RUNNING;
    this.interval = setInterval(() => this.tick(), 1000);
    this.updateButtons();
  },

  /**
   * Reinitialise
   */
  resetTimer() {
    this.state = this.STATES.IDLE;
    this.remainingTime = 0;
    clearInterval(this.interval);
    this.interval = null;

    this.inputsContainer.style.display = "flex";
    this.display.style.display = "none";
    this.display.classList.remove("alert");

    this.updateButtons();
  },

  /**
   * Tick chaque seconde
   */
  tick() {
    this.remainingTime--;
    this.updateDisplay();

    if (this.remainingTime <= 0) {
      this.finish();
    }
  },

  /**
   * Fin du decompte
   */
  finish() {
    this.state = this.STATES.FINISHED;
    clearInterval(this.interval);
    this.interval = null;

    this.display.classList.add("alert");
    this.updateButtons();
  },

  /**
   * Met a jour l'affichage
   */
  updateDisplay() {
    const h = Math.floor(this.remainingTime / 3600);
    const m = Math.floor((this.remainingTime % 3600) / 60);
    const s = this.remainingTime % 60;

    this.display.textContent = `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  },

  /**
   * Met a jour les boutons
   */
  updateButtons() {
    switch (this.state) {
      case this.STATES.IDLE:
        this.btnMain.textContent = "Start";
        this.btnReset.style.display = "none";
        break;
      case this.STATES.RUNNING:
        this.btnMain.textContent = "Pause";
        this.btnReset.style.display = "block";
        break;
      case this.STATES.PAUSED:
        this.btnMain.textContent = "Resume";
        this.btnReset.style.display = "block";
        break;
      case this.STATES.FINISHED:
        this.btnMain.textContent = "OK";
        this.btnReset.style.display = "none";
        break;
    }
  },
};
