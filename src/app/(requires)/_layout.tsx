import { Stack } from "expo-router";

const RequireLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="micro" />
      <Stack.Screen name="folder" />
    </Stack>
  );
};

export default RequireLayout;
