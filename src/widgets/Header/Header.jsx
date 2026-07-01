import { NavLink, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import HolidayVillageIcon from '@mui/icons-material/HolidayVillage';
import Typography from '@mui/material/Typography';
import { useAuthStore } from '../../entities/user/store';

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, signOut } = useAuthStore();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2, flexWrap: 'wrap', py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
            <HolidayVillageIcon sx={{ color: '#fff' }} />
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
              Girske Povitria
            </Typography>
          </Box>
          <nav className="main-menu">
            <ul>
              <li>
                <NavLink to="/" end>
                  Главная
                </NavLink>
              </li>
              <li>
                <NavLink to="/catalog">Каталог</NavLink>
              </li>
              <li>
                <NavLink to="/aboutus">О нас</NavLink>
              </li>
            </ul>
          </nav>

          {isAuthenticated ? (
            <div className="right-button-group">
              <span>Здравствуйте, {user.name}</span>
              {user.is_admin && (
                <Button color="inherit" onClick={() => navigate('/admin-panel')}>
                  Admin Panel
                </Button>
              )}
              <Button color="inherit" onClick={() => navigate('/my-books')}>
                Моя бронь
              </Button>
              <Button
                color="inherit"
                onClick={() => {
                  signOut();
                  navigate('/signin');
                }}
              >
                Выйти
              </Button>
            </div>
          ) : (
            <Button color="inherit" variant="outlined" onClick={() => navigate('/signin')}>
              Войти
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
