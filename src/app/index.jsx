import { useState } from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";

import { useRouter } from "expo-router";

import { auth } from "../firebase";

export default function Login() {
  const router = useRouter();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async () => {
    if (!correo || !password) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    try {
      await signInWithEmailAndPassword(
        auth,
        correo,
        password
      );

      Alert.alert(
        "Bienvenido",
        "Inicio de sesión correcto"
      );

      router.replace("/principal");

    } catch (error) {

      Alert.alert(
        "Error",
        error.message
      );

      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        🛒 StoreApp
      </Text>

      <Text style={styles.subtitulo}>
        Inicia sesión para continuar
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={iniciarSesion}
      >
        <Text style={styles.textoBoton}>
          Iniciar Sesión
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonRegistro}
        onPress={() => router.push("/registro")}
      >
        <Text style={styles.textoBoton}>
          Crear Cuenta
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 16,
    marginBottom: 20,
  },

  input: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 10,
  },

  boton: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  botonRegistro: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginTop: 15,
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },

});