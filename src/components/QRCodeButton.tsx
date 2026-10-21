import { Text, TouchableOpacity } from "react-native";
import IconButton from "./camera/IconButton";

interface Props {
  handleQRCode: () => void;
}
const QRCodeButton = ({ handleQRCode }: Props) => {
  return (
    <TouchableOpacity
      onPress={handleQRCode}
      style={{
        width: 210,
        alignItems: "center",
        top: "50%",
        alignSelf: "center",
        padding: 8,
        borderWidth: 3,
        borderRadius: 10,
        borderStyle: "dashed",
        // gap: 3,
        borderColor: "#ffffff7c",
      }}
      activeOpacity={0.9}
    >
      <IconButton
        androidName="qr-code-outline"
        onPress={() => {}}
        opacity={0.9}
      />
      <Text style={{ fontWeight: "bold", color: "#ffffffc9" }}>
        Qr Code Detected
      </Text>
    </TouchableOpacity>
  );
};

export default QRCodeButton;
