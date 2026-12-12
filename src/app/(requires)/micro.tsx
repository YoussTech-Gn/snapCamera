import FilePermissions from "@/components/FilePermissions";
import { useMicrophonePermissions } from "expo-camera";
import { useRouter } from "expo-router";

function MicrophonePermission() {
  // const cameraPermission = useMicrophonePermissions();
  const [microPer, requestMicroPer] = useMicrophonePermissions();
  const router = useRouter();

  const allowMicro = async () => {
    const res = await requestMicroPer();
    if (!res.granted) {
      alert("Error: Microphone permission is required.");
      return false;
    }
    router.replace("/(requires)/folder");
    return true;
  };

  return (
    <FilePermissions
      requreFunction={allowMicro}
      animationPaht="Broken Mic.json"
      content="Please provide us access to your microphone, which is required for audio recording."
      title="Microphone"
    />
  );
}

export default MicrophonePermission;
