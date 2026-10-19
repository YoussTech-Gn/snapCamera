import { Colors } from "@/constants/theme";
import { CameraMode } from "expo-camera";
import { Dispatch, SetStateAction } from "react";
import { StyleSheet, Text, View } from "react-native";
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
  const changeMode = (mode: CameraMode) => {
    setMode(mode);
  };
  return (
    <View
      style={{
        backgroundColor: "#000",
        position: "absolute",
        height: "30%",
        zIndex: 2222,
        bottom: 0,
        width: "100%",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          width: "100%",
          top: 40,
          // backgroundColor: "red",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 15,
        }}
      >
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
        <IconButton androidName="images-outline" onPress={() => {}} />
        <IconButton
          androidName={
            isRecording
              ? "stop-circle"
              : cameraMode === "video"
                ? "videocam"
                : "radio-button-on-outline"
          }
          onPress={onCapture}
        />
        <IconButton androidName="camera-reverse-outline" onPress={() => {}} />
      </View>
    </View>
  );
}

export default BottomRowTools;

const setStyle = StyleSheet.create({
  directionRowItemsCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
  },
  bottomContainer: {
    width: "90%",
    justifyContent: "space-between",
    // position: "absolute",
    // alignSelf: "center",
    // bottom: 10,
    // padding: 100,
  },
  text: {
    letterSpacing: 1.5,
    fontSize: 20,
    color: Colors.dark.text,
    // fontWeight: ,[]
  },
});
