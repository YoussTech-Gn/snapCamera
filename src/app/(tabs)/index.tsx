import BottomRowTools from "@/components/camera/BottomRowTools";
import TopIconstools from "@/components/camera/topIconstools";
import QRCodeButton from "@/components/QRCodeButton";
import { openNativePhotosApp } from "@/utils/openNativePhotosApp";
import {
  BarcodeScanningResult,
  CameraMode,
  CameraType,
  CameraView,
} from "expo-camera";
import { Asset, requestPermissionsAsync } from "expo-media-library";
import {
  openBrowserAsync,
  WebBrowserPresentationStyle,
} from "expo-web-browser";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function TabsHome() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("picture");
  const [facing, setFacing] = useState<CameraType>("back");
  const [isRecording, setIsRecording] = useState(false);
  const [flashMode, setFlashMode] = useState(false);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<boolean>(true);
  const [isBrowser, setIsBrowser] = useState<boolean>(true);
  const [qrCodeDetected, setQRCode] = useState<BarcodeScanningResult>();
  // const timeOutRef = useRef<Time>()
  // احفظ الملف في مكتبة الهاتف بعد طلب الصلاحية المحددة فقط
  const saveToLibrary = async (uri: string) => {
    const { status } = await requestPermissionsAsync(false, ["photo", "video"]);
    if (status !== "granted") return;
    await Asset.create(uri);
  };

  const onFlip = () => {
    if (isRecording) return; // قلب الكاميرا يوقف التسجيل حسب التوثيق
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo) await saveToLibrary(photo.uri);
  };

  const toggleRecording = async () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
      return;
    }
    setDuration(0);
    setIsRecording(true);
    const video = await cameraRef.current?.recordAsync();
    setIsRecording(false);
    if (video) await saveToLibrary(video.uri);
  };

  const onCapture = () => {
    if (!ready) return; // انتظر onCameraReady
    if (cameraMode === "picture") takePhoto();
    else toggleRecording();
  };

  const onGallery = async () => {
    // const result = await ImagePicker.launchImageLibraryAsync({
    //   mediaTypes: ["images", "videos"],
    //   // allowsEditing: true,
    //   allowsMultipleSelection: true,
    // });
    // if (!result.canceled) {
    //   console.log(result.assets[0].uri);
    // }
    await openNativePhotosApp();
  };
  const handleOpenQR = async () => {
    setIsBrowser(true);
    const browserResult = await openBrowserAsync(
      qrCodeDetected?.data as string,
      {
        presentationStyle: WebBrowserPresentationStyle.FORM_SHEET,
      },
    );
    if (browserResult.type === "cancel") {
      setIsBrowser(false);
    }
  };

  const onScanned = (scannedDetails: BarcodeScanningResult) => {
    if (scannedDetails.data) {
      console.log(scannedDetails);
      setActive(false);
      setQRCode(scannedDetails);
    }
  };
  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        mode={cameraMode}
        mirror
        flash={flashMode ? "on" : "off"}
        enableTorch={flashMode && cameraMode === "video"}
        onCameraReady={() => setReady(true)}
        onRecordingProgress={(e) => setDuration(Math.floor(e.duration))}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={onScanned}
        active={active}
      />
      {qrCodeDetected ? <QRCodeButton handleQRCode={handleOpenQR} /> : null}
      <TopIconstools
        flashMode={flashMode}
        setFlash={setFlashMode}
        isRecording={isRecording}
        duration={duration}
      />
      <BottomRowTools
        cameraMode={cameraMode}
        setMode={setCameraMode}
        isRecording={isRecording}
        onCapture={onCapture}
        onFlip={onFlip}
        onGallery={onGallery}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
