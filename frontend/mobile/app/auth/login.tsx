import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { Link, useRouter } from "expo-router";
import { Leaf, ArrowLeft, Eye, EyeOff, Mail, Lock } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as SecureStore from "expo-secure-store";

import { authApi } from "@agri-scan/shared";
import { useT } from "../../context/I18nContext";

export default function LoginScreen() {
  const t = useT();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Thêm State để quản lý việc đồng ý điều khoản
  const [isAgreed, setIsAgreed] = useState(false);

  // =====================================================================
  // HÀM XỬ LÝ ĐĂNG NHẬP BẰNG EMAIL / MẬT KHẨU
  // =====================================================================
  const handleEmailLogin = async () => {
    if (!email || !password) {
      Platform.OS === "web"
        ? window.alert(t("auth.mFillEmailPassword"))
        : Alert.alert(t("common.error"), t("auth.mFillEmailPassword"));
      return;
    }

    // Kiểm tra xem đã đồng ý điều khoản chưa
    if (!isAgreed) {
      Platform.OS === "web"
        ? window.alert(t("auth.mMustAgreeTerms"))
        : Alert.alert(t("auth.termsOfService"), t("auth.mMustAgreeTerms"));
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await authApi.login({ email, password });

      if (Platform.OS === "web") {
        localStorage.setItem("accessToken", res.accessToken);
        localStorage.setItem("refreshToken", res.refreshToken);
        localStorage.setItem("user", JSON.stringify(res.user));
      } else {
        await SecureStore.setItemAsync("accessToken", res.accessToken);
        await SecureStore.setItemAsync("refreshToken", res.refreshToken);
        await SecureStore.setItemAsync("user", JSON.stringify(res.user));
      }

      // Đăng nhập bằng Email thì chắc chắn đã có mật khẩu -> Về trang chủ
      router.replace("/user" as any);
    } catch (error: any) {
      const msg =
        error.response?.data?.message ||
        t("auth.mLoginFailedWrongCreds");
      Platform.OS === "web"
        ? window.alert(Array.isArray(msg) ? msg.join("\n") : msg)
        : Alert.alert(
            t("common.error"),
            Array.isArray(msg) ? msg.join("\n") : msg,
          );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* HEADER */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 40) }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
          >
            <ArrowLeft size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        <View style={styles.titleContainer}>
          <View style={styles.logoIconBox}>
            <Leaf size={28} color="#fff" />
          </View>
          <Text style={styles.title}>{t("auth.mLoginTitle")}</Text>
          <Text style={styles.subtitle}>
            {t("auth.mLoginSubtitle")}
          </Text>
        </View>

        <View style={styles.form}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t("auth.mEmailLabel")}</Text>
            <View style={styles.inputWrapper}>
              <Mail size={20} color="#64748b" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder={t("auth.mEmailPlaceholder")}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t("auth.password")}</Text>
            <View style={styles.inputWrapper}>
              <Lock size={20} color="#64748b" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder={t("auth.mPasswordPlaceholder")}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye size={20} color="#64748b" />
                ) : (
                  <EyeOff size={20} color="#64748b" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.forgotPassBtn}
            onPress={() => router.push("/auth/forgot-password" as any)}
          >
            <Text style={styles.forgotPassText}>
              {t("auth.forgotPasswordLink")}
            </Text>
          </TouchableOpacity>

          {/* 🔥 Ô xác nhận đồng ý điều khoản (Đã sửa lỗi chữ nhấp nhô) */}
          <View style={styles.agreementContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setIsAgreed(!isAgreed)}
            >
              <View
                style={[
                  styles.checkboxInner,
                  isAgreed && styles.checkboxChecked,
                ]}
              />
            </TouchableOpacity>
            <Text style={styles.agreementText}>
              {t("auth.mAgreePrefix")}{" "}
              <Link href={"/auth/terms" as any} asChild>
                <Text style={styles.linkText}>{t("footer.terms")}</Text>
              </Link>{" "}
              {t("auth.mAgreeMiddle")}{" "}
              <Link href={"/auth/privacy" as any} asChild>
                <Text style={styles.linkText}>{t("auth.privacyPolicy")}</Text>
              </Link>{" "}
              {t("auth.mAgreeSuffix")}
            </Text>
          </View>

          {/* Nút Đăng nhập */}
          <TouchableOpacity
            style={[styles.submitBtn, isSubmitting && styles.submitBtnDisabled]}
            onPress={handleEmailLogin}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitBtnText}>{t("auth.mLoginButton")}</Text>
            )}
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>{t("auth.mNoAccount")}</Text>
            <Link href="/auth/register" asChild>
              <TouchableOpacity>
                <Text style={styles.registerLink}>
                  {t("auth.registerNow")}
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { paddingHorizontal: 20, paddingBottom: 10 },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
  },

  titleContainer: {
    paddingHorizontal: 24,
    marginBottom: 30,
    alignItems: "center",
  },
  logoIconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#16a34a",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#16a34a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  title: { fontSize: 26, fontWeight: "900", color: "#111827", marginBottom: 8 },
  subtitle: { fontSize: 15, color: "#64748b", textAlign: "center" },

  form: { paddingHorizontal: 24 },
  inputGroup: { marginBottom: 20 },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    backgroundColor: "#f9fafb",
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    outlineStyle: "none" as any,
  },

  forgotPassBtn: { alignSelf: "flex-end", marginBottom: 24 },
  forgotPassText: { fontSize: 14, fontWeight: "600", color: "#16a34a" },

  agreementContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: "#d1d5db",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor: "transparent",
  },
  checkboxChecked: { backgroundColor: "#16a34a" },
  agreementText: { fontSize: 13, color: "#6b7280", flex: 1, lineHeight: 18 },
  linkText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#16a34a",
    textDecorationLine: "underline",
  },

  submitBtn: {
    backgroundColor: "#16a34a",
    height: 54,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },
  submitBtnDisabled: { opacity: 0.7 },
  submitBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  registerText: { fontSize: 14, color: "#6b7280" },
  registerLink: { fontSize: 14, fontWeight: "bold", color: "#16a34a" },
});
