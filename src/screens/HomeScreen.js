// src/screens/HomeScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

const ORANGE = "#FF6B00";
const DARK_BLUE = "#011638";

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: 1, name: "Tecnología", icon: "📱" },
    { id: 2, name: "Moda", icon: "👕" },
    { id: 3, name: "Servicios", icon: "🛠️" },
    { id: 4, name: "Ofertas", icon: "🏷️" },
  ];

  const todayProducts = [
    { id: 1, name: "Tecnología", price: "$77.99", image: "🎧" },
    { id: 2, name: "Manera Dalos", price: "$7.99", discount: "$9.99", image: "☕" },
    { id: 3, name: "Oervices", price: "$3.99", image: "🖊️" },
  ];

  const exploreCategories = [
    { id: 1, name: "Electrodomésticos", image: "📱" },
    { id: 2, name: "Libros y Papelería", image: "📚" },
    { id: 3, name: "Mochilas y Bolsos", image: "🎒" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.blobTopRight} />
        
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => console.log("Menú")}
        >
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Kendra</Text>

        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color="#FFF" />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar productos, tiendas, servicios..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Banner de ofertas */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>MEGA OFERTAS:</Text>
            <Text style={styles.bannerSubtitle}>Hasta 50% DCTO</Text>
          </View>
          <TouchableOpacity style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Categorías principales */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryChip}>
              <Ionicons
                name={
                  cat.name === "Tecnología"
                    ? "laptop-outline"
                    : cat.name === "Moda"
                    ? "shirt-outline"
                    : cat.name === "Servicios"
                    ? "construct-outline"
                    : "pricetag-outline"
                }
                size={18}
                color={DARK_BLUE}
              />
              <Text style={styles.categoryChipText}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Para ti hoy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Para ti hoy</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsContainer}
          >
            {todayProducts.map((product) => (
              <TouchableOpacity key={product.id} style={styles.productCard}>
                <View style={styles.productImage}>
                  <Text style={styles.productEmoji}>{product.image}</Text>
                </View>
                <Text style={styles.productName}>{product.name}</Text>
                <View style={styles.productPriceContainer}>
                  <Text style={styles.productPrice}>{product.price}</Text>
                  {product.discount && (
                    <Text style={styles.productDiscount}>{product.discount}</Text>
                  )}
                </View>
                <TouchableOpacity style={styles.addButton}>
                  <Ionicons name="add" size={16} color="#FFF" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Explora por categorías */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explora por Categorías</Text>
          <View style={styles.exploreCategoriesGrid}>
            {exploreCategories.map((cat) => (
              <TouchableOpacity key={cat.id} style={styles.exploreCategoryCard}>
                <View style={styles.exploreCategoryImage}>
                  <Text style={styles.exploreCategoryEmoji}>{cat.image}</Text>
                </View>
                <Text style={styles.exploreCategoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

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
    position: "relative",
    overflow: "hidden",
  },
  blobTopRight: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: ORANGE,
    top: -40,
    right: -40,
    opacity: 0.9,
  },
  menuButton: {
    zIndex: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFF",
    zIndex: 2,
  },
  notificationButton: {
    position: "relative",
    zIndex: 2,
  },
  notificationBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: ORANGE,
    borderRadius: 10,
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationBadgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFF",
    gap: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },
  filterButton: {
    width: 44,
    height: 44,
    backgroundColor: "#5D9CEC",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
  banner: {
    backgroundColor: ORANGE,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerContent: {},
  bannerTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
  bannerSubtitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "800",
  },
  bannerButton: {
    backgroundColor: "#FFF",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  bannerButtonText: {
    fontSize: 20,
    color: ORANGE,
    fontWeight: "700",
  },
  categoriesScroll: {
    marginTop: 16,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  categoryChipText: {
    marginLeft: 6,
    fontSize: 14,
    color: DARK_BLUE,
    fontWeight: "600",
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: DARK_BLUE,
    marginBottom: 12,
  },
  productsContainer: {
    gap: 12,
  },
  productCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 12,
    width: 120,
    marginRight: 12,
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: 100,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  productEmoji: {
    fontSize: 40,
  },
  productName: {
    fontSize: 13,
    fontWeight: "600",
    color: DARK_BLUE,
    marginBottom: 4,
  },
  productPriceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: ORANGE,
  },
  productDiscount: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },
  addButton: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: ORANGE,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  exploreCategoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  exploreCategoryCard: {
    width: "31%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  exploreCategoryImage: {
    width: "100%",
    height: 80,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  exploreCategoryEmoji: {
    fontSize: 32,
  },
  exploreCategoryName: {
    fontSize: 11,
    fontWeight: "600",
    color: DARK_BLUE,
    textAlign: "center",
  },
});