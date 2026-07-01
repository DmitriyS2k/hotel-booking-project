import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import ApartmentCard from '../../entities/apartment/ApartmentCard';
import { useApartments } from '../../entities/apartment/queries';

const CatalogPage = () => {
  const { data: apartments = [], isLoading, isError } = useApartments();

  return (
    <>
      <Typography variant="h4" className="page-title">
        Каталог номеров
      </Typography>

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {isError && <Alert severity="error">Не удалось загрузить каталог номеров</Alert>}

      <div className="apart-catalog">
        {apartments.map((item) => (
          <ApartmentCard key={item.id} apartment={item} />
        ))}
      </div>
    </>
  );
};

export default CatalogPage;
