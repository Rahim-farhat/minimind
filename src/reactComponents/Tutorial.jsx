import { useAtom } from "jotai";
import { isTutorialVisibleAtom, tutorialPhaseAtom } from "../store";

const tutorialStory = [
    "Welcome, Guardian...",
    "You are a school guardian from the Viking era, awakened in the year 2025.",
    "Your sacred duty: protect the halls of learning from those who would control knowledge.",
    "But the enemies you face are unlike any you've known...",
    "They are the Big Tech Giants - corporations that seek to monopolize information and control minds.",
    "Adobe, AWS, Apple, Google, Microsoft, Teams... They surround the school, blocking independence and safety.",
    "Your mission is clear: Push these invaders away from the school grounds!",
    "Use your strength to drive each logo far from the center.",
    "Only when all six enemies are banished will the school be safe.",
    "Then, and only then, can you enter the Learning Stations...",
    "...where ancient AI wisdom awaits to make you stronger.",
    "The future of free knowledge depends on you, Guardian.",
    "Now go! Defend the school! Push away the Big Tech invaders!"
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
                        Skip Tutorial
                    </button>
                    <button className="tutorial-btn tutorial-next" onClick={handleNext}>
                        {phase < tutorialStory.length - 1 ? "Next" : "Begin Mission"}
                    </button>
                </div>
                <div className="tutorial-progress">
                    {phase + 1} / {tutorialStory.length}
                </div>
            </div>
        </div>
    );
}
