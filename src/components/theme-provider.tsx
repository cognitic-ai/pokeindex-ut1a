import * as AC from "@bacons/apple-colors";
import {
  DefaultTheme,
  ThemeProvider as RNTheme,
} from "@react-navigation/native";
import { useColorScheme } from "react-native";

const useScheme =
  process.env.EXPO_OS === "web" ? () => "light" : useColorScheme;

export function ThemeProvider(props: { children: React.ReactNode }) {
  const colorScheme = useScheme();
  const dark = colorScheme === "dark";

  return (
    <RNTheme
      value={{
        dark,
        colors: {
          primary: AC.systemBlue,
          notification: AC.systemRed,
          background: AC.systemGroupedBackground,
          card: AC.secondarySystemGroupedBackground,
          text: AC.label,
          border: AC.separator,
        },
        fonts: DefaultTheme.fonts,
      }}
    >
      {props.children}
    </RNTheme>
  );
}
