import Chip from "@/components/core/chip";
import { basePathImageW500 } from "@/constants/helper";
import { ICardMoviesProps } from "@/types/propstypes";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function CardMovies({
  image,
  inlineCaption,
  styleCard,
}: ICardMoviesProps) {
  const { dataGenres, title } = inlineCaption || {};
  const {
    width = 350,
    height = 320,
    withGradientBg = true,
    touchable,
  } = styleCard || {};

  const CardProvider = ({ children }: { children: React.ReactNode }) => {
    if (touchable) {
      return (
        <TouchableOpacity
          className="rounded-xl mr-4 overflow-hidden"
          style={{ width, height }}
        >
          {children}
        </TouchableOpacity>
      );
    }

    return (
      <View
        className="rounded-xl mr-4 overflow-hidden"
        style={{ width, height }}
      >
        {children}
      </View>
    );
  };

  return (
    <CardProvider>
      <Image
        className="w-full h-full"
        resizeMode="cover"
        source={{
          uri: `${basePathImageW500}${image}`,
        }}
      />

      {withGradientBg && (
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.9)"]}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
          }}
        />
      )}

      {inlineCaption && (
        <View className="absolute bottom-6 left-5 right-5 gap-3">
          <View>
            <Text
              className="text-2xl font-semibold text-white"
              numberOfLines={2}
            >
              {title}
            </Text>

            <View className="flex flex-row flex-wrap gap-1 mt-2">
              {dataGenres?.slice(0, 3).map((g) => (
                <Chip key={g.id} title={g?.name || ""} />
              ))}
            </View>
          </View>

          <TouchableOpacity className="py-2 px-4 rounded-xl bg-white self-start">
            <Text className="text-black text-sm font-semibold">
              Lihat Sekarang
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </CardProvider>
  );
}
