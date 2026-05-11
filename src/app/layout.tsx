import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./original.css";
import Scripts from "@/components/Scripts";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wellborne - AI Agency",
  description: "Human-Centered AI, Built for Production. Your AI Sprint Team on Demand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel='stylesheet' id='hfe-widgets-style-css' href='/wp-content/plugins/header-footer-elementor/inc/widgets-css/frontend.css' media='all' />
        <link rel='stylesheet' id='contact-form-7-css' href='/wp-content/plugins/contact-form-7/includes/css/styles.css' media='all' />
        <link rel='stylesheet' id='hfe-style-css' href='/wp-content/plugins/header-footer-elementor/assets/css/header-footer-elementor.css' media='all' />
        <link rel='stylesheet' id='elementor-frontend-css' href='/wp-content/plugins/elementor/assets/css/frontend.min.css' media='all' />
        <link rel='stylesheet' id='elementor-post-11-css' href='/wp-content/uploads/elementor/css/post-11.css' media='all' />
        <link rel='stylesheet' id='elementor-post-77-css' href='/wp-content/uploads/elementor/css/post-77.css' media='all' />
        <link rel='stylesheet' id='elementor-post-13-css' href='/wp-content/uploads/elementor/css/post-13.css' media='all' />
        <link rel='stylesheet' id='elementor-post-50-css' href='/wp-content/uploads/elementor/css/post-50.css' media='all' />
        <link rel='stylesheet' id='aigocy-fonts-css' href='/wp-content/themes/aigocy/assets/fonts/fonts.css' media='all' />
        <link rel='stylesheet' id='aigocy-icomoon-css' href='/wp-content/themes/aigocy/assets/icon/icomoon/style.css' media='all' />
        <link rel='stylesheet' id='bootstrap-css' href='/wp-content/themes/aigocy/assets/css/bootstrap.min.css' media='all' />
        <link rel='stylesheet' id='swiper-css' href='/wp-content/plugins/elementor/assets/lib/swiper/v8/css/swiper.min.css' media='all' />
        <link rel='stylesheet' id='animate-css' href='/wp-content/themes/aigocy/assets/css/animate.css' media='all' />
        <link rel='stylesheet' id='slick-css' href='/wp-content/themes/aigocy/assets/css/slick.css' media='all' />
        <link rel='stylesheet' id='aigocy-slick-css' href='/wp-content/themes/aigocy/assets/css/slick.theme.css' media='all' />
        <link rel='stylesheet' id='aigocy-unittest-css' href='/wp-content/themes/aigocy/assets/css/wordpress-unit-test.css' media='all' />
        <link rel='stylesheet' id='aigocy-style-css' href='/wp-content/themes/aigocy/assets/css/styles.css' media='all' />
        <link rel='stylesheet' id='hfe-elementor-icons-css' href='/wp-content/plugins/elementor/assets/lib/eicons/css/elementor-icons.min.css' media='all' />
        <link rel='stylesheet' id='hfe-icons-list-css' href='/wp-content/plugins/elementor/assets/css/widget-icon-list.min.css' media='all' />
        <link rel='stylesheet' id='hfe-social-icons-css' href='/wp-content/plugins/elementor/assets/css/widget-social-icons.min.css' media='all' />
        <link rel='stylesheet' id='hfe-social-share-icons-brands-css' href='/wp-content/plugins/elementor/assets/lib/font-awesome/css/brands.css' media='all' />
        <link rel='stylesheet' id='hfe-social-share-icons-fontawesome-css' href='/wp-content/plugins/elementor/assets/lib/font-awesome/css/fontawesome.css' media='all' />
        <link rel='stylesheet' id='hfe-nav-menu-icons-css' href='/wp-content/plugins/elementor/assets/lib/font-awesome/css/solid.css' media='all' />
      </head>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
