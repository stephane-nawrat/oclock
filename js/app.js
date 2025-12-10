/* ============================================
   OCLOCK - Application principale (routeur SPA)
   ============================================ */

const App = {
  // Vue actuelle
  currentView: null,

  // Cache des elements DOM
  elements: {
    viewContainer: null,
    navButtons: null,
  },

  /**
   * Initialisation au chargement
   */
  init() {
    // Mettre en cache les references DOM
    this.elements.viewContainer = document.getElementById("view-container");
    this.elements.navButtons = document.querySelectorAll(".nav-btn");

    // Ecouter les clics sur la navigation
    this.elements.navButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.navigateTo(e.currentTarget.dataset.view);
      });
    });

    // Afficher la vue par defaut
    this.navigateTo("clock");
  },

  /**
   * Navigation vers une vue
   */
  navigateTo(viewName) {
    // Eviter de recharger la meme vue
    if (viewName === this.currentView) return;

    // Arreter le module precedent si necessaire
    if (this.currentView === "clock") {
      Clock.stop();
    }

    this.currentView = viewName;
    this.updateNavButtons(viewName);
    this.renderView(viewName);
  },

  /**
   * Met a jour l'etat actif des boutons
   */
  updateNavButtons(activeView) {
    this.elements.navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === activeView);
    });
  },

  /**
   * Affiche le contenu d'une vue
   */
  renderView(viewName) {
    // Vider le conteneur
    this.elements.viewContainer.innerHTML = "";

    if (viewName === "clock") {
      // Afficher la grille et demarrer l'horloge
      this.elements.viewContainer.appendChild(Clock.render());
      Clock.start();
    } else {
      // Placeholder pour les autres vues
      const titles = {
        alarm: "Alarme",
        stopwatch: "Chronometre",
        timer: "Minuteur",
      };
      this.elements.viewContainer.innerHTML = `
                <div class="placeholder">
                    <h1>${titles[viewName]}</h1>
                </div>
            `;
    }
  },
};

// Demarrage
document.addEventListener("DOMContentLoaded", () => App.init());
