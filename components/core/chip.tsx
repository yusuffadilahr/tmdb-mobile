import { Text, View } from "react-native";

export default function Chip({ title }: { title: string }) {
  return (
    <View className="py-2 px-3 bg-neutral-700 rounded-xl mr-2">
      <Text className="text-white text-sm">{title}</Text>
    </View>
  );
}
