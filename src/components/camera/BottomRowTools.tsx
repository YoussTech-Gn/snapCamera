import { Colors } from "@/constants/theme";
import { CameraMode } from "expo-camera";
import { Album, Asset, Query } from "expo-media-library";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";
import IconButton from "./IconButton";

interface Props {
  setMode: Dispatch<SetStateAction<CameraMode>>;
  cameraMode: CameraMode;
  isRecording: boolean;
  onCapture: () => void;
  onFlip: () => void;
  onGallery?: () => void;
}

function BottomRowTools({
  setMode,
  cameraMode,
  isRecording,
  onCapture,
  onFlip,
  onGallery,
}: Props) {
  const [assets, setAssets] = useState<Asset[]>();
  const { height: viewH } = useWindowDimensions();
  const panelH = viewH * 0.3; // نفس ارتفاع اللوحة الخارجية (30%)

  const progress = useSharedValue(0); // قيمة من 0 إلى 1 تعبر عن حالة الانتقال
  const animatedHeight = useSharedValue(panelH);
  const getAlbums = async () => {
    const fetchtAlbums = await Album.getAll();
    const albumAssets = Query.name;
    // const getAsset = await
    console.log(
      fetchtAlbums.map(async (it) => await it.getAssets()),
      albumAssets,
    );
  };
  const changeMode = (mode: CameraMode) => {
    if (isRecording) return; // لا تبدّل الوضع أثناء التسجيل
    setMode(mode);
  };

  // ارتفاع اللوحة المتغير بناءً على الوضع
  const targetHeight = cameraMode === "video" ? panelH * 0.3 : panelH;
  const target = cameraMode === "video" ? 0.3 : 1.0;

  const frameCallback = useFrameCallback((frameInfo) => {
    "worklet";

    const diff = target - progress.value;

    // إذا اقتربت القيمة للهدف بأقل من الحد المسموح
    if (Math.abs(diff) < 0.001) {
      progress.value = target; // ضبط القيمة بدقة تامة
      animatedHeight.value = panelH * target;
      frameCallback.setActive(false); // إيقاف الـ Callback فوراً وتجنيب المعالج أي حمل إضافي
      return;
    }

    // معادلة التنعيم (Interpolation / Damping)
    progress.value += diff * 0.15;
    animatedHeight.value = panelH * progress.value;
  }, false); // يبدأ متوقفاً (autostart = false)

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: animatedHeight.value,
    };
  });

  // شكل الدائرة الداخلية: صورة = بيضاء، فيديو = حمراء، تسجيل = مربع أحمر صغير
  const inner = isRecording
    ? { width: 34, height: 34, borderRadius: 8, backgroundColor: "tomato" }
    : {
        width: 66,
        height: 66,
        borderRadius: 33,
        backgroundColor: cameraMode === "video" ? "tomato" : "white",
      };

  // إعادة تفعيل الـ Callback فور تغيير وضع الكاميرا
  useEffect(() => {
    frameCallback.setActive(true);
    // getAlbums();
  }, [cameraMode]);

  return (
    <View style={[setStyle.panel, { height: "30%" }]}>
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: 0,
            width: "100%",
            backgroundColor:
              cameraMode === "video" ? "rgba(0, 0, 0, 0.9)" : "#000",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          },
          animatedStyle,
        ]}
      />
      <View style={setStyle.modes}>
        <Text
          style={[
            setStyle.text,
            { fontWeight: cameraMode === "picture" ? "700" : "200" },
          ]}
          onPress={() => changeMode("picture")}
        >
          PHOTO
        </Text>
        <Text
          style={[
            setStyle.text,
            { fontWeight: cameraMode === "video" ? "700" : "200" },
          ]}
          onPress={() => changeMode("video")}
        >
          VIDEO
        </Text>
      </View>

      <View
        style={[setStyle.bottomContainer, setStyle.directionRowItemsCenter]}
      >
        <IconButton
          androidName="images-outline"
          onPress={() => onGallery?.()}
        />

        <Pressable
          onPress={onCapture}
          style={{
            width: 90,
            height: 90,
            borderWidth: 6,
            borderColor: cameraMode === "picture" ? "white" : "tomato",
            borderRadius: 45,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View style={inner} />
        </Pressable>

        <IconButton androidName="camera-reverse-outline" onPress={onFlip} />
      </View>
    </View>
  );
}

export default BottomRowTools;

const setStyle = StyleSheet.create({
  panel: {
    // backgroundColor: "#000",
    position: "absolute",
    height: "30%",
    // zIndex: 2222,
    bottom: 0,
    width: "100%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  modes: {
    position: "absolute",
    width: "100%",
    top: 40,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  directionRowItemsCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
  },
  bottomContainer: {
    width: "90%",
    justifyContent: "space-between",
  },
  text: {
    letterSpacing: 1.5,
    fontSize: 20,
    color: Colors.dark.text,
  },
});
