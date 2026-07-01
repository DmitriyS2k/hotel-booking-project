import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useSignIn } from '../../entities/user/queries';

const SignInSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Не менее 2 символов').required('Обязательно'),
  password: Yup.string().min(2, 'Не менее 2 символов').required('Обязательно'),
});

const SignInForm = () => {
  const navigate = useNavigate();
  const signIn = useSignIn();

  return (
    <div>
      <Formik
        initialValues={{ name: '', password: '' }}
        validateOnBlur
        validationSchema={SignInSchema}
        onSubmit={(values) => {
          signIn.mutate(values, {
            onSuccess: (user) => {
              if (user) {
                navigate('/');
              }
            },
          });
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          isValid,
          dirty,
        }) => (
          <Form>
            <div className="signin-form-container">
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
              <Button
                variant="contained"
                type="submit"
                disabled={!isValid && !dirty}
              >
                Войти
              </Button>
              {signIn.isSuccess && !signIn.data && (
                <Alert severity="error">Неправильный логин или пароль!</Alert>
              )}
              {signIn.isError && (
                <Alert severity="error">
                  Не удалось выполнить вход. Попробуйте ещё раз.
                </Alert>
              )}
            </div>
          </Form>
        )}
      </Formik>
      <div className="auth-helper-text">
        <p>Тестовые данные: Dima / qwerty1</p>
      </div>
    </div>
  );
};

export default SignInForm;
