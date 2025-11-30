// src/screens/VerificationScreen.js
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

const ORANGE = "#FF6B00";
const DARK_BLUE = "#011638";

const VerificationScreen = ({ navigation, route }) => {
  const phoneNumber = route?.params?.phoneNumber || "+57 3XX XXX XXXX";
  const [code, setCode] = useState(["", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef([]);

  const handleChangeText = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus siguiente input
    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Verificar automáticamente cuando se complete el código
    if (index === 3 && text) {
      Keyboard.dismiss();
      handleVerify(newCode.join(""));
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (fullCode = code.join("")) => {
    setIsVerifying(true);
    console.log("Verificando código:", fullCode);

    // Simular verificación
    setTimeout(() => {
      setIsVerifying(false);
      // Si el código es correcto, navegar a Main (que contiene Drawer + Tabs)
      if (fullCode === "1234" || fullCode.length === 4) {
        navigation.replace("Main");
      } else {
        alert("Código incorrecto. Intenta de nuevo.");
        setCode(["", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    }, 1500);
  };

  const handleResendCode = () => {
    console.log("Reenviar código a:", phoneNumber);
    alert("Código reenviado!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Botón de retroceso */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={DARK_BLUE} />
      </TouchableOpacity>

      <View style={styles.content}>
        {/* Icono */}
        <View style={styles.iconCircle}>
          <Ionicons name="lock-closed" size={40} color={ORANGE} />
        </View>

        {/* Título */}
        <Text style={styles.title}>Verificación</Text>
        <Text style={styles.subtitle}>
          Ingresa el código de 4 dígitos que{"\n"}enviamos a {phoneNumber}
        </Text>

        {/* Inputs de código */}
        <View style={styles.codeContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.codeInput,
                digit && styles.codeInputFilled,
              ]}
              value={digit}
              onChangeText={(text) => handleChangeText(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Botón verificar */}
        <TouchableOpacity
          style={[
            styles.verifyButton,
            code.join("").length !== 4 && styles.buttonDisabled,
            isVerifying && styles.buttonVerifying,
          ]}
          onPress={() => handleVerify()}
          disabled={code.join("").length !== 4 || isVerifying}
        >
          <Text style={styles.verifyButtonText}>
            {isVerifying ? "Verificando..." : "Verificar"}
          </Text>
        </TouchableOpacity>

        {/* Reenviar código */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>¿No recibiste el código? </Text>
          <TouchableOpacity onPress={handleResendCode}>
            <Text style={styles.resendLink}>Reenviar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default VerificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 100,
    alignItems: "center",
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFF5F0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    borderWidth: 2,
    borderColor: ORANGE,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: DARK_BLUE,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 48,
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 40,
    gap: 12,
  },
  codeInput: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    backgroundColor: "#FAFAFA",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: DARK_BLUE,
  },
  codeInputFilled: {
    borderColor: ORANGE,
    backgroundColor: "#FFF",
  },
  verifyButton: {
    width: "100%",
    backgroundColor: ORANGE,
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonVerifying: {
    opacity: 0.8,
  },
  verifyButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  resendContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  resendText: {
    fontSize: 14,
    color: "#666",
  },
  resendLink: {
    fontSize: 14,
    color: ORANGE,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});