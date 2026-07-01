import { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useRegister } from '../../entities/user/queries';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Не менее 2 символов').required('Обязательно'),
  phone: Yup.string().required('Обязательно'),
  password: Yup.string().min(2, 'Не менее 2 символов').required('Обязательно'),
});

const RegisterForm = () => {
  const navigate = useNavigate();
  const register = useRegister();
  const [successVisible, setSuccessVisible] = useState(false);

  return (
    <div>
      <Formik
        initialValues={{ name: '', phone: '', password: '' }}
        validateOnBlur
        validationSchema={RegisterSchema}
        onSubmit={(values) => {
          const newUser = { ...values, is_admin: false };
          register.mutate(newUser, {
            onSuccess: () => {
              setSuccessVisible(true);
              setTimeout(() => navigate('/catalog'), 1500);
            },
          });
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, isValid, dirty }) => (
          <Form>
            <div className="register-form-container">
              <TextField
                id="name"
                label="Имя"
                name="name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.name}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
              />
              <TextField
                id="phone"
                label="Телефон"
                name="phone"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.phone}
                error={touched.phone && Boolean(errors.phone)}
                helperText={touched.phone && errors.phone}
              />
              <TextField
                id="password"
                label="Пароль"
                type="password"
                name="password"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
              />
              <Button variant="contained" type="submit" disabled={!isValid && !dirty}>
                Зарегистрироваться
              </Button>
              {register.isError && (
                <Alert severity="error">Не удалось зарегистрироваться. Возможно, имя уже занято.</Alert>
              )}
              {successVisible && (
                <Alert severity="success">Вы успешно зарегистрированы! Переходим к каталогу...</Alert>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default RegisterForm;
