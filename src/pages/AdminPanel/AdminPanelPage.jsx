import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useApartments, useUnbookApartment } from '../../entities/apartment/queries';

const AdminPanelPage = () => {
  const { data: apartments = [] } = useApartments();
  const unbookApartment = useUnbookApartment();
  const [activeItemId, setActiveItemId] = useState(null);

  const bookedCount = useMemo(() => apartments.filter((item) => item.is_book).length, [apartments]);
  const progress = apartments.length ? (bookedCount * 100) / apartments.length : 0;

  return (
    <div className="admin-panel-container">
      <Card className="admin-panel-card">
        <Typography variant="h5">Инфографика</Typography>
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
          <CircularProgress variant="determinate" size={150} value={progress} />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: 'absolute',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h4" color="text.secondary">
              {bookedCount} / {apartments.length}
            </Typography>
          </Box>
        </Box>
        <Typography fontWeight={700}>Забронировано</Typography>
      </Card>

      <Card className="admin-panel-card">
        <Typography variant="h5">Бронь номеров</Typography>
        <div className="admin-panel-book-item-container">
          {apartments.map((item) => (
            <div
              key={item.id}
              className={`admin-panel-book-item ${item.id === activeItemId ? 'active' : ''}`}
              style={{ backgroundColor: item.is_book ? '#c94a3b' : '#2e7d4f' }}
              onClick={() => setActiveItemId(item.id)}
            >
              {item.apart_number}
            </div>
          ))}
        </div>
        <Button
          variant="contained"
          disabled={!activeItemId || unbookApartment.isPending}
          onClick={() => unbookApartment.mutate(activeItemId)}
        >
          Разбронировать
        </Button>
      </Card>
    </div>
  );
};

export default AdminPanelPage;
