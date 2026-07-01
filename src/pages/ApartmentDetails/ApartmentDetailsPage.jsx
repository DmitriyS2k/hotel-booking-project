import { useNavigate, useParams } from 'react-router-dom';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import BalconyIcon from '@mui/icons-material/Balcony';
import PeopleIcon from '@mui/icons-material/People';
import { useApartment, useBookApartment } from '../../entities/apartment/queries';
import { useAuthStore } from '../../entities/user/store';

const ApartmentDetailsPage = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { data: apartment, isLoading } = useApartment(params.id);
  const { isAuthenticated, user } = useAuthStore();
  const bookApartment = useBookApartment();

  if (isLoading || !apartment) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  const handleBook = () => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    bookApartment.mutate({ apartmentId: apartment.id, userId: user.id });
  };

  return (
    <div className="single-apart-page">
      <Card className="single-apart-card">
        <div className="single-apart-img">
          <img src={apartment.pic} alt={`Апартаменты №${apartment.apart_number}`} />
        </div>
        <div className="single-apart-text">
          <Typography variant="h4" gutterBottom>
            Апартаменты №{apartment.apart_number}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={1}>
            <Chip icon={<PeopleIcon />} label={`${apartment.capacity} гостя`} />
            {apartment.is_conditioner && <Chip icon={<AcUnitIcon />} label="Кондиционер" />}
            {apartment.is_balcony && <Chip icon={<BalconyIcon />} label="Балкон" />}
          </Stack>
          <Typography className={`apart-status ${apartment.is_book ? 'booked' : 'free'}`}>
            {apartment.is_book ? 'Номер забронирован' : 'Номер свободен'}
          </Typography>
          <Typography variant="h5" color="primary" mt={1}>
            {apartment.price} грн / сутки
          </Typography>
          <Button
            variant="contained"
            size="large"
            disabled={apartment.is_book || bookApartment.isPending}
            onClick={handleBook}
            sx={{ mt: 2, alignSelf: 'flex-start' }}
          >
            Забронировать
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ApartmentDetailsPage;
