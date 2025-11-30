// src/screens/CategoriesScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const ORANGE = "#FF6B00";
const DARK_BLUE = "#011638";

const CategoriesScreen = ({ navigation }) => {
  const categories = [
    { id: 1, name: "Tecnología", icon: "laptop-outline", color: "#5D9CEC" },
    { id: 2, name: "Moda y Accesorios", icon: "shirt-outline", color: "#ED5565" },
    { id: 3, name: "Hogar", icon: "home-outline", color: "#48CFAD" },
    { id: 4, name: "Deportes", icon: "football-outline", color: "#FC6E51" },
    { id: 5, name: "Libros y Papelería", icon: "book-outline", color: "#A0D468" },
    { id: 6, name: "Electrodomésticos", icon: "tv-outline", color: "#FFCE54" },
    { id: 7, name: "Belleza y Cuidado", icon: "sparkles-outline", color: "#EC87C0" },
    { id: 8, name: "Juguetes", icon: "game-controller-outline", color: "#4FC1E9" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => console.log("Menú")}>
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Categorías</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Explora todas las categorías</Text>
        
        <View style={styles.categoriesGrid}>
          {categories.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryCard}>
              <View style={[styles.iconContainer, { backgroundColor: category.color + "20" }]}>
                <Ionicons name={category.icon} size={32} color={category.color} />
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: DARK_BLUE,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFF",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: DARK_BLUE,
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  categoryCard: {
    width: "48%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: "600",
    color: DARK_BLUE,
    textAlign: "center",
  },
});