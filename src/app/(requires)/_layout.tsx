import { useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { Redirect, Stack } from "expo-router";

const RequireLayout = () => {
  const [cam] = useCameraPermissions();
  const [mic] = useMicrophonePermissions();
  const [media] = MediaLibrary.usePermissions();

  // الحالة null يعني: لسا ما عرفنا، الهاتف يتحقق
  if (!cam || !mic || !media) return null;

  if (cam.granted && mic.granted && media.granted) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="micro" />
      <Stack.Screen name="folder" />
    </Stack>
  );
};

export default RequireLayout;
