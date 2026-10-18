import FilePermissions from "@/components/FilePermissions";
import { useCameraPermissions } from "expo-camera";

const Camera = () => {
  const cameraPermission = useCameraPermissions();
  const [cameraPer, requestCameraPer] = useCameraPermissions();

  const allowCamera = async () => {
    const res = await requestCameraPer();
    if (!res.granted) {
      alert("Error: Camera permission is required.");
      return false;
    }
    return true;
  };

  return (
    <FilePermissions
      requreFunction={allowCamera}
      animationPaht="Camera Pop-Up.json"
      content="Please provide us access to your camera, which is required for augmented reality."
      title="Camera"
    />
  );
};
export default Camera;
