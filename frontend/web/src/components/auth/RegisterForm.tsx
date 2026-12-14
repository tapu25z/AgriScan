"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Leaf,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { registerSchema, type RegisterFormData } from "@agri-scan/shared";
import { motion } from "framer-motion";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useT } from "@/context/I18nContext";
import { withRedirect } from "@/lib/redirect";

export default function RegisterForm() {
  const t = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register: registerApi } = useAuth();

  // Giữ đích đến (vd: /upgrade) sau khi đăng ký → đăng nhập
  const redirectParam = searchParams.get("redirect");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // BUG FIX: đã xóa dòng `0` lạ gây syntax error ở đây
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema as Zod.ZodType<RegisterFormData>),
  });

  const password = watch("password", "");
  const isPasswordLengthValid = password.length >= 8;
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // Backend tạo tài khoản ngay, sau đó người dùng đăng nhập.
      await registerApi(data.email, data.fullName, data.password);
      router.push(
        withRedirect(
          `/login?message=registration_success`,
          redirectParam,
        ),
      );
    } catch (error: any) {
      // Message backend là câu hoàn chỉnh → t() trả nguyên văn; fallback là key i18n
      const errorMessage =
        error.response?.data?.message || "auth.registerFailed";
      setError("root", { type: "server", message: errorMessage });
    }
  };

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
      >
        <div className="text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mx-auto mb-4">
            <Leaf size={28} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            {t("auth.registerTitle")}
          </h2>
          <p className="mt-2 text-gray-600">{t("auth.registerSubtitle")}</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            {/* Họ tên */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("auth.fullName")}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <User size={20} />
                </div>
                <input
                  {...register("fullName")}
                  type="text"
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder={t("auth.fullNamePlaceholder")}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-500">
                  {t(errors.fullName.message ?? "")}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("auth.email")}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail size={20} />
                </div>
                <input
                  {...register("email")}
                  type="email"
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder={t("auth.emailPlaceholder")}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {t(errors.email.message ?? "")}
                </p>
              )}
            </div>

            {/* Mật khẩu */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("auth.password")}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={20} />
                </div>
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {t(errors.password.message ?? "")}
                </p>
              )}

              {/* Yêu cầu mật khẩu — key i18n làm React key để ổn định khi đổi ngôn ngữ */}
              <div className="mt-3 text-sm space-y-1">
                <p className="font-medium text-gray-700 mb-1">
                  {t("auth.passwordRequirements")}
                </p>
                {([
                  [isPasswordLengthValid, "auth.ruleMinLength"],
                  [hasUpperCase, "auth.ruleUpperCase"],
                  [hasLowerCase, "auth.ruleLowerCase"],
                  [hasNumber, "auth.ruleNumber"],
                  [hasSpecialChar, "auth.ruleSpecialChar"],
                ] as const).map(([valid, key]) => (
                  <p
                    key={key}
                    className={`text-xs flex items-center gap-1 ${valid ? "text-green-600" : "text-gray-400"
                      }`}
                  >
                    <span className="w-1 h-1 bg-current rounded-full" />
                    {t(key)}
                  </p>
                ))}
              </div>
            </div>

            {/* Xác nhận mật khẩu */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("auth.confirmPassword")}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={20} />
                </div>
                <input
                  {...register("confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {t(errors.confirmPassword.message ?? "")}
                </p>
              )}
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-2 focus:ring-primary/30 text-primary cursor-pointer  accent-primary "
                  appearance-none="true"
                  {...register("terms")}
                />
              </div>

              <div className="ml-3 text-sm">
                <label
                  htmlFor="terms"
                  className="font-medium text-gray-600 cursor-pointer"
                >
                  {t("auth.agreePrefix")}{" "}
                  <Link
                    href="/terms"
                    className="text-primary hover:text-primary-dark hover:underline"
                  >
                    {t("auth.termsOfService")}
                  </Link>{" "}
                  {t("auth.and")}{" "}
                  <Link
                    href="/privacy"
                    className="text-primary hover:text-primary-dark hover:underline"
                  >
                    {t("auth.privacyPolicy")}
                  </Link>
                </label>
              </div>
            </div>
          </div>

          {errors.terms && (
            <p className="mt-1 text-sm text-red-500">
              {t(errors.terms.message ?? "")}
            </p>
          )}

          {/* Lỗi backend */}
          {errors.root && (
            <div className="p-3 bg-red-50 text-red-500 text-sm rounded-xl text-center border border-red-100">
              {t(errors.root.message ?? "")}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin -ml-1 mr-2" size={20} />
                {t("common.processing")}
              </>
            ) : (
              <>
                {t("auth.registerButton")}{" "}
                <ArrowRight className="ml-2" size={20} />
              </>
            )}
          </button>

          <div className="text-center text-sm">
            <span className="text-gray-500">{t("auth.haveAccount")} </span>
            <Link
              href={withRedirect("/login", redirectParam)}
              className="font-medium text-primary hover:text-primary-dark"
            >
              {t("auth.loginButton")}
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
