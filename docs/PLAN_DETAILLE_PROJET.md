# Plan détaillé du projet fil rouge

## I. Introduction

1. Contexte général
   - Présentation du cursus / formation
   - Positionnement du projet fil rouge dans l’année
   - Rappel des technologies au programme (Docker, Kubernetes, CI/CD, etc.)

2. Présentation personnelle et contexte professionnel
   - Rôle dans l’informatique (installation, dépannage, réalisation de sites web)
   - Besoin récurrent d’héberger et de maintenir des sites clients
   - Motivation pour industrialiser ces tâches

3. Présentation synthétique du projet
   - Titre du projet
   - Idée générale : plateforme d’hébergement de sites web sur Kubernetes
   - Technologies principales utilisées

4. Objectifs
   - Objectifs techniques
   - Objectifs pédagogiques
   - Compétences visées (cloud, infra, déploiement, automatisation)

---

## II. Analyse de l’existant et problématique

1. Pratiques actuelles d’hébergement
   - Hébergement traditionnel sur VPS
   - Déploiements manuels (FTP, SSH, configuration Nginx/Apache à la main)
   - Gestion manuelle des certificats SSL

2. Limites et risques
   - Temps de déploiement
   - Manque d’industrialisation et de reproductibilité
   - Risque d’erreur humaine
   - Difficulté à maintenir plusieurs sites simultanément

3. Enjeux métier
   - Fiabilité pour les clients
   - Rapidité de mise en production
   - Facilité de maintenance et de mises à jour

4. Formulation de la problématique
   - Comment industrialiser l’hébergement de plusieurs sites web clients sur un même environnement,
     en garantissant la sécurité (HTTPS), la scalabilité et la maintenabilité, grâce à Docker et Kubernetes ?

---

## III. Conception de la solution

1. Choix d’architecture globale
   - Justification du choix Kubernetes (orchestration, scalabilité, self-healing)
   - Rôle de Docker dans la construction des images
   - Positionnement de la solution dans l’infrastructure globale (VPS / cluster local / cloud)

2. Description fonctionnelle
   - Sites web à héberger (site vitrine statique, site dynamique Node.js)
   - Gestion multi-sites (sous-domaines, routage HTTP)
   - Gestion de la sécurité (HTTPS via cert-manager, si mis en œuvre)

3. Architecture technique
   - Description des composants Kubernetes :
     - Namespace
     - Deployments
     - Services
     - Ingress
   - Rôle de l’Ingress Controller (Nginx ou Traefik)
   - Intégration de cert-manager (optionnel)

4. Schémas
   - Schéma de l’architecture actuelle (déploiement manuel sur VPS)
   - Schéma de l’architecture cible (plateforme Kubernetes)
   - Schéma des flux réseau (client → DNS → Ingress → Services → Pods)

---

## IV. Implémentation Docker

1. Conteneurisation du site statique (site1)
   - Structure du projet
   - Dockerfile `site1` (image Nginx, copie des fichiers statiques)
   - Construction et test de l’image en local

2. Conteneurisation du site Node.js (site2)
   - Structure du projet Node.js
   - Dockerfile `site2` (image Node, installation des dépendances, lancement du serveur)
   - Gestion des ports, variables d’environnement éventuelles
   - Construction et test de l’image en local

3. Publication des images
   - Choix du registry (Docker Hub ou autre)
   - Tagging et push des images
   - Bonnes pratiques de versioning des images

---

## V. Implémentation Kubernetes

1. Préparation du cluster
   - Choix de la solution (Minikube, k3s, cluster managé…)
   - Configuration de `kubectl`
   - Installation de l’Ingress Controller

2. Création du namespace
   - Manifest `namespace.yaml`
   - Intérêt de séparer les ressources par namespace

3. Déploiement des applications
   - `site1-deployment.yaml` et `site1-service.yaml`
   - `site2-deployment.yaml` et `site2-service.yaml`
   - Explication des champs importants (labels, selectors, replicas, ressources éventuelles)
   - Vérification des pods et des services

4. Mise en place de l’Ingress
   - `ingress.yaml` : règles de routage pour `site1` et `site2`
   - Configuration des hôtes (domaines / sous-domaines)
   - Tests d’accès via l’Ingress

5. Gestion du HTTPS (si mis en œuvre)
   - Présentation de cert-manager
   - Manifest `cert-manager-clusterissuer-example.yaml`
   - Obtention automatique des certificats Let’s Encrypt
   - Vérification du certificat côté navigateur

---

## VI. Automatisation des déploiements (CI/CD)

1. Intérêt de la CI/CD
   - Gain de temps
   - Réduction des erreurs humaines
   - Déploiement plus fréquent et plus fiable

2. Exemple de pipeline
   - Présentation du fichier `ci-cd/gitlab-ci-example.yml`
   - Étapes :
     - Build des images Docker
     - Push vers le registry
     - Déploiement sur Kubernetes (`kubectl apply`)

3. Variables et secrets
   - Gestion des identifiants du Docker registry
   - Gestion des accès au cluster Kubernetes (kubeconfig, tokens, etc.)
   - Bonnes pratiques (variables protégées, non stockées en clair)

4. Limites de l’implémentation proposée
   - Environnement de démonstration
   - Points à améliorer pour un usage en production

---

## VII. Supervision, logs et exploitation

1. Supervision de base
   - Utilisation de `kubectl get`, `kubectl describe`, `kubectl logs`
   - Indicateurs principaux : statut des pods, redémarrages, erreurs

2. Pistes d’amélioration
   - Intégration de Prometheus et Grafana
   - Centralisation des logs (Loki, ELK, etc.)
   - Mise en place d’alertes (mails, Slack, etc.)

3. Procédures d’exploitation
   - Comment déployer un nouveau site client
   - Comment mettre à jour un site existant
   - Comment diagnostiquer un incident (pod en erreur, problème réseau, etc.)

---

## VIII. Tests, validation et résultats

1. Stratégie de tests
   - Tests unitaires basiques sur l’application Node.js (le cas échéant)
   - Tests de déploiement : montée de version, rollback
   - Tests fonctionnels : accès aux sites via leurs domaines

2. Scénarios de test
   - Déploiement de la version 1 des deux sites
   - Mise à jour du site2 en version 2
   - Suppression volontaire d’un pod pour observer le self-healing

3. Résultats
   - Captures d’écran (dashboards, commandes `kubectl`, pages web)
   - Analyse des résultats (succès, difficultés rencontrées)

---

## IX. Bilan et perspectives

1. Bilan technique
   - Rappel des objectifs atteints
   - Points forts de la solution
   - Limitations identifiées

2. Bilan personnel
   - Compétences acquises
   - Difficultés rencontrées et solutions
   - Apport du projet par rapport à la formation et au métier visé

3. Perspectives d’évolution
   - Ajout de GitOps (ArgoCD, Flux)
   - Gestion avancée du monitoring et des logs
   - Mise en place d’une haute disponibilité multi-nœuds
   - Gestion des bases de données (MySQL/PostgreSQL) dans le cluster ou en service managé

---

## X. Conclusion

1. Synthèse du projet
2. Réponse à la problématique
3. Ouverture sur d’autres sujets (DevOps, SRE, cloud public…)
