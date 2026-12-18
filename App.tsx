import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '@/lib/language';
import { AuthProvider } from '@/lib/auth';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoleRoute from '@/components/RoleRoute';
import Home from '@/pages/Home';
import Cars from '@/pages/Cars';
import SignIn from '@/pages/SignIn';
import Dashboard from '@/pages/Dashboard';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cars" element={<Cars />} />
                <Route path="/signin" element={<SignIn />} />
                <Route
                  path="/dashboard"
                  element={
                    <RoleRoute>
                      <Dashboard />
                    </RoleRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
