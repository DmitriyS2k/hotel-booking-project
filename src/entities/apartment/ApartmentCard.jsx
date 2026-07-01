import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import BalconyIcon from '@mui/icons-material/Balcony';
import PeopleIcon from '@mui/icons-material/People';
import { useAuthStore } from '../user/store';
import { useBookApartment } from './queries';

const ApartmentCard = ({ apartment }) => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const bookApartment = useBookApartment();

  const goToDetails = () => {
    navigate(`/apartments/${apartment.id}`);
  };

  const handleBook = (event) => {
    event.stopPropagation();
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    bookApartment.mutate({ apartmentId: apartment.id, userId: user.id });
  };

  return (
    <Card className="apart-card">
      <CardActionArea onClick={goToDetails}>
        <CardMedia
          component="img"
          image={apartment.pic}
          alt={`Апартаменты №${apartment.apart_number}`}
          className={`apart-card-media ${apartment.is_book ? 'is-booked' : ''}`}
        />
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Апартаменты №{apartment.apart_number}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={1.5}>
            <Chip size="small" icon={<PeopleIcon />} label={`${apartment.capacity} гостя`} />
            {apartment.is_conditioner && <Chip size="small" icon={<AcUnitIcon />} label="Кондиционер" />}
            {apartment.is_balcony && <Chip size="small" icon={<BalconyIcon />} label="Балкон" />}
          </Stack>
          <Typography className={`apart-status ${apartment.is_book ? 'booked' : 'free'}`}>
            {apartment.is_book ? 'Номер забронирован' : 'Номер свободен'}
          </Typography>
          <Typography variant="h6" color="primary" mt={1}>
            {apartment.price} грн / сутки
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button size="small" onClick={goToDetails}>
          Подробнее
        </Button>
        <Button
          size="small"
          variant="contained"
          disabled={apartment.is_book || bookApartment.isPending}
          onClick={handleBook}
        >
          Забронировать
        </Button>
      </CardActions>
    </Card>
  );
};

export default ApartmentCard;
