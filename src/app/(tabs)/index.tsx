import BottomRowTools from "@/components/camera/BottomRowTools";
import { CameraMode, CameraView } from "expo-camera";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
export default function TabsHome() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("picture");
  // cameraRef.current
  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={{ flex: 1 }}>
        <BottomRowTools setMode={setCameraMode} cameraMode={"picture"} />
      </CameraView>
      {/* <Camer/> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  link: {
    color: "#1058df",
    fontSize: 16,
    fontWeight: "600",
  },
});
