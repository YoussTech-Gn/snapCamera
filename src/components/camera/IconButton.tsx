import { Ionicons } from "@expo/vector-icons";
import { SFSymbol, SymbolView } from "expo-symbols";
import { StyleProp, TouchableOpacity, ViewStyle } from "react-native";

const CONTAINER_PADDING = 10;
const CONTAINER_WIDTH = 45;
const CONTAINER_HEIGHT = CONTAINER_WIDTH;
const ICON_SIZE = 40;
interface IconsProps {
  isoName?: SFSymbol;
  //   androidName: ComponentProps<typeof Ionicons>;
  androidName: keyof typeof Ionicons.glyphMap;
  containerStyle?: StyleProp<ViewStyle>;
  onPress: () => void;
  dimension?: { widht: number; height: number };
  opacity?: number;
}

const IconButton = ({
  androidName,
  containerStyle,
  dimension,
  isoName,
  onPress,
  opacity,
}: IconsProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        {
          // backgroundColor: "#1a030350",
          // padding: CONTAINER_PADDING,
          // borderRadius: (CONTAINER_WIDTH + CONTAINER_PADDING * 2) / 2,
          width: CONTAINER_WIDTH,
          height: CONTAINER_HEIGHT,
          justifyContent: "center",
          alignItems: "center",
        },
        containerStyle,
      ]}
      activeOpacity={opacity}
    >
      <SymbolView
        name={isoName as SFSymbol}
        style={
          dimension ? { width: dimension.widht, height: dimension.height } : {}
        }
        tintColor={"white"}
        size={ICON_SIZE}
        fallback={
          <Ionicons size={ICON_SIZE} name={androidName} color={"white"} />
        }
        animationSpec={{
          effect: {
            type: "bounce",
          },
        }}
      />
    </TouchableOpacity>
  );
};

export default IconButton;
