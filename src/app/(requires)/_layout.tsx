import { useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { Redirect, Stack } from "expo-router";

const RequireLayout = () => {
  const [cam, requestCam] = useCameraPermissions();
  const [mic, requestMic] = useMicrophonePermissions();

  // 💡 إضافة { writeOnly: true } تحمي من الرفض المفاجئ في أندرويد 13+
  const [media, requestMedia] = MediaLibrary.usePermissions({
    writeOnly: true,
  });

  // 1. الانتظار حتى ينتهي النظام من فحص الحالات الأولية
  if (!cam || !mic || !media) {
    return null; // الحالة null يعني: لسا ما عرفنا، الهاتف يتحقق
  }

  // 2. إذا كانت جميع الصلاحيات مقبولة، توجه مباشرة إلى التطبيق
  if (cam.granted && mic.granted && media.granted) {
    return <Redirect href="/(tabs)" />;
  }

  // 3. إذا كان هناك صلاحية مرفوضة ولكن يمكن طلبها مجدداً، يُفضل إظهار صفحات الطلب
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="micro" />
      <Stack.Screen name="folder" />
    </Stack>
  );
};

export default RequireLayout;
