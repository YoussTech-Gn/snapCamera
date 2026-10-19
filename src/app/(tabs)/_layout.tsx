import { Stack } from "expo-router";

const TabsLayout = () => {
  //   const colorSchema = useColorScheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        // headerTintColor: Colors[colorSchema ?? "light"].background,
      }}
    >
      <Stack.Screen name="index" options={{ statusBarAnimation: "slide" }} />
    </Stack>
  );
};

export default TabsLayout;
