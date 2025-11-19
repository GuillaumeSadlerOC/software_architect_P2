# PROJET 2

Le projet **EtuBibliothèque** est une application full-stack moderne, développée en Java (Spring Boot) pour le back-end et Angular pour le front-end.
Son objectif principal est d'assurer l'authentification des agents et de fournir un espace sécurisé pour la gestion des étudiants (opérations CRUD).

## Introduction

**Architecture Docker**

Nous avons mis en place une architecture basée sur la conteneurisation pour garantir l'isolation et la reproductibilité de l'environnement, même entre les phases de développement, de préproduction et de production.

- **Docker Compose** : Il orchestre les trois services principaux : le back-end (`oc-p2-backend`), le front-end (`oc-p2-frontend`), et la base de données (`oc-p2-mysql`). + Le service `e2` qui permet de lancer les tests nécessitante `Cypress`.
- **Traefik (Reverse proxy)**: Il agit comme porte d'entrée unique. Il écoute le port 80 de l'hôte et dirige le trafic vers le bon conteneur en fonction du nom de domaine : `api.oc-p2.localhost` pour le back-end et `oc-p2-frontend.localhost` pour le front-end.
- **Isolation réseau**: Le back-end et la base de Données sont sur un réseau privé (`oc-p2-mysql-network`), assurant que seule l'API peut y accéder. Seul le front-end, le back-end et e2e sont exposés au réseau public via Traefik.

**Architecture back-end**

Le back-end est structuré selon le modèle suivant :

- **Couche 1 - Controller (Exposition)** : 
  - Les classes `UserController` et `EtudiantController` sont les portes d'entrée de l'API. Elles reçoivent les requêtes HTTP, valident les données brutes (grâce aux annotations @Valid sur les DTOs) et renvoient des réponses HTTP (codes 200, 201, 404, etc.).
  - Repertoire : `back-end/src/main/java/com/openclassrooms/etudiant/controller`

- **Couche 2 - Service (Logique Métier)** :
  - Les classes `UserService`, `JwtService` et `EtudiantService` contiennent la logique métier pure (validation des utilisateurs existants, hachage des mots de passe, règles de CRUD etc.). C'est la couche la plus testée (via les tests unitaires Mockito).
  - Repertoire : `back-end/src/main/java/com/openclassrooms/etudiant/service`

- **Couche 3 - Repository (Persistance)** 
  - Les interfaces `EtudiantRepository` et `UserRepository` héritent de `JpaRepository` pour interagir directement avec la base de données MySQL, sans écrire de SQL.
  - Repertoire : `back-end/src/main/java/com/openclassrooms/etudiant/repository`

- **DTO (Data Transfer Object)** :
  - Les objets `EtudiantDTO`, `LoginRequestDTO` et `RegisterDTO` sont utilisés pour les échanges avec le front-end, garantissant que les entités JPA (`User`, `Etudiant`) ne soient jamais exposées à l'extérieur de l'application. Cela renforce la sécurité.
  - Repertoire : `back-end/src/main/java/com/openclassrooms/etudiant/dto`

- **Sécurité et jeton JWT** :
  - **Authentification** : Le login génère un **token jwt** après vérification du mot de passe (via `passwordEncoder.matches`)
    - Repertoire : `back-end/src/main/java/com/openclassrooms/etudiant/service/UserService.java`.
  - **Protection** : Un **filtre d'authentification JWT** intercepte toutes les requêtes vers les routes sécurisées (toutes sauf /login et /register). Il vérifie la signature du token et autorise l'accès. Sans token valide, la requête est rejetée avec un code 401 Unauthorized.
    - Repertoire : `back-end/src/main/java/com/openclassrooms/etudiant/configuration/security/JwtAuthenticationFilter.java`

**Architecture front-end**

Le front-end suit le modèle d'architecture Angular :

- **Composants (Vues & Logique)** : Chaque écran (`LoginComponent`, `EtudiantsListComponent`) est un composant qui gère l'affichage (HTML), le style (CSS) et la logique utilisateur (TypeScript). Nous utilisons les Reactive Forms pour la gestion des formulaires (validation et état).

- **Services (Data Access)** : Les services comme `UserService` et `EtudiantService` centralisent la communication avec le Back-end. Ils utilisent le client HTTP d'Angular pour appeler les routes de l'API.

- **Routing** : Le fichier `app.routes.ts` définit la structure de navigation (par exemple, `/etudiants` affiche la liste).

**La pyramide des tests**

Pour garantir la qualité logicielle, une triple couverture de tests a été mise en place :

1. **Tests unitaires (Jest/Mockito)** : Couvrent plus de 80% du code front-end et back-end. Ils assurent que la logique interne (hachage, mapping, validation de formulaire, etc.) fonctionne en isolation.

2. **Tests d'intégration (JUnit/Testcontainers)** : Simulent des requêtes HTTP réelles (Controller) tout en utilisant une base de données MySQL temporaire (lancée par Testcontainers). Ils garantissent que les couches communiquent bien ensemble.

3. **Tests End-to-End (Cypress)** : Simulent le parcours utilisateur complet dans un navigateur réel (Login, Création d'étudiant, Suppression) en mockant les réponses de l'API. Ils prouvent que l'application est fonctionnelle de bout en bout.

## Rapports de couverture de tests

Conformément aux exigences, voici les rapports attestant d'une couverture supérieure à 80% :

### 1. Back-end (Java/Spring Boot)
* **Outil :** JaCoCo
* **Couverture atteinte :** 84% (Total) / 88% (Services)
* **Accès au rapport :** [Voir le rapport JaCoCo](./back-end/target/site/jacoco/index.html)

### 2. Front-end (Angular)
* **Outil :** Jest / Istanbul
* **Couverture atteinte :** 82.11% (Lines)
* **Accès au rapport :** [Voir le rapport Jest](./front-end/coverage/index.html)

### 3. Tests End-to-End (E2E)
* **Outil :** Cypress
* **Statut :** ✅ Tous les scénarios validés (Login, Création, Suppression)

## Commandes utiles

- **Lancement de la Stack**

  Commande à lancer dans un terminal depuis le repertoire de la stack.

  ```sh
  docker compose up -d
  ```

- **MySQL : Liste des utilisateurs** :
  
  Mot de passe de la base de données : `etudiant_db`

  ```sh
  docker compose exec oc-p2-mysql mysql -u etudiant_db -p etudiant_db -e "USE etudiant_db; SELECT * FROM user;"
  ```

- **MySQL : Liste des étudiants** :

  Mot de passe de la base de données : `etudiant_db`

  ```sh
  docker compose exec oc-p2-mysql mysql -u etudiant_db -p etudiant_db -e "USE etudiant_db; SELECT * FROM etudiant;"
  ```

- **Back-end, API : Création d'un utilisateur via curl** : 

  ```sh
  curl -v -X POST http://api.oc-p2.localhost/api/register -H "Content-Type: application/json" -d '{"login": "Mathieu", "password": "Nebra", "firstName": "Mathieu", "lastName": "Nebra"}'
  ```

- **Back-end, API : Login d'un utilisateur `agent` via curl**
  
  ```sh
  curl -v -X POST http://api.oc-p2.localhost/api/login -H "Content-Type: application/json" -d '{"login": "Mathieu", "password": "Nebra"}'
  ```

- **Back-end, API : Création d'un étudiant (POST)**

  Ne pas oublier de modifier le token

  ```sh
  curl -v -X POST http://api.oc-p2.localhost/api/etudiants -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJndWlsbGF1bWUiLCJpYXQiOjE3NjM0NTEyMDAsImV4cCI6MTc2MzQ4NzIwMH0.rn0kjEOhAvrWQT_l49CORYYed_QoG7mU3UrYpnmnvAc" -H "Content-Type: application/json" -d '{"firstName": "Harry", "lastName": "Potter", "email": "harry@poudlard.com"}'
  ```

- **Back-end, API : Liste des étudiants (GET)**

  Ne pas oublier de modifier le token

  ```sh
  curl -v -X GET http://api.oc-p2.localhost/api/etudiants -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJndWlsbGF1bWUiLCJpYXQiOjE3NjM0NTEyMDAsImV4cCI6MTc2MzQ4NzIwMH0.rn0kjEOhAvrWQT_l49CORYYed_QoG7mU3UrYpnmnvAc"
  ```

- **Back-end, API : Obtenir les infos d'un étudiant (GET ID)**

  Ne pas oublier de modifier le token et l'identifiant de l'étudiant.

  ```sh
  curl -v -X GET http://api.oc-p2.localhost/api/etudiants/1 -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJndWlsbGF1bWUiLCJpYXQiOjE3NjM0NTEyMDAsImV4cCI6MTc2MzQ4NzIwMH0.rn0kjEOhAvrWQT_l49CORYYed_QoG7mU3UrYpnmnvAc"
  ```

- **Back-end, API : Modifier un étudiant (PUT)**

  Ne pas oublier de modifier le token et les informations de l'étudiant.

  ```sh
  curl -v -X PUT http://api.oc-p2.localhost/api/etudiants/1 -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJndWlsbGF1bWUiLCJpYXQiOjE3NjM0NTEyMDAsImV4cCI6MTc2MzQ4NzIwMH0.rn0kjEOhAvrWQT_l49CORYYed_QoG7mU3UrYpnmnvAc" -H "Content-Type: application/json" -d '{"firstName": "Harry", "lastName": "Potter-Weasley", "email": "harry.pw@poudlard.com"}'
  ```

- **Back-end, API : Supprimer un étudiant (DELETE)**

  Ne pas oublier de modifier le token et l'identifiant de l'étudiant.

  ```sh
  curl -v -X DELETE http://api.oc-p2.localhost/api/etudiants/1 -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJndWlsbGF1bWUiLCJpYXQiOjE3NjM0NTEyMDAsImV4cCI6MTc2MzQ4NzIwMH0.rn0kjEOhAvrWQT_l49CORYYed_QoG7mU3UrYpnmnvAc"
  ```


- **Back-end, Test : Lancement des tests via Maven**

  ```sh
  docker compose exec oc-p2-backend mvn test
  ```

- **Back-end, Test : Lancement de verify**

  ```sh
  docker compose exec oc-p2-backend mvn verify
  ```

- **Front-end, Test : Lancement des tests via NPM**

  ```sh
  docker compose exec oc-p2-frontend npm test -- --coverage
  ```

- **Front-end, Test : Lancement des tests E2E**

  ```sh
  docker compose run --rm e2e
  ```


