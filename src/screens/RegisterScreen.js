// src/screens/RegisterScreen.js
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
import { Ionicons } from "@expo/vector-icons";

const ORANGE = "#FF6B00";
const DARK_BLUE = "#1E3A5F";
const LIGHT_GRAY = "#E7E7E7";

const RegisterScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleRegister = () => {
    if (!acceptTerms) {
      alert("Debes aceptar los términos y condiciones");
      return;
    }
    console.log("Registrarse:", { fullName, phoneNumber: "+57" + phoneNumber, email });
    // Aquí irá la lógica de registro
  };

  const handleTerms = () => console.log("Ver términos y condiciones");
  const handlePrivacy = () => console.log("Ver política de privacidad");

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />

      {/* Botón de retroceso */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#FFF" />
      </TouchableOpacity>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
        <View style={styles.container}>
          {/* Título */}
          <Text style={styles.title}>Crea tu cuenta de{"\n"}compras</Text>

          {/* Input Nombre completo */}
          <View style={styles.inputWrapper}>
            <Ionicons
              name="person-outline"
              size={20}
              color="#B0B0B0"
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="Tu nombre completo"
              placeholderTextColor="#B0B0B0"
              style={styles.input}
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />
          </View>

          {/* Input Número de teléfono móvil */}
          <View style={styles.inputWrapper}>
            <Ionicons
              name="call-outline"
              size={20}
              color="#B0B0B0"
              style={styles.inputIcon}
            />
            <View style={styles.phoneInputContainer}>
              <Text style={styles.countryCodeText}>+57</Text>
              <TextInput
                placeholder="Número de teléfono móvil"
                placeholderTextColor="#B0B0B0"
                style={styles.inputPhone}
                keyboardType="phone-pad"
                maxLength={10}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>
          </View>

          {/* Input Correo electrónico */}
          <View style={styles.inputWrapper}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#B0B0B0"
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="Correo electrónico"
              placeholderTextColor="#B0B0B0"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Checkbox términos */}
          <View style={styles.termsContainer}>
            <TouchableOpacity
              style={[styles.checkbox, acceptTerms && styles.checkboxActive]}
              onPress={() => setAcceptTerms(!acceptTerms)}
            >
              {acceptTerms && (
                <Ionicons name="checkmark" size={14} color="#333" />
              )}
            </TouchableOpacity>
            <View style={styles.termsTextContainer}>
              <Text style={styles.termsText}>Acepto los términos a </Text>
              <TouchableOpacity onPress={handleTerms}>
                <Text style={styles.termsLink}>condiciones</Text>
              </TouchableOpacity>
              <Text style={styles.termsText}> y{"\n"}la </Text>
              <TouchableOpacity onPress={handlePrivacy}>
                <Text style={styles.termsLink}>política de privacidad</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Botón registrarse */}
          <TouchableOpacity
            style={[styles.registerButton, !acceptTerms && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={!acceptTerms}
          >
            <Text style={styles.registerButtonText}>
              Registrarme y empezar a comprar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DARK_BLUE,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 36,
  },

  /* Inputs - diseño limpio como en la imagen */
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 54,
  },
  inputIcon: {
    marginRight: 12,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },
  
  /* Input teléfono */
  phoneInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  countryCodeText: {
    fontSize: 15,
    color: "#333",
    fontWeight: "600",
    marginRight: 8,
  },
  inputPhone: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },

  /* Términos y condiciones */
  termsContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    marginTop: 4,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 3,
    borderWidth: 2,
    borderColor: "#D0D0D0",
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    marginTop: 2,
  },
  checkboxActive: {
    backgroundColor: "#FFF",
    borderColor: "#D0D0D0",
  },
  termsTextContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  termsText: {
    fontSize: 13,
    color: "#FFF",
  },
  termsLink: {
    fontSize: 13,
    color: "#5DADE2",
    textDecorationLine: "underline",
  },

  /* Botón */
  registerButton: {
    backgroundColor: ORANGE,
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});