# Plateforme d’hébergement de sites web sur Kubernetes – Projet fil rouge

## 1. Présentation générale du projet

Ce projet fil rouge a pour objectif de concevoir et déployer une **plateforme d’hébergement de sites web** basée sur **Docker** et **Kubernetes**.  
L’idée est de disposer d’une solution réutilisable dans un contexte professionnel (type micro-entreprise d’informatique / prestataire web) pour héberger plusieurs sites clients sur un même cluster, de façon **industrialée, sécurisée et maintenable**.

Concrètement, la plateforme permet de :
- Déployer plusieurs sites web (statiques et dynamiques) sous forme de conteneurs Docker.
- Les exposer sur Internet via **Ingress** (reverse proxy) avec des **noms de domaine distincts**.
- Activer le **HTTPS** grâce à l’intégration possible de **cert-manager** et Let’s Encrypt.
- Faciliter les **mises à jour** via des images versionnées (et éventuellement un pipeline CI/CD).
- Donner une base pour la **supervision** (état des pods, ressources, etc.).

Le projet est pensé pour être réaliste mais pédagogique : il couvre un cycle complet, de la conception à la mise en production sur un cluster Kubernetes.

---

## 2. Contexte et problématique

Dans un contexte de prestations informatiques (installation, dépannage, développement de sites web), l’hébergement des sites clients se fait souvent de manière manuelle :
- Connexion en SSH sur un VPS,
- Copie des fichiers,
- Configuration à la main d’Apache ou Nginx,
- Gestion manuelle des certificats SSL, des sauvegardes, etc.

Ces pratiques fonctionnent mais présentent plusieurs limites :
- **Temps de déploiement élevé**,
- **Risque d’erreur humaine**,
- **Peu d’industrialisation** (difficile de reproduire les environnements),
- **Complexité croissante** avec le nombre de sites.

**Problématique :**

> Comment industrialiser l’hébergement de plusieurs sites web clients sur une même infrastructure, en garantissant la facilité de déploiement, la sécurité (HTTPS) et la maintenabilité, grâce à Docker et Kubernetes ?

Ce projet propose une réponse concrète à cette problématique.

---

## 3. Objectifs du projet

### Objectifs techniques

- Conteneuriser plusieurs applications web (site statique, site Node.js).
- Déployer ces applications sur un **cluster Kubernetes**.
- Utiliser :
  - des **Deployments** pour gérer la haute disponibilité et les mises à jour,
  - des **Services** pour exposer les pods au sein du cluster,
  - un **Ingress** pour router le trafic HTTP(S) vers les différents sites.
- Préparer l’intégration de **cert-manager** pour la gestion automatique des certificats TLS.
- Proposer un début d’industrialisation avec un exemple de **pipeline CI/CD** (GitLab CI ou autre).

### Objectifs pédagogiques

- Mettre en pratique les concepts vus en cours :
  - Docker (images, Dockerfile),
  - Kubernetes (ressources de base, Ingress),
  - Architecture d’une plateforme d’hébergement,
  - Automatisation des déploiements.
- Produire une **documentation claire** et une **présentation** permettant d’expliquer les choix réalisés.
- Montrer comment ce type de solution peut être **intégré dans les tâches quotidiennes** d’un technicien / administrateur / ingénieur en informatique.

---

## 4. Architecture fonctionnelle et technique

### 4.1. Applications hébergées

Le projet inclut au moins deux applications :

1. **site1 (statique)**  
   - Un site vitrine simple, servi par **Nginx**.
   - Image Docker basée sur `nginx:alpine`.
   - Contenu statique (HTML/CSS).

2. **site2 (dynamique – Node.js)**  
   - Une petite application Node.js (Express) qui sert une page HTML dynamique.
   - Image Docker basée sur `node:alpine`.
   - Port d’écoute : `3000`.

Ces applications représentent deux cas typiques rencontrés en production : site vitrine statique et application web dynamique.

### 4.2. Composants Kubernetes

Les composants principaux sont :

- **Namespace** : `gc-platform`  
  Séparation logique de la plateforme.

- **Deployments** :
  - `site1-deployment` (2 réplicas),
  - `site2-deployment` (2 réplicas).

- **Services (ClusterIP)** :
  - `site1-service` (port 80),
  - `site2-service` (port 3000).

- **Ingress** :
  - `gc-ingress` qui route :
    - `site1.example.com` → `site1-service`,
    - `site2.example.com` → `site2-service`.
  - Prévu pour fonctionner avec un **Ingress Controller** (Nginx ou Traefik).

- **cert-manager (optionnel)** :
  - Exemple de `ClusterIssuer` fourni pour gérer des certificats Let’s Encrypt.

---

## 5. Structure du dépôt

```text
projet_fil_rouge_k8s_gc_plat/
├── README.md                  # Ce fichier
├── docs/
│   └── PLAN_DETAILLE_PROJET.md
├── docker/
│   ├── site1/
│   │   ├── Dockerfile
│   │   └── src/
│   │       └── index.html
│   └── site2/
│       ├── Dockerfile
│       ├── package.json
│       └── src/
│           └── server.js
├── k8s/
│   ├── namespace.yaml
│   ├── site1-deployment.yaml
│   ├── site1-service.yaml
│   ├── site2-deployment.yaml
│   ├── site2-service.yaml
│   ├── ingress.yaml
│   └── cert-manager-clusterissuer-example.yaml
└── ci-cd/
    └── gitlab-ci-example.yml
```

Ce dépôt a vocation à être importé sur GitHub/GitLab tel quel, puis adapté (noms de domaine, images Docker, etc.).

---

## 6. Mise en route rapide

### 6.1. Pré-requis

- Docker installé (pour construire les images),
- Un cluster Kubernetes fonctionnel (Minikube, kind, k3s, cluster managé…),
- `kubectl` configuré et connecté au cluster,
- Un Ingress Controller installé (Nginx Ingress Controller ou Traefik).

### 6.2. Étapes principales

1. **Construire et pousser les images Docker**

Adapter `YOUR_DOCKERHUB_USERNAME` puis exécuter :

```bash
# Depuis la racine du projet

# Site 1 (statique)
cd docker/site1
docker build -t YOUR_DOCKERHUB_USERNAME/site1:latest .
docker push YOUR_DOCKERHUB_USERNAME/site1:latest

# Site 2 (Node.js)
cd ../site2
docker build -t YOUR_DOCKERHUB_USERNAME/site2:latest .
docker push YOUR_DOCKERHUB_USERNAME/site2:latest
```

2. **Créer le namespace et déployer les manifestes**

```bash
cd k8s

kubectl apply -f namespace.yaml
kubectl apply -f site1-deployment.yaml
kubectl apply -f site1-service.yaml
kubectl apply -f site2-deployment.yaml
kubectl apply -f site2-service.yaml
kubectl apply -f ingress.yaml
```

3. **(Optionnel) Installer cert-manager et le ClusterIssuer**

- Installer `cert-manager` selon la documentation officielle.
- Adapter et appliquer `cert-manager-clusterissuer-example.yaml` si vous souhaitez des certificats Let’s Encrypt réels.

4. **Vérifier le déploiement**

```bash
kubectl get pods -n gc-platform
kubectl get svc -n gc-platform
kubectl get ingress -n gc-platform
```

Configurer les DNS (ou le fichier `hosts`) pour que `site1.example.com` et `site2.example.com` pointent vers l’IP de votre Ingress Controller.

---

## 7. Intégration CI/CD (exemple)

Un exemple de pipeline est fourni dans `ci-cd/gitlab-ci-example.yml`.  
Il illustre un enchaînement type :

- Build & push des images Docker,
- Déploiement automatique sur le cluster via `kubectl apply`.

Ce fichier est un modèle : il doit être adapté à votre environnement (variables GitLab, credentials Docker registry, contexte Kubernetes, etc.).

---

## 8. Plan détaillé proposé pour le rapport

Le plan détaillé complet se trouve dans `docs/PLAN_DETAILLE_PROJET.md`.  
Il est structuré autour de :

1. **Introduction & contexte**
2. **Analyse de l’existant et problématique**
3. **Conception de la solution**
4. **Implémentation (Docker & Kubernetes)**
5. **Automatisation & supervision**
6. **Tests, validation et bilan**
7. **Perspectives et améliorations**

Ce plan peut servir de base pour la rédaction du mémoire / rapport à rendre à l’enseignant.

---

## 9. Conclusion

Ce projet fil rouge illustre la mise en place d’une plateforme d’hébergement de sites web sur Kubernetes, directement exploitable dans un contexte professionnel.  
Il montre comment :
- passer d’un déploiement manuel à une approche conteneurisée et orchestrée,
- industrialiser les déploiements,
- préparer la sécurisation (HTTPS) et la supervision des services.

Il peut ensuite être enrichi (GitOps, observabilité avancée, haute disponibilité multi-nœuds, gestion des bases de données, etc.) dans le cadre de futurs travaux ou d’une mise en production réelle.
