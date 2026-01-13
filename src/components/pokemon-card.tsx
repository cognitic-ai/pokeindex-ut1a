import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Pokemon, TYPE_COLORS } from "../data/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link href={`/pokemon/${pokemon.id}`} asChild>
      <Pressable
        style={({ pressed }) => ({
          backgroundColor: AC.secondarySystemGroupedBackground,
          borderRadius: 16,
          borderCurve: "continuous",
          padding: 16,
          opacity: pressed ? 0.7 : 1,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        })}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
          <Image
            source={{ uri: pokemon.sprite }}
            style={{ width: 80, height: 80 }}
            contentFit="contain"
          />
          <View style={{ flex: 1, gap: 8 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text style={{ fontSize: 18, fontWeight: "600", color: AC.label }}>
                {pokemon.name}
              </Text>
              <Text style={{ fontSize: 14, color: AC.secondaryLabel }}>
                #{pokemon.id.toString().padStart(3, "0")}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
              {pokemon.types.map((type) => (
                <View
                  key={type}
                  style={{
                    backgroundColor: TYPE_COLORS[type],
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 12,
                    borderCurve: "continuous",
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: 12,
                      fontWeight: "600",
                      textTransform: "capitalize",
                    }}
                  >
                    {type}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
