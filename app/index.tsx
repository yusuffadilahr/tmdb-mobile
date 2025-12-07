import CardMovies from "@/components/core/card-movies";
import Chip from "@/components/core/chip";
import { authHeaders } from "@/constants/helper";
import { axiosInstance } from "@/constants/instance";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TMDBGenres, TMDBNowPlaying, TMDBUpcomingMovie } from "../types";

export default function Page() {
  const refSection = useRef(null);
  const [visible, setVisible] = useState<boolean>(false);

  const { data: dataUpcomingResponse, isLoading } = useQuery<TMDBUpcomingMovie>(
    {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      staleTime: 5 * 60 * 1000,
      retry: 1,
      retryDelay: 1000,
      queryKey: ["upcoming_keys"],
      queryFn: async () => {
        return (
          await axiosInstance.get("/3/movie/upcoming", {
            ...authHeaders,
            params: {
              language: "id-ID",
              page: 1,
            },
          })
        )?.data;
      },
    }
  );

  const { data: dataGenresResponse, isLoading: loadingGenres } = useQuery<{
    genres: TMDBGenres[];
  }>({
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 5 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
    queryKey: ["genres"],
    queryFn: async () => {
      return (
        await axiosInstance.get("/3/genre/movie/list", {
          ...authHeaders,
          params: {
            language: "id-ID",
          },
        })
      )?.data;
    },
  });

  const { data: dataNowPlayingResponse, isLoading: loadingNowPlaying } =
    useQuery<TMDBNowPlaying>({
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      staleTime: 5 * 60 * 1000,
      retry: 1,
      retryDelay: 1000,
      queryKey: ["now_playing"],
      queryFn: async () => {
        return (
          await axiosInstance.get("/3/movie/now_playing", {
            ...authHeaders,
            params: { language: "id-ID", page: 1 },
          })
        ).data;
      },
    });

  const { results: dataUpcoming } = dataUpcomingResponse || {};
  const { genres: dataGenres } = dataGenresResponse || {};
  const { results: dataNowPlaying } = dataNowPlayingResponse || {};

  if (isLoading) {
    return (
      <SafeAreaView className="bg-black flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#fff" />
        <Text className="text-white mt-4">Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="bg-black flex-1">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="mt-4">
          <Text className="text-white text-2xl font-bold px-5 mb-4">
            Upcoming Movies
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {dataUpcoming?.map((mov, idx) => {
              const dataGenresById =
                !!dataGenres && dataGenres?.length > 0
                  ? dataGenres?.filter((v) => mov?.genre_ids?.includes(v?.id))
                  : [];

              return (
                <CardMovies
                  key={idx}
                  image={mov?.poster_path || ""}
                  inlineCaption={{
                    dataGenres: dataGenresById,
                    title: mov?.original_title,
                  }}
                />
              );
            })}
          </ScrollView>
        </View>

        <View className="mt-6 mb-4">
          <Text className="text-white text-xl font-bold px-5 mb-3">
            Browse by Genre
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 10 }}
          >
            {[{ id: 0, name: "Semua" }, ...(dataGenres || [])]?.map(
              (genre, idx) => (
                <TouchableOpacity key={idx}>
                  <Chip title={genre?.name || ""} />
                </TouchableOpacity>
              )
            )}
          </ScrollView>
        </View>

        <View className="mt-4">
          <Text className="text-white text-xl font-bold px-5 mb-4">
            Now Playing
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 10 }}
          >
            {dataNowPlaying?.map((now, idx) => {
              return (
                <View key={idx}>
                  <CardMovies
                    key={idx}
                    image={now?.poster_path || ""}
                    styleCard={{
                      width: 100,
                      height: 80,
                      withGradientBg: false,
                      touchable: true,
                    }}
                  />
                  <View className="mt-1 flex flex-row gap-2 items-center justify-center flex-1 mr-3">
                    <Ionicons name={"star"} size={16} color={"#eab308"} />
                    <Text className="text-white text-sm">
                      {now?.vote_average}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
