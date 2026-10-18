import FilePermissions from "@/components/FilePermissions";
import { useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";

const Camera = () => {
  const [cameraPer, requestCameraPer] = useCameraPermissions();
  const router = useRouter();

  const allowCamera = async () => {
    const res = await requestCameraPer();
    if (!res.granted) {
      alert("Error: Camera permission is required.");
      return false;
    }
    // router.push("/(requires)/folder");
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
