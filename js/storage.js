/* ============================================
   OCLOCK - Module Storage (localStorage)
   ============================================ */

const Storage = {
  PREFIX: "oclock_",

  /**
   * Sauvegarde une valeur
   */
  set(key, value) {
    try {
      localStorage.setItem(this.PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error("[Storage] Erreur sauvegarde:", e);
      return false;
    }
  },

  /**
   * Recupere une valeur
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.PREFIX + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error("[Storage] Erreur lecture:", e);
      return defaultValue;
    }
  },

  /**
   * Supprime une valeur
   */
  remove(key) {
    localStorage.removeItem(this.PREFIX + key);
  },
};
