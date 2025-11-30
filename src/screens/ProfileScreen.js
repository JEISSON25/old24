// src/screens/FavoritesScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const ORANGE = "#FF6B00";
const DARK_BLUE = "#011638";

const ProfileScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={profileStyles.container}>
      <View style={profileStyles.header}>
        <TouchableOpacity onPress={() => console.log("Menú")}>
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={profileStyles.headerTitle}>Perfil</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={profileStyles.content} showsVerticalScrollIndicator={false}>
        <View style={profileStyles.profileCard}>
          <View style={profileStyles.avatar}>
            <Ionicons name="person" size={40} color={ORANGE} />
          </View>
          <Text style={profileStyles.userName}>Usuario Kendra</Text>
          <Text style={profileStyles.userEmail}>usuario@kendra.com</Text>
        </View>

        <View style={profileStyles.menuSection}>
          <TouchableOpacity style={profileStyles.menuItem}>
            <Ionicons name="bag-outline" size={24} color={DARK_BLUE} />
            <Text style={profileStyles.menuItemText}>Mis Pedidos</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={profileStyles.menuItem}>
            <Ionicons name="location-outline" size={24} color={DARK_BLUE} />
            <Text style={profileStyles.menuItemText}>Direcciones</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={profileStyles.menuItem}>
            <Ionicons name="card-outline" size={24} color={DARK_BLUE} />
            <Text style={profileStyles.menuItemText}>Métodos de Pago</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={profileStyles.menuItem}>
            <Ionicons name="settings-outline" size={24} color={DARK_BLUE} />
            <Text style={profileStyles.menuItemText}>Configuración</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={profileStyles.menuItem}>
            <Ionicons name="help-circle-outline" size={24} color={DARK_BLUE} />
            <Text style={profileStyles.menuItemText}>Ayuda</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={[profileStyles.menuItem, profileStyles.logoutItem]}>
            <Ionicons name="log-out-outline" size={24} color="#ED5565" />
            <Text style={[profileStyles.menuItemText, profileStyles.logoutText]}>
              Cerrar Sesión
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const profileStyles = StyleSheet.create({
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
  profileCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFF5F0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: ORANGE,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: DARK_BLUE,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: "#666",
  },
  menuSection: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: DARK_BLUE,
    marginLeft: 12,
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: "#ED5565",
  },
});

export default ProfileScreen;