/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sirve las fotos del demo desde el mismo dominio: el componente las usa como máscara CSS
  // (sombras y sombreado), y el navegador exige CORS para máscaras de otro origen.
  async rewrites() {
    return [{ source: "/mirror/:path*", destination: "https://cdn.21st.dev/assets/mirror/:path*" }];
  },
};
export default nextConfig;
