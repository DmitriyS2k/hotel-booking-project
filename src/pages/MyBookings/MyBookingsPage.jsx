import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import ApartmentCard from '../../entities/apartment/ApartmentCard';
import { useApartmentsByUser } from '../../entities/apartment/queries';
import { useAuthStore } from '../../entities/user/store';

const MyBookingsPage = () => {
  const { user } = useAuthStore();
  const { data: apartments = [], isLoading } = useApartmentsByUser(user?.id);

  return (
    <div>
      <Typography variant="h4" className="page-title">
        Мои брони
      </Typography>

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {!isLoading && apartments.length === 0 && (
        <Typography textAlign="center" color="text.secondary">
          У вас пока нет забронированных номеров
        </Typography>
      )}

      <div className="apart-catalog">
        {apartments.map((item) => (
          <ApartmentCard key={item.id} apartment={item} />
        ))}
      </div>
    </div>
  );
};

export default MyBookingsPage;
