// src/screens/LoginScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons, AntDesign } from "@expo/vector-icons";

const ORANGE = "#FF6B00";
const DARK_BLUE = "#011638";
const LIGHT_GRAY = "#E7E7E7";
const TEXT_GRAY = "#6B6B6B";

const LoginScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleGoogle = () => console.log("Continuar con Google");
  const handlePhoneLogin = () => {
    if (phoneNumber.length < 10) {
      alert("Por favor ingresa un número válido");
      return;
    }
    navigation.navigate("Verification", { phoneNumber: "+57 " + phoneNumber });
  };
  const handleRegister = () => navigation.navigate("Register");

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* BLOB naranja superior derecho */}
      <View style={styles.blobTopRight} pointerEvents="none" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* CARD centrado y compacto */}
          <View style={styles.card}>
            {/* Título principal */}
            <Text style={styles.title}>¡Compra inteligente{"\n"}con Kendra!</Text>

            {/* Botón Google */}
            <TouchableOpacity style={styles.socialButton} onPress={handleGoogle}>
              <View style={styles.socialIconCircle}>
                <AntDesign name="google" size={20} color="#DB4437" />
              </View>
              <Text style={styles.socialButtonText}>Continuar con Google</Text>
            </TouchableOpacity>

            {/* Separador */}
            <Text style={styles.orText}>O con tu número de teléfono</Text>

            {/* Input número de teléfono */}
            <View style={styles.inputWrapper}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>+57</Text>
              </View>
              <TextInput
                placeholder="Número de teléfono"
                placeholderTextColor="#9E9E9E"
                style={styles.input}
                keyboardType="phone-pad"
                maxLength={10}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
              <Ionicons
                name="call"
                size={18}
                color="#9E9E9E"
                style={styles.inputIconRight}
              />
            </View>

            {/* Botón primario */}
            <TouchableOpacity style={styles.primaryButton} onPress={handlePhoneLogin}>
              <Text style={styles.primaryButtonText}>Iniciar Sesión</Text>
            </TouchableOpacity>

            {/* Enlaces inferiores */}
            <View style={styles.bottomLinks}>
              <Text style={styles.bottomText}>¿No tienes cuenta? </Text>
              <TouchableOpacity onPress={handleRegister}>
                <Text style={styles.linkBlue}>Regístrate gratis</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  /* Fondo blanco y layout */
  root: { 
    flex: 1, 
    backgroundColor: "#FFFFFF" 
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  /* Card compacto y centrado */
  card: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 24,
  },

  /* Tipografía */
  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "800",
    color: DARK_BLUE,
    marginBottom: 24,
  },

  /* Botones sociales */
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: LIGHT_GRAY,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    backgroundColor: "#FFF",
  },
  socialIconCircle: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  socialButtonText: { 
    fontSize: 15, 
    color: DARK_BLUE, 
    fontWeight: "500",
    flex: 1,
  },

  /* Separador */
  orText: {
    textAlign: "center",
    color: TEXT_GRAY,
    marginTop: 8,
    marginBottom: 16,
    fontSize: 13,
  },

  /* Input con código de país */
  inputWrapper: {
    position: "relative",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: LIGHT_GRAY,
    marginBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: "#FAFAFA",
    flexDirection: "row",
    alignItems: "center",
  },
  countryCode: {
    paddingRight: 8,
    borderRightWidth: 1,
    borderRightColor: LIGHT_GRAY,
    marginRight: 8,
  },
  countryCodeText: {
    fontSize: 14,
    color: DARK_BLUE,
    fontWeight: "600",
  },
  input: { 
    fontSize: 14, 
    paddingVertical: 14, 
    color: "#333", 
    flex: 1,
  },
  inputIconRight: { 
    opacity: 0.6,
    marginLeft: 8,
  },

  /* CTAs */
  primaryButton: {
    backgroundColor: ORANGE,
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primaryButtonText: { 
    color: "#FFFFFF", 
    fontSize: 16, 
    fontWeight: "700" 
  },
  bottomLinks: { 
    flexDirection: "row", 
    justifyContent: "center",
  },
  bottomText: { 
    fontSize: 14, 
    color: "#4F4F4F" 
  },
  linkBlue: { 
    fontSize: 14, 
    color: "#2979FF", 
    fontWeight: "600" 
  },

  /* Blob naranja superior derecho */
  blobTopRight: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: ORANGE,
    top: -50,
    right: -50,
    zIndex: -1,
  },
});