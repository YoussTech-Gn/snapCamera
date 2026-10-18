import FilePermissions from "@/components/FilePermissions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { useRouter } from "expo-router";

const Folder = () => {
  const [cam] = useCameraPermissions();
  const [mic] = useMicrophonePermissions();
  const [media, requestMedia] = MediaLibrary.usePermissions({
    writeOnly: true,
  });
  const router = useRouter();

  const allowFolder = async () => {
    const res = await requestMedia();
    if (!res.granted) {
      alert("Error: Folder permission is required.");
      return false;
    }

    // نتحقق من الثلاث معاً قبل الحفظ
    if (cam?.granted && mic?.granted && res.granted) {
      await AsyncStorage.setItem("permissionsDone", "true");
      // router.replace("/(tabs)");
    }
    return true;
  };

  return (
    <FilePermissions
      requreFunction={allowFolder}
      animationPaht="Open Folder.json"
      content="Please provide us access to your files."
      title="Folder"
    />
  );
};
export default Folder;
