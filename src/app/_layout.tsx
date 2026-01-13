import { ThemeProvider } from "@/components/theme-provider";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs as WebTabs } from "expo-router/tabs";
import {
  Icon,
  Label,
  NativeTabs,
  VectorIcon,
} from "expo-router/unstable-native-tabs";
import { Platform, useWindowDimensions } from "react-native";

export default function Layout() {
  const { width } = useWindowDimensions();

  const isMd = width >= 768;
  const isLg = width >= 1024;

  return (
    <ThemeProvider>
      {process.env.EXPO_OS === "web" ? (
        <WebTabs
          screenOptions={{
            headerShown: false,
            ...(isMd
              ? {
                  tabBarPosition: "left",
                  tabBarVariant: "material",
                  tabBarLabelPosition: isLg ? undefined : "below-icon",
                }
              : {
                  tabBarPosition: "bottom",
                }),
          }}
        >
          <WebTabs.Screen
            name="(index)"
            options={{
              title: "Pokédex",
              tabBarIcon: (props) => <MaterialIcons {...props} name="catching-pokemon" />,
            }}
          />
          <WebTabs.Screen
            name="(info)"
            options={{
              title: "Favorites",
              tabBarIcon: (props) => <MaterialIcons {...props} name="favorite" />,
            }}
          />
        </WebTabs>
      ) : (
        <NativeTabs>
          <NativeTabs.Trigger name="(index)">
            <Label>Pokédex</Label>
            <Icon
              {...Platform.select({
                ios: { sf: { default: "list.bullet.rectangle", selected: "list.bullet.rectangle.fill" } },
                default: {
                  src: <VectorIcon family={MaterialIcons} name="catching-pokemon" />,
                },
              })}
            />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="(info)">
            <Label>Favorites</Label>
            <Icon
              {...Platform.select({
                ios: { sf: { default: "heart", selected: "heart.fill" } },
                default: {
                  src: <VectorIcon family={MaterialIcons} name="favorite" />,
                },
              })}
            />
          </NativeTabs.Trigger>
        </NativeTabs>
      )}
    </ThemeProvider>
  );
}
