'use client';
import { AuthProvider } from "@/hooks/useAuth";
import { I18nProvider } from "@/context/I18nContext";
import { setTokenStorage } from "@agri-scan/shared";
// Chỉ chạy phía trình duyệt (tránh crash khi Next.js SSR)
if (typeof window !== 'undefined') {
    setTokenStorage({
        getAccessToken: () => localStorage.getItem('accessToken'),
        getRefreshToken: () => localStorage.getItem('refreshToken'),
        saveTokens: (access, refresh) => {
            localStorage.setItem('accessToken', access);
            localStorage.setItem('refreshToken', refresh);
        },
        // BUG FIX: bản cũ thiếu xóa 'user' → sau logout, localStorage vẫn còn
        // dữ liệu user cũ → khi refresh trang user vẫn thấy mình đang đăng nhập
        clearTokens: () => {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user'); // ← thêm dòng này
        },
    });
}
export function Providers({ children }) {
    // I18nProvider bọc ngoài cùng để mọi component bên trong đều gọi được t()
    return (<I18nProvider>
      <AuthProvider>{children}</AuthProvider>
    </I18nProvider>);
}
