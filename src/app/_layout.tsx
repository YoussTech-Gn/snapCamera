import { Slot } from "expo-router";

export default function TabLayout() {
  return (
    // <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
    <Slot />
    // </ThemeProvider>
  );
}
