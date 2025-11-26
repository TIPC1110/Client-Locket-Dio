import React from "react";
// const CameraCapture = React.lazy(() => import("../pages/UILocket"));
import Home from "../pages/Public/Home";
import Login from "../pages/Public/Login";
import { CONFIG } from "@/config";
// import CameraCapture from "@/pages/UILocket";
const ForgotPassword = React.lazy(() => import("@/pages/Public/ForgotPassword"));
const DonatePage = React.lazy(() => import("@/pages/Public/Sponsors"));
const AboutLocketDio = React.lazy(() => import("../pages/Public/About"));
const AboutMe = React.lazy(() => import("../pages/Auth/AboutMe"));
const Timeline = React.lazy(() => import("../pages/Public/Timeline"));
const Docs = React.lazy(() => import("../pages/Public/Docs"));
const CollectionPage = React.lazy(() => import("@/pages/Public/CollectionPage"));
const Contact = React.lazy(() => import("../pages/Public/Contact"));
const PrivacyPolicy = React.lazy(() => import("../pages/Public/PrivacyPolicy"));
const PricingPage = React.lazy(() => import("../pages/Public/Pricing"));
const ToolsLocket = React.lazy(() => import("../pages/Auth/LocketDioTools"));
const Settings = React.lazy(() => import("../pages/Public/Settings"));
const DevPage = React.lazy(() => import("../pages/Public/DevPage"));
const AddToHomeScreenGuide = React.lazy(() => import("../pages/Public/AddToScreen"));
const ErrorReferencePage = React.lazy(() => import("../pages/Public/ErrorReferencePage"));
const ReferencePage = React.lazy(() => import("../pages/Public/APIDocs"));
const BirthdayPage = React.lazy(() => import("../pages/Public/BirthdayPage"));

const APP_NAME = CONFIG.app.fullName;

export const publicRoutes = [
  { path: "/", component: Home, title: `Trang Chủ | ${APP_NAME}` },
  { path: "/login", component: Login, title: `Đăng Nhập | ${APP_NAME}` },

  { path: "/about", component: AboutLocketDio, title: `Về Website Locket Dio | ${APP_NAME}` },
  { path: "/download", component: AddToHomeScreenGuide, title: `Thêm ứng dụng vào màn hình chính | ${APP_NAME}` },

  { path: "/privacy", component: PrivacyPolicy, title: `Chính sách riêng tư | ${APP_NAME}` },
  { path: "/pricing", component: PricingPage, title: `Đăng ký gói thành viên | ${APP_NAME}` },

  { path: "/contact", component: Contact, title: `Liên hệ & Hỗ trợ | ${APP_NAME}` },

  { path: "/forgot-password", component: ForgotPassword, title: `Khôi phục mật khẩu | ${APP_NAME}` },
];
