/**
 * MODULE: RUP_PROGRESSION_ENGINE
 * Rôle : Gère les 10 niveaux de sécurité et la montée en puissance exponentielle.
 */

// Définition complète des 10 niveaux pour éviter les erreurs d'index undefined
const RUP_LEVELS_CONFIG = {
    0: { min_points: 0,     guaranteed_rup: 0,    label: "INITIATION" },
    1: { min_points: 750,   guaranteed_rup: 750,  label: "SEUIL_SURVIE" },
    2: { min_points: 1500,  guaranteed_rup: 1200, label: "SEUIL_PAUVRETE" },
    3: { min_points: 2500,  guaranteed_rup: 1800, label: "AUTONOMIE" },
    4: { min_points: 5000,  guaranteed_rup: 2200, label: "STABILITÉ" },      // Niveau initial Mickael
    5: { min_points: 10000, guaranteed_rup: 2800, label: "CROISSANCE" },
    6: { min_points: 15000, guaranteed_rup: 3500, label: "MAÎTRISE" },
    7: { min_points: 25000, guaranteed_rup: 4500, label: "EXPERTISE" },
    8: { min_points: 35000, guaranteed_rup: 5500, label: "STRATÉGIE" },
    9: { min_points: 45000, guaranteed_rup: 6500, label: "GOUVERNANCE" },
    10: { min_points: 50000, guaranteed_rup: 7500, label: "EXCELLENCE" }
};

// On attache l'objet à window pour la compatibilité avec citoyen.js et le noyau
window.ProgressionManager = {
    /**
     * Calcule si l'utilisateur monte de niveau.
     * Applique le "Safety Lock" : le niveau ne peut que monter.
     */
    updateLevel(currentState) {
        if (!currentState || !currentState.USER_CVNU) return currentState;

        const points = currentState.USER_CVNU.value_points;
        let newLevel = currentState.USER_CVNU.level;

        // Parcours de la config pour vérifier la montée de niveau
        for (const [lvl, config] of Object.entries(RUP_LEVELS_CONFIG)) {
            const levelNum = parseInt(lvl);
            if (points >= config.min_points && levelNum > newLevel) {
                newLevel = levelNum;
                console.log(`🆙 LEVEL UP: Niveau ${newLevel} atteint (${config.label}).`);
            }
        }
        
        // Sécurisation : Si le niveau calculé n'existe pas dans la config, on reste au niveau actuel
        if (RUP_LEVELS_CONFIG[newLevel]) {
            currentState.USER_CVNU.level = newLevel;
            currentState.USER_CVNU.guaranteed_income = RUP_LEVELS_CONFIG[newLevel].guaranteed_rup;
        } else {
            console.error(`Erreur : Niveau ${newLevel} non configuré.`);
            // Fallback sur le niveau 1 par sécurité
            currentState.USER_CVNU.guaranteed_income = RUP_LEVELS_CONFIG[1].guaranteed_rup;
        }
        
        return currentState;
    }
};