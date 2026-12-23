# Spécification de sécurité Firestore — HAÏDA VSL

## 1. Invariants de données
1. **Profil utilisateur (`/users/{userId}`)**: Un client ne peut lire, créer ou modifier que son propre profil (`request.auth.uid == userId`). L'énumération (`list`) est réservée à l'administrateur.
2. **Catalogue (`/projects/{projectId}`)**: Lecture publique autorisée pour les visiteurs. Écriture (création, modification, suppression) strictement réservée à l'administrateur vérifié (`haidalamwalogo3@gmail.com` ou `/admins/{uid}`).
3. **Commandes (`/orders/{orderId}`)**:
   - Une commande est strictement rattachée à `request.auth.uid == userId`.
   - Aucun numéro de carte bancaire complet ni CVV n'est stocké (uniquement `paymentMethod`, `paymentLast4`, `paymentRef`).
   - Les horodatages `createdAt` et `updatedAt` sont imposés côté serveur via `request.time`.
   - Seul l'administrateur peut faire évoluer le statut (`confirmed`, `in_production`, `delivered`), ajouter le lien de livraison et la note interne. Un client ne peut qu'annuler une commande `pending`.
4. **Support en direct (`/conversations/{userId}` & `/conversations/{userId}/messages/{messageId}`)**:
   - Isolation stricte par `userId`: seul le client propriétaire ou l'administrateur peut lire ou écrire.
   - Création atomique du message + mise à jour/création du fil parent (`existsAfter`).
   - Les messages sont immuables (`update` et `delete` refusés).
   - Un client ne peut jamais usurper `senderRole: 'admin'`.

## 2. Payloads malveillants bloqués ("Dirty Dozen")
1. Création d'une commande avec `userId` d'un autre utilisateur → bloqué (`incoming().userId == request.auth.uid`).
2. Création d'une commande déjà marquée `status: 'delivered'` → bloqué (`incoming().status == 'pending'`).
3. Ajout d'un champ fantôme `isPaid: true` ou `discount: 100` → bloqué (`keys().hasOnly(...)`).
4. Modification du prix `amount` ou de `orderRef` après création par un client → bloqué (`affectedKeys().hasOnly(['status', 'updatedAt'])`).
5. Tentative de passage de `cancelled` à `confirmed` par un client → bloqué (verrou d'état terminal).
6. Envoi d'un message avec `senderRole: 'admin'` par un client → bloqué.
7. Lecture d'un message appartenant à un autre `userId` → bloqué (`isOwner(userId) || isAdmin()`).
8. Requête `list` sur `/orders` sans filtre `userId` par un non-admin → bloqué (`resource.data.userId == request.auth.uid`).
9. Injection d'un identifiant de document de plus de 128 caractères ou avec caractères spéciaux → bloqué (`isValidId`).
10. Usurpation de l'email administrateur avec `email_verified: false` → bloqué (`isVerifiedEmail()`).
11. Suppression ou édition d'un message envoyé dans le chat → bloqué (`allow update, delete: if false`).
12. Création d'un profil dans `/admins/{uid}` par un client → bloqué (`allow write: if false`).
