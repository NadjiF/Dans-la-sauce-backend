/**
 * commentaire controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::commentaire.commentaire', ({ strapi }) => ({
  async create(ctx) {
    console.log("🚀 DÉBUT DU CONTROLEUR CUSTOM");

    // 1. Vérif utilisateur
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("Non connecté");

    // 2. Vérif données reçues
    // On loggue ce qu'on reçoit pour être sûr
    console.log("📦 Données reçues du front :", ctx.request.body.data);
    
    const { contenu, recette } = ctx.request.body.data;

    try {
      console.log("⚙️ Tentative de création avec Entity Service...");

      // 3. CRÉATION VIA ENTITY SERVICE (Méthode plus stable)
      const newComment = await strapi.entityService.create('api::commentaire.commentaire', {
        data: {
          contenu: contenu,
          // On passe le DocumentID de la recette
          recette: recette, 
          // On passe le DocumentID de l'utilisateur
          users_permissions_user: user.documentId, 
          // On force la publication
          publishedAt: new Date(), 
        },
      });

      console.log("✅ SUCCÈS : Commentaire créé en base ! ID:", newComment.id);
      
      // On retourne le résultat au format attendu par Strapi
      return { data: newComment };

    } catch (error) {
      // Si ça plante, on veut voir TOUT le détail
      console.error("💥 ERREUR FATALE :", error);
      ctx.internalServerError("Erreur lors de l'enregistrement en base");
    }
  },
}));