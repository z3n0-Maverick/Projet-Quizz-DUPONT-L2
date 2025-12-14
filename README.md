# Quiz JavaScript

Un quiz interactif en HTML, CSS et JavaScript pour tester vos connaissances en programmation.

## 📋 Description

Ce projet est un quiz simple composé de 3 questions à choix multiples sur des concepts JavaScript. L'utilisateur sélectionne ses réponses et clique sur "Check" pour vérifier ses résultats. Les questions deviennent vertes si la réponse est correcte, rouges si elle est incorrecte, et un message de félicitations s'affiche lorsque toutes les réponses sont bonnes.

## ✨ Fonctionnalités

- **3 questions** à choix multiples sur JavaScript
- **Validation en temps réel** : les réponses sont vérifiées au clic
- **Feedback visuel** : 
  - Questions correctes en vert
  - Questions incorrectes en rouge
- **Message de félicitations** affiché quand toutes les réponses sont bonnes
- **Possibilité de réessayer** : changez vos réponses et re-vérifiez autant de fois que vous voulez


## 📁 Structure du projet
```
quiz-javascript/
│
├── index.html          # Structure HTML 
├── styles.css          # Styles
├── script.js           # Logique JavaScript
├── vazagh.jpg          # Favicon
└── README.md           # READ ME
```

## 🛠️ Langages utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles et mise en forme (bordures arrondies, transparence, shadows)
- **JavaScript** : Logique de validation et interactivité

## 💡 Comment ça marche

1. L'utilisateur sélectionne une réponse pour chaque question
2. Il clique sur le bouton "Check"
3. Le JavaScript vérifie chaque réponse :
   - Si `value="true"` → ajoute la classe verte
   - Si `value="false"` → ajoute la classe rouge
4. Si les 3 réponses sont correctes, le message "Congratulations! You got them all right!" s'affiche


## 👤 Auteur
KADI ANIS 
L2 Informatique
Groupe 2
numéro étudiant: 20241172
https://github.com/z3n0-Maverick/Projet-Quizz-DUPONT-L2
