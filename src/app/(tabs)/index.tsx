import BottomRowTools from "@/components/camera/BottomRowTools";
import { CameraMode, CameraType, CameraView } from "expo-camera";
// import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function TabsHome() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("picture");
  const [facing, setFacing] = useState<CameraType>("back");
  const [isRecording, setIsRecording] = useState(false);

  const onFlip = () => {
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo) await MediaLibrary.saveToLibraryAsync(photo.uri);
  };

  const toggleRecording = async () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
      return;
    }
    setIsRecording(true);
    const video = await cameraRef.current?.recordAsync();
    setIsRecording(false);
    if (video) await MediaLibrary.saveToLibraryAsync(video.uri);
  };

  const onCapture = () => {
    if (cameraMode === "picture") takePhoto();
    else toggleRecording();
  };

  // const onGallery = async () => {
  //   await ImagePicker.launchImageLibraryAsync({
  //     mediaTypes: ["images", "videos"],
  //   });
  // };

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        mode={cameraMode}
      />
      <BottomRowTools
        cameraMode={cameraMode}
        setMode={setCameraMode}
        isRecording={isRecording}
        onCapture={onCapture}
        onFlip={onFlip}
        // onGallery={onGallery}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
