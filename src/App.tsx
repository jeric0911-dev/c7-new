
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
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
import YourEvents from "./pages/YourEvents";
import Welcome from "./pages/Welcome";
import BrowseEvents from "./pages/BrowseEvents";
import EventPreview from "./pages/EventPreview";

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
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<C7LinkPromo />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/browse-events" element={<BrowseEvents />} />
            <Route path="/event-preview/:eventId" element={<EventPreview />} />
            <Route path="/promo" element={<C7LinkPromo />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/profile" element={<ProfileUpload />} />
            <Route path="/event" element={<EventPage />} />
            <Route path="/event/create" element={<EventCreate />} />
            <Route path="/event/qr-code" element={<QRCodePage />} />
            <Route path="/news" element={<News />} />
            <Route path="/livenewsstream" element={<LiveNewsStream />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/direct-message" element={<DirectMessage />} />
            <Route path="/meetup-request" element={<MeetupRequest />} />
            <Route path="/meetup-confirmation" element={<MeetupConfirmation />} />
            <Route path="/meetup-calendar" element={<MeetupCalendar />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/menu" element={<HamburgerMenu />} />
            <Route path="/user-agreement" element={<UserAgreement />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/ai-matches" element={<AIMatches />} />
            <Route path="/report-abuse/:profileId" element={<ReportAbuse />} />
            <Route path="/your-events" element={<YourEvents />} />
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            {/* Redirect old admin routes to dashboard */}
            <Route path="/admin/events" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminDashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
