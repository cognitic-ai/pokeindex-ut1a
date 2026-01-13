import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { POKEMON_DATA, TYPE_COLORS } from "../../../data/pokemon";

export default function PokemonDetailRoute() {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();
  const pokemon = POKEMON_DATA.find((p) => p.id === Number(id));

  useEffect(() => {
    if (pokemon) {
      navigation.setOptions({
        title: pokemon.name,
      });
    }
  }, [pokemon, navigation]);

  if (!pokemon) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: AC.systemGroupedBackground,
        }}
      >
        <Text style={{ fontSize: 18, color: AC.secondaryLabel }}>
          Pokémon not found
        </Text>
      </View>
    );
  }

  const maxStat = 255;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        backgroundColor: AC.systemGroupedBackground,
      }}
    >
      <View style={{ padding: 16, gap: 24 }}>
        {/* Pokemon Image */}
        <View
          style={{
            backgroundColor: AC.secondarySystemGroupedBackground,
            borderRadius: 24,
            borderCurve: "continuous",
            padding: 32,
            alignItems: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <Image
            source={{ uri: pokemon.sprite }}
            style={{ width: 200, height: 200 }}
            contentFit="contain"
          />
          <Text
            style={{
              fontSize: 32,
              fontWeight: "700",
              color: AC.label,
              marginTop: 16,
            }}
          >
            {pokemon.name}
          </Text>
          <Text style={{ fontSize: 18, color: AC.secondaryLabel }}>
            #{pokemon.id.toString().padStart(3, "0")}
          </Text>
        </View>

        {/* Types */}
        <View
          style={{
            backgroundColor: AC.secondarySystemGroupedBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 16,
            gap: 12,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", color: AC.label }}>
            Type
          </Text>
          <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
            {pokemon.types.map((type) => (
              <View
                key={type}
                style={{
                  backgroundColor: TYPE_COLORS[type],
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 16,
                  borderCurve: "continuous",
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontSize: 16,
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

        {/* About */}
        <View
          style={{
            backgroundColor: AC.secondarySystemGroupedBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 16,
            gap: 12,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", color: AC.label }}>
            About
          </Text>
          <Text style={{ fontSize: 15, color: AC.secondaryLabel, lineHeight: 22 }}>
            {pokemon.description}
          </Text>
          <View style={{ flexDirection: "row", gap: 24, marginTop: 8 }}>
            <View style={{ gap: 4 }}>
              <Text style={{ fontSize: 13, color: AC.tertiaryLabel }}>
                Height
              </Text>
              <Text style={{ fontSize: 17, fontWeight: "600", color: AC.label }}>
                {pokemon.height} m
              </Text>
            </View>
            <View style={{ gap: 4 }}>
              <Text style={{ fontSize: 13, color: AC.tertiaryLabel }}>
                Weight
              </Text>
              <Text style={{ fontSize: 17, fontWeight: "600", color: AC.label }}>
                {pokemon.weight} kg
              </Text>
            </View>
          </View>
        </View>

        {/* Base Stats */}
        <View
          style={{
            backgroundColor: AC.secondarySystemGroupedBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 16,
            gap: 16,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", color: AC.label }}>
            Base Stats
          </Text>
          {Object.entries({
            HP: pokemon.stats.hp,
            Attack: pokemon.stats.attack,
            Defense: pokemon.stats.defense,
            "Sp. Atk": pokemon.stats.specialAttack,
            "Sp. Def": pokemon.stats.specialDefense,
            Speed: pokemon.stats.speed,
          }).map(([stat, value]) => (
            <View key={stat} style={{ gap: 6 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={{ fontSize: 15, color: AC.secondaryLabel, minWidth: 70 }}>
                  {stat}
                </Text>
                <Text style={{ fontSize: 15, fontWeight: "600", color: AC.label }}>
                  {value}
                </Text>
              </View>
              <View
                style={{
                  height: 6,
                  backgroundColor: AC.quaternarySystemFill,
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    height: "100%",
                    width: `${(value / maxStat) * 100}%`,
                    backgroundColor: AC.systemBlue,
                    borderRadius: 3,
                  }}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
