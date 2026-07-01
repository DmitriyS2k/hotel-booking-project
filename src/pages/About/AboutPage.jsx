import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

const AboutPage = () => {
  return (
    <div className="about-container">
      <Typography variant="h4" className="page-title">
        Информация о нас
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.9 }}>
            Лодж Girske Povitria 2 расположен в 50 км от горы Говерла. К услугам гостей общий лаундж,
            терраса и общая кухня. Предоставляется бесплатный Wi-Fi.
            <br />
            <br />
            В распоряжении гостей телевизор с плоским экраном и собственная ванная комната с душем,
            феном и бесплатными туалетно-косметическими принадлежностями. В некоторых номерах
            обустроена гостиная зона и/или балкон.
            <br />
            <br />
            Гости лоджа Girske Povitria 2 могут пользоваться принадлежностями для барбекю. Расстояние
            до международного аэропорта Ивано-Франковск составляет 60 км.
            <br />
            <br />
            Это любимая часть города Яремче среди наших гостей согласно независимым отзывам. Парам
            особенно нравится расположение — они оценили проживание в этом районе для поездки вдвоем.
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutPage;
