import { useState } from 'react';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Form, TextInput, email, minLength, required, useLogin } from 'react-admin';

const BRAND = 'Michi';

const validateEmail = [required('Podaj adres e-mail'), email('Niepoprawny adres e-mail')];
const validatePassword = [
  required('Podaj hasło'),
  minLength(8, 'Hasło musi mieć co najmniej 8 znaków'),
];

export function LoginPage() {
  const login = useLogin();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: Record<string, unknown>) => {
    setLoading(true);
    setError(null);
    try {
      await login({
        username: String(values.username ?? ''),
        password: String(values.password ?? ''),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się zalogować.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        background: 'linear-gradient(135deg, #1e3a8a 0%, #6d28d9 100%)',
      }}
    >
      <Paper
        elevation={8}
        sx={{ width: '100%', maxWidth: 420, p: { xs: 3, sm: 5 }, borderRadius: 3 }}
      >
        <Stack spacing={1} sx={{ mb: 3, alignItems: 'center' }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'grid',
              placeItems: 'center',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {BRAND.charAt(0)}
          </Box>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
            {BRAND}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Zaloguj się do panelu administratora
          </Typography>
        </Stack>

        <Form onSubmit={handleSubmit} noValidate>
          <Stack spacing={1}>
            {error && <Alert severity="error">{error}</Alert>}

            <TextInput
              source="username"
              label="E-mail"
              type="email"
              variant="outlined"
              autoComplete="username"
              validate={validateEmail}
              autoFocus
              fullWidth
            />
            <TextInput
              source="password"
              label="Hasło"
              type="password"
              variant="outlined"
              autoComplete="current-password"
              validate={validatePassword}
              fullWidth
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disableElevation
              disabled={loading}
              fullWidth
              sx={{ mt: 1, py: 1.4, textTransform: 'none', fontWeight: 600 }}
            >
              {loading ? 'Logowanie…' : 'Zaloguj się'}
            </Button>
          </Stack>
        </Form>

        <Typography
          variant="caption"
          sx={{ display: 'block', mt: 3, color: 'text.secondary', textAlign: 'center' }}
        >
          © {new Date().getFullYear()} {BRAND}
        </Typography>
      </Paper>
    </Box>
  );
}
