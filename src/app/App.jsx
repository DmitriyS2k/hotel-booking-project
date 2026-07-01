import { Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Header from '../widgets/Header/Header';
import Footer from '../widgets/Footer/Footer';
import HomePage from '../pages/Home/HomePage';
import CatalogPage from '../pages/Catalog/CatalogPage';
import AboutPage from '../pages/About/AboutPage';
import ApartmentDetailsPage from '../pages/ApartmentDetails/ApartmentDetailsPage';
import AuthPage from '../pages/Auth/AuthPage';
import AdminPanelPage from '../pages/AdminPanel/AdminPanelPage';
import MyBookingsPage from '../pages/MyBookings/MyBookingsPage';
import { RequireAuth } from './providers/RequireAuth';
import { queryClient } from '../shared/config/queryClient';
import { theme } from '../shared/theme/theme';
import '../shared/styles/global.css';

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Container maxWidth="lg" sx={{ flex: 1, pb: 4 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/aboutus" element={<AboutPage />} />
              <Route path="/apartments/:id" element={<ApartmentDetailsPage />} />
              <Route path="/signin" element={<AuthPage />} />
              <Route
                path="/admin-panel"
                element={
                  <RequireAuth adminOnly>
                    <AdminPanelPage />
                  </RequireAuth>
                }
              />
              <Route
                path="/my-books"
                element={
                  <RequireAuth>
                    <MyBookingsPage />
                  </RequireAuth>
                }
              />
            </Routes>
          </Container>
          <Footer />
        </Box>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
