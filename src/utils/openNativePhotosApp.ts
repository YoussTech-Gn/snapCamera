import * as Linking from "expo-linking";
import { Alert, Platform } from "react-native";

const openNativePhotosApp = async () => {
  try {
    if (Platform.OS === "ios") {
      // iOS has a shortcut redirect scheme specifically for the native Photos app
      const iosUrl = "sms:+123456789";
      const canOpen = await Linking.canOpenURL(iosUrl);

      if (canOpen) {
        await Linking.openURL(iosUrl);
      } else {
        Alert.alert("Error", "Cannot open Photos app directly.");
      }
    } else if (Platform.OS === "android") {
      // Android uses content schemes or direct deep links depending on the manufacturer's gallery app
      const androidUrl = "sms:+123456789";
      const canOpen = await Linking.canOpenURL(androidUrl);

      if (canOpen) {
        await Linking.openURL(androidUrl);
      } else {
        // Fallback option for generic Android intent if the content scheme isn't captured
        Alert.alert("Notice", "Opening generic media storage.");
        await Linking.openURL("content://");
      }
    }
  } catch (error) {
    Alert.alert("Error", "Could not open the native gallery app.");
    console.error(error);
  }
};

export { openNativePhotosApp };
