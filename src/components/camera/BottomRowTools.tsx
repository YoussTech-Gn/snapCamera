import { Colors } from "@/constants/theme";
import { CameraMode } from "expo-camera";
import { Dispatch, SetStateAction } from "react";
import { StyleSheet, Text, View } from "react-native";
import IconButton from "./IconButton";

interface Props {
  setMode: Dispatch<SetStateAction<CameraMode>>;
  cameraMode: CameraMode;
}

function BottomRowTools({ setMode, cameraMode }: Props) {
  const changeMode = (mode: CameraMode = "picture") => {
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
        <Text style={setStyle.text} onPress={() => changeMode}>
          PHOTO
        </Text>
        <Text style={setStyle.text} onPress={() => changeMode("video")}>
          VIDEO
        </Text>
      </View>
      <View
        style={[setStyle.bottomContainer, setStyle.directionRowItemsCenter]}
      >
        <IconButton androidName="images-outline" onPress={() => {}} />
        <IconButton androidName="radio-button-on-outline" onPress={() => {}} />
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
    fontWeight: "700",
  },
});
