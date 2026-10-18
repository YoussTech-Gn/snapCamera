import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function TabsHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Link href="/(requires)" style={styles.link}>
        Open permissions screen
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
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
