import { useAtom } from "jotai";
import { isStationModalVisibleAtom, selectedStationAtom } from "../store";

const stationContent = {
    classification: {
        title: "🤖 L'Apprentissage Automatique (Machine Learning)",
        content: `
# Qu'est-ce que l'Apprentissage Automatique ?

## Introduction
L'apprentissage automatique (ou Machine Learning en anglais) est une branche de l'intelligence artificielle qui permet aux ordinateurs d'apprendre à partir de données, sans être explicitement programmés pour chaque tâche.

## Comment ça marche ?
Imaginez que vous voulez apprendre à un ordinateur à reconnaître des chats dans des photos :
- **Étape 1** : Vous montrez des milliers de photos de chats à l'ordinateur
- **Étape 2** : L'ordinateur analyse ces images et trouve des motifs communs
- **Étape 3** : Il peut maintenant reconnaître de nouveaux chats qu'il n'a jamais vus !

## Les trois types principaux

### Apprentissage supervisé
L'ordinateur apprend avec des exemples étiquetés.
- Exemple : "Voici une photo de chat" → l'ordinateur apprend ce qu'est un chat

### Apprentissage non supervisé
L'ordinateur trouve des structures cachées dans les données.
- Exemple : Regrouper des clients similaires sans leur dire quoi chercher

### Apprentissage par renforcement
L'ordinateur apprend par essai et erreur, comme un jeu vidéo.
- Exemple : Une IA qui apprend à jouer aux échecs en jouant des millions de parties

## Exemples du quotidien
- **Netflix** : Recommande des films basés sur vos goûts
- **Spotify** : Crée des playlists personnalisées
- **Google Photos** : Reconnaît les visages dans vos photos
- **Filtres anti-spam** : Détectent les emails indésirables

## Pourquoi c'est important ?
L'apprentissage automatique est partout autour de nous et transforme notre façon de vivre, travailler et interagir avec la technologie !
    `
    },
    chatbot: {
        title: "💬 Le Traitement du Langage Naturel (NLP)",
        content: `
# Qu'est-ce que le Traitement du Langage Naturel ?

## Introduction
Le Traitement du Langage Naturel (Natural Language Processing ou NLP) permet aux ordinateurs de comprendre, interpréter et générer le langage humain - comme le français ou l'anglais.

## Le défi
Les humains communiquent de manière complexe :
- Nous utilisons l'ironie et le sarcasme
- Les mots ont plusieurs sens selon le contexte
- Nous faisons des fautes d'orthographe
- Nous utilisons de l'argot et des expressions

## Comment ça fonctionne ?

### Tokenisation
Découper le texte en petits morceaux (mots ou sous-mots).
- "J'aime les pizzas" → ["J'", "aime", "les", "pizzas"]

### Analyse syntaxique
Comprendre la structure grammaticale.
- Qui fait quoi ? Sujet, verbe, complément

### Analyse sémantique
Comprendre le sens et l'intention.
- "Il fait un froid de canard" → Il fait très froid (pas d'oiseau !)

## Applications courantes

### Assistants vocaux
- Siri, Alexa, Google Assistant comprennent vos questions

### Traduction automatique
- Google Translate, DeepL traduisent entre langues

### Chatbots
- Service client automatisé, assistants virtuels

### Analyse de sentiments
- Savoir si un avis client est positif ou négatif

## Les modèles modernes
Les grands modèles de langage (comme GPT) peuvent :
- Écrire des textes
- Répondre à des questions
- Résumer des documents
- Programmer du code !

## C'est fascinant car...
Le langage est ce qui nous rend humains. Apprendre aux machines à le comprendre est l'un des plus grands défis de l'IA !
    `
    },
    "image-recognition": {
        title: "👁️ La Vision par Ordinateur (Computer Vision)",
        content: `
# Qu'est-ce que la Vision par Ordinateur ?

## Introduction
La vision par ordinateur permet aux machines de "voir" et comprendre les images et vidéos, comme le font nos yeux et notre cerveau.

## Comment un ordinateur voit-il ?
Pour nous, une photo de chien est évidente. Pour un ordinateur, c'est juste une grille de nombres !
- Chaque pixel = un nombre (ou 3 pour les couleurs RGB)
- Une image 1000x1000 = 1 million de nombres à analyser

## Les techniques clés

### Détection d'objets
Trouver et localiser des objets dans une image.
- Exemple : Voitures autonomes qui détectent piétons et panneaux

### Classification d'images
Identifier ce que représente une image.
- "Cette photo contient un chat"

### Segmentation
Découper l'image en régions significatives.
- Séparer le sujet de l'arrière-plan

### Reconnaissance faciale
Identifier des visages spécifiques.
- Déverrouiller votre téléphone avec votre visage

## Les réseaux de neurones convolutifs (CNN)
C'est la technologie star de la vision par ordinateur :
- Ils analysent l'image par petites zones
- Détectent d'abord les formes simples (lignes, courbes)
- Puis des formes plus complexes (yeux, roues)
- Enfin des objets entiers (visages, voitures)

## Applications dans la vie réelle
- **Médecine** : Détecter des tumeurs dans des radios
- **Agriculture** : Identifier les maladies des plantes
- **Sécurité** : Vidéosurveillance intelligente
- **Réseaux sociaux** : Filtres et effets en temps réel
- **E-commerce** : Recherche par image

## Fun fact
Les meilleurs systèmes de vision par ordinateur dépassent parfois les humains pour certaines tâches, comme la détection de certains cancers !
    `
    },
    "data-sovereignty": {
        title: "🧠 Les Réseaux de Neurones et le Deep Learning",
        content: `
# Qu'est-ce que le Deep Learning ?

## Introduction
Le Deep Learning (apprentissage profond) est une sous-catégorie de l'apprentissage automatique qui utilise des réseaux de neurones artificiels inspirés du cerveau humain.

## Le neurone artificiel
Inspiré des neurones biologiques :
- **Entrées** : Reçoit des informations (comme les dendrites)
- **Traitement** : Calcule une somme pondérée
- **Sortie** : Envoie un signal si le seuil est atteint (comme l'axone)

## Structure d'un réseau de neurones

### Couche d'entrée
Reçoit les données brutes (pixels, texte, sons...)

### Couches cachées
C'est là que la "magie" opère ! Plus il y a de couches, plus le réseau est "profond".

### Couche de sortie
Donne le résultat final (prédiction, classification...)

## Pourquoi "profond" ?
- Réseaux classiques : 1-2 couches cachées
- Deep Learning : Dizaines voire centaines de couches
- Plus de couches = capacité à apprendre des concepts plus abstraits

## Comment apprend-il ?

### Forward propagation
Les données traversent le réseau, couche par couche.

### Calcul de l'erreur
On compare la prédiction à la bonne réponse.

### Backpropagation
L'erreur remonte dans le réseau pour ajuster les poids.

### Répétition
Ce processus se répète des millions de fois !

## Exemples révolutionnaires
- **AlphaGo** : A battu le champion du monde de Go
- **DALL-E** : Crée des images à partir de texte
- **ChatGPT** : Dialogue de manière naturelle
- **AlphaFold** : Prédit la structure des protéines

## Le saviez-vous ?
Un réseau de neurones moderne peut avoir des milliards de paramètres - plus que les connexions dans un cerveau humain !

## L'avenir
Le Deep Learning est au cœur des avancées les plus spectaculaires de l'IA. C'est un domaine passionnant et en constante évolution !
    `
    }
};

export default function StationModal() {
    const [isVisible, setIsVisible] = useAtom(isStationModalVisibleAtom);
    const [selectedStation] = useAtom(selectedStationAtom);

    if (!isVisible) return null;

    const content = stationContent[selectedStation.type] || { title: "", content: "" };

    return (
        <div className="station-modal-overlay" onClick={() => setIsVisible(false)}>
            <div className="station-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={() => setIsVisible(false)}>
                    ✕
                </button>
                <div className="station-modal-content">
                    <h1>{content.title}</h1>
                    <div className="scrollable-content">
                        {content.content.split('\n').map((line, index) => {
                            if (line.startsWith('# ')) {
                                return <h2 key={index}>{line.substring(2)}</h2>;
                            } else if (line.startsWith('## ')) {
                                return <h3 key={index}>{line.substring(3)}</h3>;
                            } else if (line.startsWith('```')) {
                                return <pre key={index}><code>{line}</code></pre>;
                            } else if (line.startsWith('- ')) {
                                return <li key={index}>{line.substring(2)}</li>;
                            } else if (line.trim() === '') {
                                return <br key={index} />;
                            } else if (line.startsWith('**') && line.endsWith('**')) {
                                return <p key={index}><strong>{line.slice(2, -2)}</strong></p>;
                            } else {
                                return <p key={index}>{line}</p>;
                            }
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
