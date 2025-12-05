import makeKaplayCtx from "./kaplayCtx";
import makePlayer from "./entities/Player";
import makeSection from "./components/Section";
import { PALETTE } from "./constants";
import makeSocialIcon from "./components/SocialIcon";
import makeSkillIcon from "./components/SkillIcon";
import { makeAppear } from "./utils";
import makeWorkExperienceCard from "./components/WorkExperienceCard";
import makeEmailIcon from "./components/EmailIcon";
import makeProjectCard from "./components/ProjectCard";
import { cameraZoomValueAtom, store } from "./store";
import makeBigTechLogo from "./components/BigTechLogo";
import makeStation from "./components/Station";

export default async function initGame() {
  const generalData = await (await fetch("./configs/generalData.json")).json();
  const skillsData = await (await fetch("./configs/skillsData.json")).json();
  const socialsData = await (await fetch("./configs/socialsData.json")).json();
  const experiencesData = await (
    await fetch("./configs/experiencesData.json")
  ).json();
  const projectsData = await (
    await fetch("./configs/projectsData.json")
  ).json();

  const k = makeKaplayCtx();
  k.loadSprite("player", "./sprites/player.png", {
    sliceX: 4,
    sliceY: 8,
    anims: {
      "walk-down-idle": 0,
      "walk-down": { from: 0, to: 3, loop: true },
      "walk-left-down": { from: 4, to: 7, loop: true },
      "walk-left-down-idle": 4,
      "walk-left": { from: 8, to: 11, loop: true },
      "walk-left-idle": 8,
      "walk-left-up": { from: 12, to: 15, loop: true },
      "walk-left-up-idle": 12,
      "walk-up": { from: 16, to: 19, loop: true },
      "walk-up-idle": 16,
      "walk-right-up": { from: 20, to: 23, loop: true },
      "walk-right-up-idle": 20,
      "walk-right": { from: 24, to: 27, loop: true },
      "walk-right-idle": 24,
      "walk-right-down": { from: 28, to: 31, loop: true },
      "walk-right-down-idle": 28,
    },
  });
  k.loadFont("ibm-regular", "./fonts/IBMPlexSans-Regular.ttf");
  k.loadFont("ibm-bold", "./fonts/IBMPlexSans-Bold.ttf");
  k.loadSprite("github-logo", "./logos/github-logo.png");
  k.loadSprite("linkedin-logo", "./logos/linkedin-logo.png");
  k.loadSprite("youtube-logo", "./logos/youtube-logo.png");
  k.loadSprite("x-logo", "./logos/x-logo.png");
  k.loadSprite("substack-logo", "./logos/substack-logo.png");
  k.loadSprite("javascript-logo", "./logos/js-logo.png");
  k.loadSprite("typescript-logo", "./logos/ts-logo.png");
  k.loadSprite("react-logo", "./logos/react-logo.png");
  k.loadSprite("nextjs-logo", "./logos/nextjs-logo.png");
  k.loadSprite("postgres-logo", "./logos/postgres-logo.png");
  k.loadSprite("html-logo", "./logos/html-logo.png");
  k.loadSprite("css-logo", "./logos/css-logo.png");
  k.loadSprite("tailwind-logo", "./logos/tailwind-logo.png");
  k.loadSprite("python-logo", "./logos/python-logo.png");
  k.loadSprite("email-logo", "./logos/email-logo.png");
  k.loadSprite("sonic-js", "./projects/sonic-js.png");
  k.loadSprite("kirby-ts", "./projects/kirby-ts.png");
  k.loadSprite("platformer-js", "./projects/platformer-js.png");
  k.loadSprite("university-map", "./background/UniversityMap.png");

  // Load big tech logos
  k.loadSprite("adobe-logo", "./big_tech/adobe.png");
  k.loadSprite("amazon-aws-logo", "./big_tech/amazon-aws.png");
  k.loadSprite("apple-logo", "./big_tech/apple.png");
  k.loadSprite("google-cloud-logo", "./big_tech/google-cloud.png");
  k.loadSprite("microsoft-windows-logo", "./big_tech/microsoft-windows.png");
  k.loadSprite("teams-logo", "./big_tech/teams.png");

  // Load station images
  k.loadSprite("classification-station", "./stations/classification.png");
  k.loadSprite("chatbot-station", "./stations/chatbot.png");
  k.loadSprite("image-recognition-station", "./stations/image_recignition.png");
  k.loadSprite("data-sovereignty-station", "./stations/data_sovergnity.png");

  const setInitCamZoomValue = () => {
    if (k.width() < 1000) {
      k.camScale(k.vec2(0.5));
      store.set(cameraZoomValueAtom, 0.5);
      return;
    }
    k.camScale(k.vec2(0.8));
    store.set(cameraZoomValueAtom, 0.8);
  };
  setInitCamZoomValue();

  k.onUpdate(() => {
    const cameraZoomValue = store.get(cameraZoomValueAtom);
    if (cameraZoomValue !== k.camScale().x) k.camScale(k.vec2(cameraZoomValue));
  });

  // Center the background at the player's starting position
  const background = k.add([
    k.sprite("university-map"),
    k.anchor("center"),
    k.pos(k.center()),
    k.z(-100),
  ]);



  // Big tech logos game mechanic - spread across the map
  const bigTechLogos = [
    { name: "adobe-logo", displayName: "Adobe", x: -600, y: -400 },
    { name: "amazon-aws-logo", displayName: "AWS", x: 600, y: -400 },
    { name: "apple-logo", displayName: "Apple", x: -800, y: 200 },
    { name: "google-cloud-logo", displayName: "Google Cloud", x: 800, y: 200 },
    { name: "microsoft-windows-logo", displayName: "Microsoft", x: -400, y: 600 },
    { name: "teams-logo", displayName: "Teams", x: 400, y: 600 },
  ];

  let pushedLogosCount = 0;
  const totalLogos = bigTechLogos.length;
  let sectionsUnlocked = false;


  const bigTechContainer = k.add([k.pos(0, 0)]);

  const centerPos = k.vec2(k.center().x, k.center().y);

  // Store all section containers to show them later
  const allSections = [];


  // Progress indicator background
  const progressBg = k.add([
    k.rect(500, 60, { radius: 10 }),
    k.pos(k.center().x, 50),
    k.anchor("center"),
    k.color(0, 0, 0),
    k.opacity(0.4),
    k.fixed(),
    k.z(999),
  ]);

  // Progress indicator
  const progressText = k.add([
    k.text(`🎯 Repoussez les logos : ${pushedLogosCount}/${totalLogos}`, {
      font: "ibm-bold",
      size: 32,
    }),
    k.pos(k.center().x, 50),
    k.anchor("center"),
    k.color(255, 220, 50),
    k.fixed(),
    k.z(1000),
  ]);

  // Update progress text
  const updateProgress = () => {
    progressText.text = `🎯 Repoussez les logos : ${pushedLogosCount}/${totalLogos}`;
    if (pushedLogosCount === totalLogos) {
      progressText.text = "✅ Tous les logos sont repoussés ! 🎉 Explorez les stations !";
      k.wait(3, () => {
        k.destroy(progressText);
        k.destroy(progressBg);
      });
    }
  };

  bigTechLogos.forEach((logo) => {
    const x = centerPos.x + logo.x;
    const y = centerPos.y + logo.y;

    makeBigTechLogo(
      k,
      bigTechContainer,
      k.vec2(x, y),
      logo.name,
      logo.displayName,
      () => {
        pushedLogosCount++;
        updateProgress();
        if (pushedLogosCount === totalLogos && !sectionsUnlocked) {
          sectionsUnlocked = true;

          // Create and show stations ONLY after all logos are pushed
          const stations = [
            {
              name: "Station \nClassification",
              type: "classification",
              sprite: "classification-station",
              description: "🎓 Découvrez comment les machines apprennent à partir des données 📊",
              position: { x: -1050, y: -500 }
            },
            {
              name: "Station \nLangage Naturel",
              type: "chatbot",
              sprite: "chatbot-station",
              description: "🗣️ Explorez comment l'IA comprend et génère le langage humain 📝",
              position: { x: 1230, y: -300 }
            },
            {
              name: "Station Vision \npar Ordinateur",
              type: "image-recognition",
              sprite: "image-recognition-station",
              description: "📸 Apprenez comment les ordinateurs 'voient' et analysent les images 🔍",
              position: { x: -1070, y: 680 }
            },
            {
              name: "Station Deep Learning",
              type: "data-sovereignty",
              sprite: "data-sovereignty-station",
              description: "🔬 Plongez dans le monde fascinant des réseaux de neurones profonds 🌐",
              position: { x: 1250, y: 500 }
            }
          ];

          stations.forEach(stationData => {
            const station = makeStation(
              k,
              k,
              k.vec2(k.center().x + stationData.position.x, k.center().y + stationData.position.y),
              stationData
            );
            makeAppear(k, station);
          });
        }
      }
    );
  });


  makePlayer(k, k.vec2(k.center()), 700);
}
