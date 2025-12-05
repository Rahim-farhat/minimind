import CameraController from "./reactComponents/CameraController";
import SocialModal from "./reactComponents/SocialModal";
import EmailModal from "./reactComponents/EmailModal";
import ProjectModal from "./reactComponents/ProjectModal";
import StationModal from "./reactComponents/StationModal";
import Tutorial from "./reactComponents/Tutorial";

export default function ReactUI() {
  return (
    <>
      <Tutorial />
      <p className="controls-message">Touchez/Cliquez pour vous déplacer</p>
      <CameraController />
      <SocialModal />
      <EmailModal />
      <ProjectModal />
      <StationModal />
    </>
  );
}
