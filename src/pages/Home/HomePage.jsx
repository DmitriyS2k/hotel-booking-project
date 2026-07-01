import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import HomeGallery from '../../widgets/HomeGallery/HomeGallery';

const HomePage = () => {
  return (
    <div>
      <Box className="hero">
        <img
          src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/333470720.jpg?k=7914ac4bcbc2a2e5e03c2dcfb6f4dae1f5f264f760697f533627e9faa664be57&o=&hp=1"
          alt="Hotel Girske Povitria"
          style={{ width: '100%', maxHeight: 420, objectFit: 'cover', display: 'block' }}
        />
        <div className="hero-overlay">
          <Typography variant="h3" component="h1">
            Hotel Girske Povitria
          </Typography>
          <Typography variant="h6">Тишина гор в 50 км от Говерлы</Typography>
        </div>
      </Box>
      <HomeGallery />
    </div>
  );
};

export default HomePage;
