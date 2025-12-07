import Footer from "@/components/core/footer";
import TanstackProvider from "@/providers/tanstack-provider";
import { Stack } from "expo-router";
import { View } from "react-native";
import "../global.css";

export default function RootLayout() {
  return (
    <TanstackProvider>
      <View className="flex-1 bg-black">
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
        <Footer />
      </View>
    </TanstackProvider>
  );
}
