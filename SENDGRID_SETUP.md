# 📧 Configuration SendGrid - Guide Complet

## ✅ Étapes Complétées

### 1. ✓ Clé API configurée
- Fichier `.env.local` créé avec votre clé SendGrid
- Variable: `SENDGRID_API_KEY=SG.1DpI88vbQSm5up6I0BSc-Q...`

### 2. ✓ Route API créée
- Fichier: `src/app/api/contact/route.ts`
- Gère l'envoi d'emails sans Web3Forms
- Envoie 2 emails: Un à votre inbox + Confirmation au visiteur

### 3. ✓ Formulaire Contact mis à jour
- Remplacé Web3Forms par appel API local
- Messages directs à `akram@tbolba.com`
- Message de confirmation amélioré

---

## ⚠️ Étape Manquante : Installation des Dépendances

En raison d'une restriction de politique PowerShell, l'installation automatique n'a pas pu être exécutée.

### Solution : Installez manuellement

**Option 1 : Utiliser VS Code Terminal**
1. Dans VS Code, ouvrez le Terminal intégré (`Ctrl + ~`)
2. Exécutez: `npm install`
3. Attendez jusqu'à ce que tous les paquets soient installés (incluant `@sendgrid/mail`)

**Option 2 : Utiliser CMD (Command Prompt)**
1. Ouvrez `cmd.exe` (pas PowerShell)
2. Navigez: `cd c:\portfolio\akram portfolio`
3. Lancez: `npm install`

**Option 3 : Utiliser le Terminal Git Bash**
1. Ouvrez Git Bash
2. Navigez: `cd c:/portfolio/akram\ portfolio`
3. Lancez: `npm install`

---

## 🔐 Configuration SendGrid - Étapes Finales

Après l'installation des dépendances, il faut vérifier un dernier détail important :

### Vérifier le Sender Authentifié

SendGrid demande une **adresse email vérifiée** pour l'envoi. Actuellement, le code utilise:
- `from: "noreply@tbolba.com"`

**Vous devez l'une de ces options:**

**A) Vérifier une adresse email (Recommandé)**
1. Allez sur https://app.sendgrid.com/
2. Settings > Sender Authentication
3. Cliquez "Verify a Single Sender"
4. Ajoutez l'email: `noreply@tbolba.com`
5. Confirmez le lien de vérification reçu par email

**B) Utiliser votre domaine (Plus professionnel)**
1. Dans Sender Authentication
2. Cliquez "Authenticate Your Domain"
3. Suivez les instructions pour ajouter les enregistrements DNS
4. Puis mettez à jour le code: `from: "contact@tbolba.com"`

---

## 📧 Tester le Formulaire

Après `npm install`, testez:

1. Lancez le serveur: `npm run dev`
2. Allez à `http://localhost:3000#contact`
3. Remplissez et soumettez le formulaire
4. Vous devriez recevoir 2 emails:
   - ✅ Email dans `akram@tbolba.com` (le message)
   - ✅ Confirmation envoyée au visiteur

---

## 🚀 Déploiement en Production

Quand vous déployez sur Vercel/Netlify:

1. Allez dans les **Variables d'environnement** du projet
2. Ajoutez (sans exposer la clé dans le code !):
   ```
   SENDGRID_API_KEY = <votre_clé_SendGrid>
   ```
3. Redéployez

---

## ❓ Troubleshooting

**Erreur: "Invalid from email address"**
- Vous n'avez pas vérifié l'adresse email. Allez vérifier dans SendGrid.

**Erreur: "Invalid access"**
- La clé API dans `.env.local` est incorrecte ou expirée.

**Les emails n'arrivent pas**
- Vérifiez le spam/junk folder
- Vérifiez le dashboard SendGrid pour les bounces/échecs

**Localhost fonctionne, mais pas en production**
- Assurez-vous que la clé API est bien définie dans les secrets du hébergeur

---

## 📋 Fichiers Modifiés

- ✅ `.env.local` - Créé avec clé API
- ✅ `src/app/api/contact/route.ts` - Créé (nouvelle route)
- ✅ `src/app/contact/page.tsx` - Mis à jour
- ✅ `package.json` - Ajout de @sendgrid/mail

---

## 🎯 Ordre des Actions

1. **Maintenant:** Installer dépendances (`npm install`)
2. **Ensuite:** Vérifier adresse email dans SendGrid
3. **Puis:** Tester localement (`npm run dev`)
4. **Enfin:** Déployer avec variables d'environnement

---

**C'est tout! Une fois l'installation terminée, votre formulaire de contact enverra directement à akram@tbolba.com sans passer par un service tiers.** 🎉
