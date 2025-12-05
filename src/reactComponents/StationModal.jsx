import { useAtom } from "jotai";
import { isStationModalVisibleAtom, selectedStationAtom } from "../store";

const stationContent = {
    classification: {
        title: "Classification Hut: Hardware Classification",
        content: `
# Understanding Image Classification with TF.js KNN

## What is K-Nearest Neighbors (KNN)?
KNN is a simple machine learning algorithm that classifies items based on how similar they are to labeled examples.

## How It Works
1. **Training**: You provide example images labeled as "réparable" (repairable) or "obsolète" (obsolete)
2. **Feature Extraction**: The model extracts features from each image
3. **Distance Calculation**: When classifying a new image, it measures the "distance" to all training examples
4. **Decision**: The K nearest examples vote on the classification

## Key Concepts
- **Distance Metrics**: How we measure similarity between images
- **K Value**: Number of neighbors to consider (e.g., K=5 means 5 nearest neighbors vote)
- **Feature Space**: Multi-dimensional space where images are represented

## Why TensorFlow.js?
- Runs directly in the browser
- No server needed for predictions
- Privacy-friendly (data stays local)
- Real-time classification

## Try It Out
Upload hardware images and see how the model classifies them based on visual features!
    `
    },
    chatbot: {
        title: "Chatbot Tower: NIRD Query System",
        content: `
# Understanding Chatbot AI with Embeddings

## What are Embeddings?
Embeddings convert text into numerical vectors that capture semantic meaning. Similar concepts have similar vectors.

## How the Chatbot Works
1. **Query Processing**: Your question is converted to an embedding vector
2. **Similarity Search**: Find the most similar questions in the knowledge base
3. **Response Generation**: Return the answer associated with the closest match
4. **Context Awareness**: Maintains conversation context

## Simple JS Embeddings
Instead of complex neural networks, we use:
- **TF-IDF**: Term Frequency-Inverse Document Frequency
- **Word Vectors**: Pre-computed word similarities
- **Cosine Similarity**: Measure angle between vectors

## Example Query Flow
\`\`\`
User: "How do I migrate to Linux?"
↓
Embedding: [0.2, 0.8, 0.1, ...]
↓
Find Similar: "Linux migration guide" [0.19, 0.82, 0.09, ...]
↓
Response: "Here's how to migrate to Linux..."
\`\`\`

## Benefits
- Fast response times
- Transparent decision making
- Works offline with local data
- Easy to inspect and debug

## NIRD Focus
Answers questions about open-source software, digital sovereignty, and libre alternatives.
    `
    },
    "image-recognition": {
        title: "Image Recognition Lab: Libre vs. Proprietary Detection",
        content: `
# Understanding Convolutional Neural Networks (CNNs)

## What is MobileNet?
MobileNet is a lightweight CNN designed for mobile and web applications. It can recognize objects in images efficiently.

## How CNNs Work
1. **Convolution Layers**: Scan the image with filters to detect features (edges, textures, patterns)
2. **Pooling**: Reduce image size while keeping important features
3. **Feature Maps**: Build hierarchical representations
4. **Classification**: Final layer decides what the image contains

## Convolutions Explained
Think of a convolution as sliding a small window across the image:
- Each window position produces one number
- Different filters detect different features
- Early layers: simple features (edges)
- Deep layers: complex features (logos, interfaces)

## Transfer Learning
Instead of training from scratch:
1. Use pre-trained MobileNet (trained on millions of images)
2. Add custom classification layer
3. Train only the final layer on "libre vs. proprio" examples

## Teachable Machine
Google's tool that makes this accessible:
- Visual training interface
- Automatic data augmentation
- Export to TensorFlow.js
- No coding required for training

## Real-Time Detection
The webcam feed is processed:
- 30+ times per second
- Each frame classified
- Confidence scores displayed
- Instant feedback

## Applications
Detect libre software interfaces, proprietary logos, and help users identify their software stack.
    `
    },
    "data-sovereignty": {
        title: "Data Sovereignty Post: Bayesian Classification",
        content: `
# Understanding Bayesian Classification

## What is Bayesian Classification?
A probabilistic approach to classification based on Bayes' Theorem. It calculates the probability of each class given the evidence.

## Bayes' Theorem
\`\`\`
P(Class|Evidence) = P(Evidence|Class) × P(Class) / P(Evidence)
\`\`\`

**In plain English**: 
"What's the probability this is a high-risk scenario, given what we observed?"

## How the Quiz Works
1. **Questions**: Each answer provides evidence about data sovereignty risks
2. **Prior Probabilities**: Initial beliefs about risk levels
3. **Likelihood**: How likely each answer is for each risk level
4. **Posterior**: Updated probabilities after each answer

## Example
**Question**: "Where is your data stored?"
- Answer: "US cloud provider"
- Evidence suggests: Higher sovereignty risk
- Model updates: Risk probability increases

## Explainable Decisions
Unlike black-box models, Bayesian classification shows:
- Which factors influenced the decision
- How much each factor contributed
- Probability distributions for all classes
- Confidence in the prediction

## Threshold Tweaking
You can adjust decision boundaries:
- **Conservative**: Flag more scenarios as risky
- **Balanced**: Equal false positives/negatives
- **Permissive**: Only flag obvious risks

## Why This Matters
Data sovereignty is about:
- Where your data is stored
- Who has access to it
- Which laws apply
- Your control over it

## Interactive Learning
Take the quiz, see the model's reasoning, adjust thresholds, and understand how AI makes decisions!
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
