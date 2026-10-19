import { useIsfristTime } from "@/hooks/useFristTime";
import { Redirect } from "expo-router";
import { Text, View } from "react-native";

function RootIndex() {
  const { isFirstTime, loading } = useIsfristTime();
  if (isFirstTime) return <Redirect href={"/(requires)"} />;
  if (loading) return <></>;
  if (!isFirstTime) return <Redirect href={"/(tabs)"} />;
  return (
    <View>
      <Text>Welcome to your Office</Text>
    </View>
  );
}

export default RootIndex;
