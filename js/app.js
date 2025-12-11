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
    if (this.currentView === "stopwatch") {
      Stopwatch.stop();
    }
    if (this.currentView === "timer") {
      Timer.stop();
    }
    if (this.currentView === "alarm") {
      Alarm.stop();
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

  renderView(viewName) {
    // Vider le conteneur
    this.elements.viewContainer.innerHTML = "";

    if (viewName === "clock") {
      this.elements.viewContainer.appendChild(Clock.render());
      Clock.start();
    } else if (viewName === "stopwatch") {
      this.elements.viewContainer.appendChild(Stopwatch.render());
      Stopwatch.start();
    } else if (viewName === "timer") {
      this.elements.viewContainer.appendChild(Timer.render());
      Timer.start();
    } else if (viewName === "alarm") {
      this.elements.viewContainer.appendChild(Alarm.render());
      Alarm.start();
    } else if (viewName === "moon") {
      this.elements.viewContainer.appendChild(Moon.render());
      Moon.start();
    }
  },
};

// Demarrage
document.addEventListener("DOMContentLoaded", () => App.init());
