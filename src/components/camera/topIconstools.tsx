import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Dispatch, SetStateAction } from "react";
import { Text, View } from "react-native";

interface Props {
  flashMode: boolean;
  setFlash: Dispatch<SetStateAction<boolean>>;
  isRecording: boolean;
  duration: number;
}

// 65 ثانية -> "01:05" ، و 3700 ثانية -> "1:01:40"
const formatTime = (total: number) => {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};

const TopIconsTools = ({
  flashMode,
  setFlash,
  isRecording,
  // cameraMode,
  duration,
}: Props) => {
  // const [seconds, setSeconds] = useState(0);

  // useEffect(() => {
  //   if (!isRecording) {
  //     setSeconds(0); // صفّر العداد عند التوقف
  //     return;
  //   }
  //   const id = setInterval(() => {
  //     setSeconds((prev) => prev + 1);
  //   }, 1000);

  //   return () => clearInterval(id); // أطفئ المؤقت القديم
  // }, [isRecording]);

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        width: "100%",
        height: 100,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
        paddingHorizontal: 20,
        paddingBottom: 15,
        backgroundColor: Colors.dark.background,
      }}
    >
      <Ionicons
        name={flashMode ? "flash-outline" : "flash-off-outline"}
        size={28}
        color={Colors.dark.text}
        onPress={() => setFlash((prev) => !prev)}
      />
      {isRecording && (
        <Text style={{ color: "#e9e9e9", fontSize: 18, fontWeight: "700" }}>
          {formatTime(duration)}
        </Text>
      )}
    </View>
  );
};

export default TopIconsTools;
