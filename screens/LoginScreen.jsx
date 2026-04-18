import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { 
  Text, 
  TextInput, 
  View, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform,
  StatusBar
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

export default function LoginScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.navigate("Home");
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F6F1" />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={styles.innerContainer}
      >
        <View style={styles.header}>
          <View style={styles.topAccent} />
          <Text style={styles.title}>Welcome to ConnectBook</Text>
          <Text style={styles.subtitle}>Enter your details to sign in.</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email address</Text>
            <TextInput
              placeholder="you@email.com"
              placeholderTextColor="#90887A" 
              style={styles.inputBox}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="••••••••"
              placeholderTextColor="#90887A"
              style={styles.inputBox}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.forgotLink}>
            <Text style={styles.forgotText}>Forgot your password?</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            activeOpacity={0.8} 
            style={styles.button} 
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>New to ConnectBook?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>

            <Text style={styles.link}>Create an account</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F6F1", 
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "center",
  },
  header: {
    marginBottom: 44,
    alignItems: "center",
  },
  topAccent: {
    width: 32,
    height: 3,
    backgroundColor: "#D67C56", 
    borderRadius: 2,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#3E2A20", 
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', 
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#72685D", 
    marginTop: 10,
    fontWeight: "400",
  },
  form: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#3E2A20", 
    marginBottom: 8,
    fontWeight: "600",
  },
  inputBox: {
    width: "100%",
    height: 50,
    backgroundColor: "#FFFFFF", 
    borderRadius: 8, 
    paddingHorizontal: 16,
    color: "#3E2A20",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E0DCD1", 
  },
  
  forgotLink: {
    alignSelf: 'flex-end', 
    marginTop: -8, 
    marginBottom: 24, 
  },
  forgotText: {
    fontSize: 14,
    color: "#D67C56", 
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#D67C56", 
    height: 52,
    borderRadius: 8, 
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#D67C56",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  buttonText: {
    color: "#FFFFFF", 
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    marginTop: 32,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  footerText: {
    color: "#72685D", 
    fontSize: 15,
  },
  link: {
    color: "#D67C56",
    fontSize: 15,
    fontWeight: "600",
  },
});