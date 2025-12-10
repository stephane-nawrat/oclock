/* ============================================
   OCLOCK - Module Alarm (Reveil)
   ============================================ */

const Alarm = {
  // Liste des alarmes
  alarms: [],

  // Intervalle de verification
  interval: null,

  // References DOM
  listContainer: null,

  /**
   * Genere le HTML
   */
  render() {
    const container = document.createElement("div");
    container.className = "alarm-container";

    // Bouton ajouter
    const addBtn = document.createElement("button");
    addBtn.className = "alarm-add-btn";
    addBtn.textContent = "+ Nouvelle alarme";
    addBtn.addEventListener("click", () => this.showAddForm());
    container.appendChild(addBtn);

    // Formulaire ajout (cache par defaut)
    const form = document.createElement("div");
    form.className = "alarm-form";
    form.style.display = "none";
    form.innerHTML = `
            <input type="time" class="alarm-time-input">
            <button class="alarm-form-btn confirm">OK</button>
            <button class="alarm-form-btn cancel">Annuler</button>
        `;
    container.appendChild(form);

    // Liste des alarmes
    const list = document.createElement("ul");
    list.className = "alarm-list";
    container.appendChild(list);

    return container;
  },

  /**
   * Demarre le module
   */
  start() {
    this.listContainer = document.querySelector(".alarm-list");
    this.form = document.querySelector(".alarm-form");
    this.timeInput = document.querySelector(".alarm-time-input");
    this.addBtn = document.querySelector(".alarm-add-btn");

    // Ecouteurs du formulaire
    document
      .querySelector(".alarm-form-btn.confirm")
      .addEventListener("click", () => this.addAlarm());
    document
      .querySelector(".alarm-form-btn.cancel")
      .addEventListener("click", () => this.hideAddForm());

    // Charger les alarmes
    this.load();
    this.renderList();

    // Verifier chaque seconde
    this.interval = setInterval(() => this.check(), 1000);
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
   * Charge les alarmes depuis localStorage
   */
  load() {
    this.alarms = Storage.get("alarms", []);
  },

  /**
   * Sauvegarde les alarmes
   */
  save() {
    Storage.set("alarms", this.alarms);
  },

  /**
   * Affiche le formulaire d'ajout
   */
  showAddForm() {
    this.addBtn.style.display = "none";
    this.form.style.display = "flex";
    this.timeInput.value = "";
    this.timeInput.focus();
  },

  /**
   * Cache le formulaire d'ajout
   */
  hideAddForm() {
    this.form.style.display = "none";
    this.addBtn.style.display = "block";
  },

  /**
   * Ajoute une alarme
   */
  addAlarm() {
    const time = this.timeInput.value;
    if (!time) return;

    const alarm = {
      id: Date.now(),
      time: time,
      active: true,
    };

    this.alarms.push(alarm);
    this.alarms.sort((a, b) => a.time.localeCompare(b.time));
    this.save();
    this.renderList();
    this.hideAddForm();
  },

  /**
   * Supprime une alarme
   */
  removeAlarm(id) {
    this.alarms = this.alarms.filter((a) => a.id !== id);
    this.save();
    this.renderList();
  },

  /**
   * Toggle ON/OFF
   */
  toggleAlarm(id) {
    const alarm = this.alarms.find((a) => a.id === id);
    if (alarm) {
      alarm.active = !alarm.active;
      this.save();
      this.renderList();
    }
  },

  /**
   * Affiche la liste des alarmes
   */
  renderList() {
    this.listContainer.innerHTML = "";

    if (this.alarms.length === 0) {
      this.listContainer.innerHTML =
        '<li class="alarm-empty">Aucune alarme</li>';
      return;
    }

    this.alarms.forEach((alarm) => {
      const li = document.createElement("li");
      li.className = "alarm-item" + (alarm.active ? "" : " inactive");

      const time = document.createElement("span");
      time.className = "alarm-item-time";
      time.textContent = alarm.time;

      const remaining = document.createElement("span");
      remaining.className = "alarm-item-remaining";
      remaining.textContent = this.getTimeRemaining(alarm.time);

      const toggle = document.createElement("button");
      toggle.className = "alarm-item-toggle";
      toggle.textContent = alarm.active ? "ON" : "OFF";
      toggle.addEventListener("click", () => this.toggleAlarm(alarm.id));

      const remove = document.createElement("button");
      remove.className = "alarm-item-remove";
      remove.textContent = "X";
      remove.addEventListener("click", () => this.removeAlarm(alarm.id));

      li.appendChild(time);
      li.appendChild(remaining);
      li.appendChild(toggle);
      li.appendChild(remove);

      this.listContainer.appendChild(li);
    });
  },

  /**
   * Calcule le temps restant
   */
  getTimeRemaining(timeStr) {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const now = new Date();
    const alarm = new Date();

    alarm.setHours(hours, minutes, 0, 0);

    // Si l'heure est passee, c'est pour demain
    if (alarm <= now) {
      alarm.setDate(alarm.getDate() + 1);
    }

    const diff = alarm - now;
    const diffHours = Math.floor(diff / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (diffHours > 0) {
      return `dans ${diffHours}h ${diffMinutes}min`;
    } else {
      return `dans ${diffMinutes}min`;
    }
  },

  /**
   * Verifie si une alarme doit se declencher
   */
  check() {
    const now = new Date();
    const currentTime =
      now.getHours().toString().padStart(2, "0") +
      ":" +
      now.getMinutes().toString().padStart(2, "0");

    this.alarms.forEach((alarm) => {
      if (
        alarm.active &&
        alarm.time === currentTime &&
        now.getSeconds() === 0
      ) {
        this.trigger(alarm);
      }
    });

    // Mettre a jour les temps restants
    if (this.listContainer) {
      this.renderList();
    }
  },

  /**
   * Declenche une alarme
   */
  trigger(alarm) {
    // Animation sur le body
    document.body.classList.add("alarm-ringing");

    // Retirer apres 5 secondes si pas d'action
    setTimeout(() => {
      document.body.classList.remove("alarm-ringing");
    }, 5000);
  },
};
