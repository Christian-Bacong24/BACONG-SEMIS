import React from "react";
import { Text, View, TouchableOpacity, StyleSheet, Alert, Platform, StatusBar, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

export default function ProfileScreen({ navigation }) {
  const userEmail = auth.currentUser ? auth.currentUser.email : "No user logged in";
  const userInitial = userEmail.charAt(0).toUpperCase();

  async function handleLogout() {
    try {
      await signOut(auth);
      navigation.navigate("Login");
    } catch (error) {
      Alert.alert("Error", "Failed to log out");
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{userInitial}</Text>
          </View>
          <Text style={styles.title}>Account Settings</Text>
          <Text style={styles.subtitle}>Configure your workspace identity and preferences.</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Identification</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.label}>Email Address</Text>
                <Text style={styles.value}>{userEmail}</Text>
              </View>
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>✓</Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.label}>User ID</Text>
                <Text style={styles.valueMono} numberOfLines={1} ellipsizeMode="middle">
                  {auth.currentUser?.uid || "N/A"}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View style={[styles.section, { marginTop: 24 }]}>
          <Text style={styles.sectionLabel}>Preferences</Text>
          <View style={styles.infoCard}>
            <TouchableOpacity style={styles.infoRow}>
              <Text style={styles.menuText}>Notification Settings</Text>
              <Text style={styles.arrowText}>→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

       <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBF9F6", 
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  backBtn: {
    paddingVertical: 4,
  },
  backBtnText: {
    color: "#D97757",
    fontSize: 15,
    fontWeight: "500",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4CAF50",
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: "#2E7D32",
    fontWeight: "600",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 30,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#EFEBE5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2DDD6",
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "600",
    color: "#D97757",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1D1C16",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#7A7872",
    textAlign: "center",
    lineHeight: 22,
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#A19F99",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EBE9E4",
    shadowColor: "#1D1C16",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 3,
  },
  infoRow: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    color: "#A19F99",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  value: {
    color: "#1D1C16",
    fontSize: 16,
    fontWeight: "500",
  },
  valueMono: {
    color: "#1D1C16",
    fontSize: 14,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    backgroundColor: "#F5F4F0",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  verifiedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#D97757",
    justifyContent: "center",
    alignItems: "center",
  },
  verifiedText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F1ED",
    marginHorizontal: 20,
  },
  menuText: {
    fontSize: 16,
    color: "#1D1C16",
    fontWeight: "500",
  },
  arrowText: {
    fontSize: 18,
    color: "#D2CEC4",
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    paddingTop: 10,
    backgroundColor: "#FBF9F6",
  },
  logoutButton: {
    backgroundColor: "#1D1C16",
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  logoutText: {
    color: "#FBF9F6",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  footerNote: {
    textAlign: "center",
    fontSize: 11,
    color: "#D2CEC4",
    fontWeight: "500",
  },
});