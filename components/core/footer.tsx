import { Ionicons } from "@expo/vector-icons";
import { Href, Link, usePathname } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Footer() {
  const pathname = usePathname();

  const navItems = [
    { icon: "home", label: "Home", href: "/" },
    { icon: "search", label: "Search", href: "/search" },
    { icon: "film", label: "Movies", href: "/explore" },
    { icon: "bookmark", label: "Saved", href: "/saved" },
    { icon: "person", label: "Profile", href: "/profile" },
  ];

  return (
    <View className="border-t border-neutral-800 bg-black">
      <View className="flex-row justify-around items-center py-2 pb-safe">
        {navItems.map((item) => {
          const isActive = pathname === item.href; 

          return (
            <Link href={item.href as Href} key={item.href} asChild>
              <TouchableOpacity
                className="items-center py-2 px-3"
                activeOpacity={0.7}
              >
                <Ionicons
                  name={
                    isActive
                      ? (item.icon as any)
                      : (`${item.icon}-outline` as any)
                  }
                  size={24}
                  color={isActive ? "#ef4444" : "#666"}
                />
                <Text
                  className={`text-xs mt-1 ${
                    isActive ? "text-red-500 font-semibold" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            </Link>
          );
        })}
      </View>
    </View>
  );
}
