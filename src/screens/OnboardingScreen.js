// src/screens/OnboardingScreen.jsx
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

// 🎨 Constantes de color (DECLARADAS UNA SOLA VEZ)
const ORANGE = "#FF6B00";
const DARK_BLUE = "#011638";
const LIGHT_GRAY = "#E0E0E0";

const slides = [
  { key: "welcome", type: "welcome" },
  { key: "ideas", type: "ideas" },
  { key: "benefits", type: "benefits" },
];

const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const insets = useSafeAreaInsets();

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems?.length) setCurrentIndex(viewableItems[0].index ?? 0);
  });
  const viewabilityConfig = { viewAreaCoveragePercentThreshold: 50 };

  const handleNext = () => {
    const last = currentIndex === slides.length - 1;
    if (!last) {
      const next = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: next });
      setCurrentIndex(next);
    } else {
      navigation.navigate("Login");
    }
  };

  const handleSkip = () => navigation.navigate("Login");

  const buttonLabel =
    currentIndex === 0 ? "Empezar" : currentIndex === slides.length - 1 ? "Continuar" : "Siguiente";

  const renderSlide = ({ item }) => {
    if (item.type === "welcome") {
      return (
        <View style={[styles.slide, { width }]}>
          <Text style={styles.brand}>Kendra</Text>
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={styles.bigTitle}>¡Hola!</Text>
            <Text style={styles.bigTitle}>Soy</Text>
            <Text style={[styles.bigTitle, { color: ORANGE }]}>Kendra</Text>

            <Image
              source={require("../../assets/kendra-squirrel.png")}
              style={styles.imageBig}
              resizeMode="contain"
            />
          </View>
        </View>
      );
    }

    if (item.type === "ideas") {
      return (
        <View style={[styles.slide, { width }]}>
          <Text style={styles.title}>
            ¡Organiza tus ideas,{"\n"}impulsa tus proyectos!
          </Text>

          <Image
            source={require("../../assets/kendra-squirrel.png")}
            style={styles.image}
            resizeMode="contain"
          />

          <Text style={styles.subtitle}>
            Kendra es tu aliada para encontrar productos de papelería, tecnología
            y más, de forma fácil y rápida.
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.slide, { width }]}>
        <Text style={styles.title}>Pide lo que necesitas{"\n"}sin complicarte</Text>

        <Image
          source={require("../../assets/kendra-squirrel.png")}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.subtitle}>
          Explora tiendas, compara productos y recibe tus compras con el apoyo de Kendra.
          Tú sueñas el proyecto, Kendra lo hace por ti.
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.root}>
      {/* blobs al fondo */}
      <View style={[styles.blob, styles.blobTopLeft]} pointerEvents="none" />
      <View style={[styles.blob, styles.blobBottomRight]} pointerEvents="none" />

      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <FlatList
          ref={flatListRef}
          data={slides}
          keyExtractor={(it) => it.key}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          renderItem={renderSlide}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={viewabilityConfig}
          style={{ flexGrow: 0 }}
        />

        <View style={[styles.bottomArea, { paddingBottom: insets.bottom + 16 }]}>
          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>{buttonLabel}</Text>
          </TouchableOpacity>

          <View style={styles.dotsContainer}>
            {slides.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === currentIndex ? styles.dotActive : styles.dotInactive]}
              />
            ))}
          </View>

          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipText}>Saltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, alignItems: "center", justifyContent: "space-between" },
  slide: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: "center",
  },
  brand: { fontSize: 20, fontWeight: "700", color: DARK_BLUE, marginBottom: 40 },
  bigTitle: { fontSize: 32, fontWeight: "800", color: DARK_BLUE, textAlign: "center" },
  title: { fontSize: 24, fontWeight: "700", color: DARK_BLUE, textAlign: "center", marginBottom: 24 },
  image: { width: 240, height: 240, marginBottom: 16 },
  imageBig: { width: 260, height: 260, marginTop: 24 },
  subtitle: { fontSize: 14, textAlign: "center", color: "#666", lineHeight: 20, marginTop: 8 },
  bottomArea: { width: "100%", paddingHorizontal: 24, alignItems: "center" },
  button: {
    width: "100%", paddingVertical: 14, borderRadius: 30, backgroundColor: ORANGE,
    alignItems: "center", shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  dotsContainer: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 16 },
  dot: { height: 8, borderRadius: 4, marginHorizontal: 4 },
  dotActive: { width: 18, backgroundColor: ORANGE },
  dotInactive: { width: 8, backgroundColor: LIGHT_GRAY },
  skipText: { marginTop: 8, fontSize: 14, color: DARK_BLUE, textDecorationLine: "underline" },
  blob: { position: "absolute", width: 240, height: 240, borderRadius: 120, opacity: 0.9, zIndex: -1 },
  blobTopLeft: { top: -100, left: -100, backgroundColor: ORANGE },
  blobBottomRight: { bottom: -100, right: -100, backgroundColor: DARK_BLUE },
});
