/* ============================================
   OCLOCK - Module Moon (Phases lunaires)
   ============================================ */

const Moon = {
  LUNAR_CYCLE: 29.53,
  PRISM_COUNT: 14,
  REFERENCE_NEW_MOON: new Date("2025-11-19T06:00:00Z"),

  prisms: null,
  phaseText: null,
  ageText: null,
  illuminationText: null,

  render() {
    const container = document.createElement("div");
    container.className = "moon-container";

    const frame = document.createElement("div");
    frame.className = "moon-frame";

    const disc = document.createElement("div");
    disc.className = "moon-disc";
    frame.appendChild(disc);

    const prismsContainer = document.createElement("div");
    prismsContainer.className = "moon-prisms";

    for (let i = 0; i < this.PRISM_COUNT; i++) {
      const prism = document.createElement("div");
      prism.className = "moon-prism closed";
      prismsContainer.appendChild(prism);
    }

    frame.appendChild(prismsContainer);
    container.appendChild(frame);

    const info = document.createElement("div");
    info.className = "moon-info";

    const phaseText = document.createElement("div");
    phaseText.className = "moon-phase-text";
    info.appendChild(phaseText);

    const details = document.createElement("div");
    details.className = "moon-details";

    const ageText = document.createElement("span");
    ageText.className = "moon-age";
    details.appendChild(ageText);

    const illuminationText = document.createElement("span");
    illuminationText.className = "moon-illumination";
    details.appendChild(illuminationText);

    info.appendChild(details);
    container.appendChild(info);

    return container;
  },

  start() {
    this.prisms = document.querySelectorAll(".moon-prism");
    this.phaseText = document.querySelector(".moon-phase-text");
    this.ageText = document.querySelector(".moon-age");
    this.illuminationText = document.querySelector(".moon-illumination");
    this.update();
  },

  stop() {},

  getMoonAge() {
    const now = new Date();
    const diffMs = now - this.REFERENCE_NEW_MOON;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays % this.LUNAR_CYCLE;
  },

  getIllumination() {
    const age = this.getMoonAge();
    const illumination =
      (1 - Math.cos((age / this.LUNAR_CYCLE) * 2 * Math.PI)) / 2;
    return Math.round(illumination * 100);
  },

  getOpenPrisms() {
    const illumination = this.getIllumination();
    return Math.round((illumination / 100) * this.PRISM_COUNT);
  },

  getPhaseName() {
    const age = this.getMoonAge();
    const q = this.LUNAR_CYCLE / 4;

    if (age < 1.85) return "Nouvelle lune";
    if (age < q) return "Premier croissant";
    if (age < q + 1.85) return "Premier quartier";
    if (age < q * 2) return "Lune gibbeuse croissante";
    if (age < q * 2 + 1.85) return "Pleine lune";
    if (age < q * 3) return "Lune gibbeuse decroissante";
    if (age < q * 3 + 1.85) return "Dernier quartier";
    if (age < this.LUNAR_CYCLE) return "Dernier croissant";
    return "Nouvelle lune";
  },

  update() {
    const age = this.getMoonAge();
    const illumination = this.getIllumination();
    const openCount = this.getOpenPrisms();
    const isWaxing = age <= this.LUNAR_CYCLE / 2;

    this.prisms.forEach((prism, index) => {
      let isOpen;
      if (isWaxing) {
        // Croissante : ouvrir de DROITE a GAUCHE
        isOpen = this.PRISM_COUNT - 1 - index < openCount;
      } else {
        // Decroissante : ouvrir de GAUCHE a DROITE
        isOpen = index < openCount;
      }
      prism.classList.toggle("closed", !isOpen);
    });

    this.phaseText.textContent = this.getPhaseName();
    this.ageText.textContent = `Age : ${age.toFixed(1)} jours`;
    this.illuminationText.textContent = `Illumination : ${illumination}%`;
  },
};
