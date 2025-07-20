
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Index from "./pages/Index";
import ProfileUpload from "./pages/ProfileUpload";
import EventPage from "./pages/EventPage";
import EventCreate from "./pages/EventCreate";
import QRCodePage from "./pages/QRCode";
import QRCodeScanner from "./pages/QRCodeScanner";
import Contacts from "./pages/Contacts";
import DirectMessage from "./pages/DirectMessage";
import MeetupRequest from "./pages/MeetupRequest";
import MeetupConfirmation from "./pages/MeetupConfirmation";
import MeetupCalendar from "./pages/MeetupCalendar";
import Notifications from "./pages/Notifications";
import HamburgerMenu from "./pages/HamburgerMenu";
import UserAgreement from "./pages/UserAgreement";
import Payment from "./pages/Payment";
import AIMatches from "./pages/AIMatches";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ReportAbuse from "./pages/ReportAbuse";
import News from "./pages/News";
import LiveNewsStream from "./pages/LiveNewsStream";
import C7LinkPromo from "./pages/C7LinkPromo";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import MasterAdminDashboard from "./pages/MasterAdminDashboard";
import TestAdminMessaging from "./pages/TestAdminMessaging";
import TestQRCode from "./pages/TestQRCode";
import VideoUploadTest from "./pages/VideoUploadTest";
import UserProfile from "./pages/UserProfile";
import SurveyCreate from "./pages/SurveyCreate";

import CheckYourEmail from "./pages/CheckYourEmail";

const App = () => {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public routes - NO authentication required */}
              <Route path="/" element={<C7LinkPromo />} />
              <Route path="/promo" element={<C7LinkPromo />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/check-your-email" element={<CheckYourEmail />} />
              <Route path="/user-agreement" element={<UserAgreement />} />
              <Route path="/welcome" element={
                <ProtectedRoute>
                  <ProfileUpload />
                </ProtectedRoute>
              } />

              {/* Admin Routes - NO authentication required for development */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/master-dashboard" element={<MasterAdminDashboard />} />
              <Route path="/admin/events" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminDashboard />} />
              <Route path="/test-admin-messaging" element={<TestAdminMessaging />} />
              <Route path="/test-qr-code" element={<TestQRCode />} />
              <Route path="/video-upload-test" element={<VideoUploadTest />} />

              {/* Protected routes - authentication required */}
              <Route path="/profile" element={
                <ProtectedRoute>
                  <ProfileUpload />
                </ProtectedRoute>
              } />
              <Route path="/profile/:userId" element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              } />
              <Route path="/event" element={
                <ProtectedRoute>
                  <EventPage />
                </ProtectedRoute>
              } />
              <Route path="/event/create" element={
                <ProtectedRoute>
                  <EventCreate />
                </ProtectedRoute>
              } />
              <Route path="/event/qr-code" element={
                <ProtectedRoute>
                  <QRCodePage />
                </ProtectedRoute>
              } />
              <Route path="/qr-scanner" element={
                <ProtectedRoute>
                  <QRCodeScanner />
                </ProtectedRoute>
              } />
              <Route path="/news" element={
                <ProtectedRoute>
                  <News />
                </ProtectedRoute>
              } />
              <Route path="/livenewsstream" element={
                <ProtectedRoute>
                  <LiveNewsStream />
                </ProtectedRoute>
              } />
              <Route path="/survey-create" element={
                <ProtectedRoute>
                  <SurveyCreate />
                </ProtectedRoute>
              } />
              <Route path="/contacts" element={
                <ProtectedRoute>
                  <Contacts />
                </ProtectedRoute>
              } />
              <Route path="/direct-message" element={
                <ProtectedRoute>
                  <DirectMessage />
                </ProtectedRoute>
              } />
              <Route path="/meetup-request" element={
                <ProtectedRoute>
                  <MeetupRequest />
                </ProtectedRoute>
              } />
              <Route path="/meetup-confirmation" element={
                <ProtectedRoute>
                  <MeetupConfirmation />
                </ProtectedRoute>
              } />
              <Route path="/meetup-calendar" element={
                <ProtectedRoute>
                  <MeetupCalendar />
                </ProtectedRoute>
              } />
              <Route path="/notifications" element={
                <ProtectedRoute>
                  <Notifications />
                </ProtectedRoute>
              } />
              <Route path="/menu" element={
                <ProtectedRoute>
                  <HamburgerMenu />
                </ProtectedRoute>
              } />
              <Route path="/payment" element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              } />
              <Route path="/ai-matches" element={
                <ProtectedRoute>
                  <AIMatches />
                </ProtectedRoute>
              } />
              <Route path="/report-abuse/:userId" element={
                <ProtectedRoute>
                  <ReportAbuse />
                </ProtectedRoute>
              } />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
