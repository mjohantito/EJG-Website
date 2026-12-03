import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import TopBar from './components/TopBar';
import Drawer from './components/Drawer';
import WAFab from './components/WAFab';
import Toast from './components/Toast';

import HomeScreen from './screens/HomeScreen';
import TripsScreen from './screens/TripsScreen';
import TripDetailScreen from './screens/TripDetailScreen';
import PrivateTripDetailScreen from './screens/PrivateTripDetailScreen';
import GlampingScreen from './screens/GlampingScreen';
import GlampDetailScreen from './screens/GlampDetailScreen';
import InquiryScreen from './screens/InquiryScreen';
import AboutScreen from './screens/AboutScreen';
import ThanksScreen from './screens/ThanksScreen';
import CorporateScreen from './screens/CorporateScreen';
import TermsScreen from './screens/TermsScreen';
import EventsScreen from './screens/EventsScreen';
import EventDetailScreen from './screens/EventDetailScreen';
import EventInquiryScreen from './screens/EventInquiryScreen';
import FeedbackScreen from './screens/FeedbackScreen';
import PhotosScreen from './screens/PhotosScreen';
import JoyToTheWoodsScreen from './screens/JoyToTheWoodsScreen';
import AdminApp from './admin/index';

function getBackLabel(pathname) {
  if (/^\/trips\/private\/.+/.test(pathname)) return 'Private trip';
  if (/^\/trips\/.+/.test(pathname)) return 'Trip detail';
  if (/^\/glamping\/.+/.test(pathname)) return 'Glamping';
  if (/^\/events\/.+\/inquiry$/.test(pathname)) return 'Event detail';
  if (/^\/events\/.+/.test(pathname)) return 'Special Event';
  if (pathname === '/bookingform') return 'Booking Form';
  if (pathname === '/thanks') return '';
  if (pathname === '/terms') return 'Syarat & Ketentuan';
  return null;
}

function getActiveNav(pathname) {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/trips')) return 'trips';
  if (pathname.startsWith('/glamping')) return 'glamping';
  if (pathname === '/corporate') return 'corporate';
  if (pathname === '/bookingform' || pathname === '/thanks') return 'inquiry';
  if (pathname === '/about') return 'about';
  if (pathname.startsWith('/events')) return 'events';
  return 'home';
}

const NAV_ROUTES = {
  home:      '/',
  trips:     '/trips',
  glamping:  '/glamping',
  corporate: '/corporate',
  inquiry:   '/bookingform',
  about:     '/about',
  events:    '/events',
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const { pathname } = location;
  const isAdmin = pathname.startsWith('/admin');
  const isFullscreen = pathname === '/joytothewoods';
  const backLabel = getBackLabel(pathname);
  const activeNav = getActiveNav(pathname);
  const showFab = !isAdmin && !isFullscreen && pathname !== '/bookingform' && pathname !== '/thanks' && !/^\/events\/.+\/inquiry$/.test(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const handleNavFromDrawer = (name) => {
    navigate(NAV_ROUTES[name] || '/');
  };

  const handleSubmitInquiry = (payload) => {
    navigate('/thanks', { state: payload });
    setToast('Inquiry terkirim! Cek WA ya.');
  };

  return (
    <div className={isAdmin ? '' : 'app playful'}>
      {!isAdmin && !isFullscreen && (
        <TopBar
          onHome={() => navigate('/')}
          onMenu={() => setDrawerOpen(true)}
          onNav={handleNavFromDrawer}
          activeNav={activeNav}
          backLabel={backLabel}
          onBack={() => navigate(-1)}
        />
      )}

      {!isAdmin && !isFullscreen && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onNav={handleNavFromDrawer}
          active={activeNav}
        />
      )}

      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/trips" element={<TripsScreen />} />
        <Route path="/trips/private/:id" element={<PrivateTripDetailScreen />} />
        <Route path="/trips/:id" element={<TripDetailScreen />} />
        <Route path="/glamping" element={<GlampingScreen />} />
        <Route path="/glamping/:id" element={<GlampDetailScreen />} />
        <Route path="/corporate" element={<CorporateScreen />} />
        <Route path="/bookingform" element={<InquiryScreen onSubmit={handleSubmitInquiry} />} />
        <Route path="/about" element={<AboutScreen />} />
        <Route path="/thanks" element={<ThanksScreen />} />
        <Route path="/terms" element={<TermsScreen />} />
        <Route path="/events" element={<EventsScreen />} />
        <Route path="/events/:id" element={<EventDetailScreen />} />
        <Route path="/events/:id/inquiry" element={<EventInquiryScreen />} />
        <Route path="/feedback" element={<FeedbackScreen />} />
        <Route path="/photos/:slug" element={<PhotosScreen />} />
        <Route path="/joytothewoods" element={<JoyToTheWoodsScreen />} />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>

      {showFab && <WAFab />}

      {!isAdmin && toast && <Toast message={toast} onDone={() => setToast(null)} />}
      
      <Analytics />
    </div>
  );
}
