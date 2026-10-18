import LottieView from "lottie-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface FilePermiProps {
  animationPaht: "Broken Mic.json" | "Camera Pop-Up.json" | "Open Folder.json";
  title: "Camera" | "Microphone" | "Folder";
  content: string;
  requreFunction: () => Promise<boolean>;
}
const FilePermissions = ({
  animationPaht,
  content,
  title,
  requreFunction,
}: FilePermiProps) => {
  const animationsMap = {
    "Broken Mic.json": require("@/assets/animations/Broken Mic.json"),
    "Camera Pop-Up.json": require("@/assets/animations/Camera Pop-Up.json"),
    "Open Folder.json": require("@/assets/animations/Open Folder.json"),
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "space-evenly",
          gap: 20,
        }}
      >
        <View
          style={{
            backgroundColor: "#041cf5e8",
            width: 250,
            height: 250,
            borderRadius: "50%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LottieView
            autoPlay
            source={animationsMap[animationPaht as keyof typeof animationsMap]}
            loop={false}
            style={{ width: 200, height: 200 }}
          />
        </View>
        <View
          style={{
            gap: 15,
            marginTop: -50,
            alignItems: "center",
            width: "6 0%",
          }}
        >
          <Text style={{ fontSize: 30, fontWeight: "600", letterSpacing: 1.5 }}>
            Enable {title}kw
          </Text>
          <Text
            style={{
              alignSelf: "center",
              color: "gray",
              letterSpacing: 1,
              textAlign: "center",
            }}
          >
            {content}
          </Text>
        </View>
        <View style={{ gap: 15, alignItems: "center" }}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={{
              width: 200,
              height: 48,
              backgroundColor: "rgb(16, 88, 223)",
              alignItems: "center",
              borderRadius: 17,
              justifyContent: "center",
            }}
            onPress={requreFunction}
          >
            <Text
              style={{
                letterSpacing: 1.5,
                color: "#e0e0e0",
                fontWeight: "700",
              }}
            >
              Allow
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            style={{
              width: 200,
              height: 48,
              backgroundColor: "rgba(85, 85, 87, 0.06)",
              alignItems: "center",
              borderRadius: 17,
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                letterSpacing: 1.5,
                color: "#221f1fb2",
                fontWeight: "700",
              }}
            >
              Maybe later
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default FilePermissions;
