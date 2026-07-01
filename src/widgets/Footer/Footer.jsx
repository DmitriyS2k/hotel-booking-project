import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import HolidayVillageIcon from '@mui/icons-material/HolidayVillage';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const SOCIAL_LINKS = [
  { href: 'https://github.com/DmitriyS2k', label: 'GitHub', icon: GitHubIcon },
  {
    href: 'https://www.linkedin.com/in/dmytro-stelmashuk-21b034234/',
    label: 'LinkedIn',
    icon: LinkedInIcon,
  },
];

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 6,
        background: 'linear-gradient(120deg, #164f42 0%, #1f6f5c 60%, #2c8a72 100%)',
        boxShadow: '0 -4px 20px rgba(22, 79, 66, 0.25)',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: 3,
          py: 3,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <HolidayVillageIcon sx={{ color: '#fff' }} />
          <Typography sx={{ color: '#fff', fontWeight: 700 }}>Girske Povitria</Typography>
        </Box>

        <Typography sx={{ color: 'rgba(255, 255, 255, 0.85)' }}>2024 Girske Povitria</Typography>

        <Stack direction="row" spacing={1}>
          {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
            <IconButton
              key={label}
              component="a"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              sx={{ color: '#fff' }}
            >
              <Icon />
            </IconButton>
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default Footer;
