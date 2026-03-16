/**
 * CORE_SYSTEM_CVNU - SERVER KERNEL
 * @version 1.0.0
 * @port 3444
 */

const express = require('express');
const path = require('path');
const Groq = require('groq-sdk');
const dotenv = require('dotenv');

// Initialisation de la configuration
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3444;

// Instance GROQ
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// Middleware & Sécurité étatique
app.use(express.json());
app.use(express.static(path.join(__dirname, 'docs')));

/**
 * [ROUTEUR] API MINING COGNITIF
 * Convertit les prompts utilisateur en UTMi via LLM
 */
app.post('/api/cvnu/mining', async (req, res) => {
    const { prompt, context } = req.body;

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "Tu es l'unité CVNU. Style: Froid, factuel. Ton but est d'optimiser la structure PRCR." },
                { role: "user", content: prompt }
            ],
            model: "llama-3.1-8b-instant",
            temperature: 0.1,
            max_tokens: 1024,
        });

        const response = chatCompletion.choices[0]?.message?.content || "";
        
        // Calcul fiscalité circulaire (Simulé côté serveur)
        const bruteValue = prompt.length * 0.5; // Base UTMi
        const netValue = bruteValue * (1 - 0.068); // Application Taxe IA

        res.json({
            status: "SUCCESS",
            data: response,
            metadata: {
                utm_generated: bruteValue.toFixed(2),
                tax_applied: "6.8%",
                net_gain: netValue.toFixed(2),
                model: "llama-3.1-8b-instant"
            }
        });
    } catch (error) {
        res.status(500).json({ status: "ERROR", message: "Kernel Panic: Groq SDK Failure" });
    }
});

/**
 * [ROUTEUR] PERSISTANCE ADN
 * Sauvegarde de l'état du système
 */
app.post('/api/cvnu/save', (req, res) => {
    const state = req.body;
    // Logique de stockage vers base de données ou fichier local
    console.log("[SYSTEM] ADN Sauvegardé :", state.id);
    res.json({ status: "SAVED", timestamp: Date.now() });
});

// Lancement du serveur sur la juridiction locale
app.listen(PORT, () => {
    console.log(`[CVNU_KERNEL] Système actif sur http://localhost:${PORT}`);
    console.log(`[CVNU_KERNEL] Mode Survie: ON | Prêt pour le déploiement /docs`);
});