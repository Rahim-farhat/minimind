import { useAtom } from "jotai";
import { isTutorialVisibleAtom, tutorialPhaseAtom } from "../store";

const tutorialStory = [
    "Bienvenue, Gardien...",
    "Tu es un gardien d'école de l'ère viking, réveillé en l'an 2025.",
    "Ta mission sacrée : protéger les lieux du savoir contre ceux qui veulent contrôler la connaissance.",
    "Mais les ennemis que tu affrontes sont différents de tout ce que tu as connu...",
    "Ce sont les Géants de la Big Tech - des corporations qui cherchent à monopoliser l'information et contrôler les esprits.",
    "Adobe, AWS, Apple, Google, Microsoft, Teams... Ils encerclent l'école, bloquant l'indépendance et la sécurité.",
    "Ta mission est claire : Repousse ces envahisseurs loin de l'enceinte de l'école !",
    "Utilise ta force pour éloigner chaque logo du centre.",
    "Ce n'est que lorsque les six ennemis seront bannis que l'école sera en sécurité.",
    "Alors, et seulement alors, tu pourras entrer dans les Stations d'Apprentissage...",
    "...où la sagesse ancestrale de l'IA t'attend pour te rendre plus fort.",
    "L'avenir du savoir libre dépend de toi, Gardien.",
    "Maintenant, vas-y ! Défends l'école ! Repousse les envahisseurs Big Tech !"
];

export default function Tutorial() {
    const [isVisible, setIsVisible] = useAtom(isTutorialVisibleAtom);
    const [phase, setPhase] = useAtom(tutorialPhaseAtom);

    if (!isVisible) return null;

    const handleNext = () => {
        if (phase < tutorialStory.length - 1) {
            setPhase(phase + 1);
        } else {
            setIsVisible(false);
        }
    };

    const handleSkip = () => {
        setIsVisible(false);
    };

    return (
        <div className="tutorial-overlay">
            <div className="tutorial-box">
                <div className="tutorial-text">
                    {tutorialStory[phase]}
                </div>
                <div className="tutorial-buttons">
                    <button className="tutorial-btn tutorial-skip" onClick={handleSkip}>
                        Passer le tutoriel
                    </button>
                    <button className="tutorial-btn tutorial-next" onClick={handleNext}>
                        {phase < tutorialStory.length - 1 ? "Suivant" : "Commencer la mission"}
                    </button>
                </div>
                <div className="tutorial-progress">
                    {phase + 1} / {tutorialStory.length}
                </div>
            </div>
        </div>
    );
}
