import { useState } from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import SignInForm from '../../features/auth/SignInForm';
import RegisterForm from '../../features/auth/RegisterForm';

const AuthPage = () => {
  const [tab, setTab] = useState('sign-in');

  return (
    <div>
      <Typography variant="h4" className="page-title">
        Вход или регистрация
      </Typography>
      <Box sx={{ width: '100%', maxWidth: 500, mx: 'auto' }}>
        <Tabs value={tab} onChange={(_, value) => setTab(value)} centered>
          <Tab label="Вход" value="sign-in" />
          <Tab label="Регистрация" value="registration" />
        </Tabs>
      </Box>
      {tab === 'registration' ? <RegisterForm /> : <SignInForm />}
    </div>
  );
};

export default AuthPage;
