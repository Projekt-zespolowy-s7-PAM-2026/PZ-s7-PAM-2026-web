import { useState } from 'react';
import { Alert, Box, Button, Stack, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { Form, TextInput, email, minLength, required, useLogin } from 'react-admin';


const COLORS = {
  background: '#E4EBD2',
  title: '#1F3D2B',
  muted: '#6B7F6B',
  accent: '#2A8A6A',
  accentDark: '#1F6B52',
  buttonBg: '#E4DBBE',
  buttonBgHover: '#D9CFAE',
  buttonText: '#1F3D2B',
  white: '#FFFFFF',
} as const;

const inputSx: SxProps<Theme> = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '14px',
    backgroundColor: COLORS.white,
    '& fieldset': { borderColor: COLORS.accent, borderWidth: 1.5 },
    '&:hover fieldset': { borderColor: COLORS.accentDark },
    '&.Mui-focused fieldset': { borderColor: COLORS.accentDark },
  },
  '& .MuiInputLabel-root': { color: COLORS.muted },
  '& .MuiInputLabel-root.Mui-focused': { color: COLORS.accentDark },
};

const primaryButtonSx: SxProps<Theme> = {
  mt: 1,
  height: 52,
  borderRadius: '14px',
  textTransform: 'none',
  fontWeight: 700,
  fontSize: 16,
  color: COLORS.buttonText,
  backgroundColor: COLORS.buttonBg,
  '&:hover': { backgroundColor: COLORS.buttonBgHover },
  '&.Mui-disabled': { backgroundColor: COLORS.buttonBg, opacity: 0.6, color: COLORS.buttonText },
};
const validateEmail = [required('Podaj adres e-mail'), email('Niepoprawny adres e-mail')];
const validatePassword = [
  required('Podaj hasło'),
  minLength(8, 'Hasło musi mieć co najmniej 8 znaków'),
];

export function LoginPage() {
  const login = useLogin();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (values: Record<string, unknown>) => {
    setLoading(true);
    setError(null);
    setNotice(null);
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

  const showUnavailable = () => {
    setError(null);
    setNotice('Ta opcja nie jest jeszcze dostępna.');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: { xs: 'flex-start', sm: 'center' },
        px: 3,
        py: { xs: 4, sm: 6 },
        backgroundColor: COLORS.background,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 420 }}>
        <Box
          sx={{
            width: 72,
            height: 72,
            mb: 3,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            fontSize: 36,
            fontWeight: 800,
            color: COLORS.title,
            border: `3px solid ${COLORS.title}`,
          }}
        >
          M
        </Box>

        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 800,
            fontSize: { xs: 26, sm: 30 },
            lineHeight: 1.2,
            color: COLORS.title,
          }}
        >
          Witaj z powrotem wędrowcze!
        </Typography>
        <Typography sx={{ mt: 1, mb: 3, color: COLORS.muted }}>Zaloguj się.</Typography>

        <Form onSubmit={handleSubmit} noValidate>
          <Stack spacing={1.5}>
            {error && <Alert severity="error">{error}</Alert>}
            {notice && <Alert severity="info">{notice}</Alert>}

            <TextInput
              source="username"
              label="E-mail"
              type="email"
              variant="outlined"
              autoComplete="username"
              validate={validateEmail}
              sx={inputSx}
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
              sx={inputSx}
              fullWidth
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                type="button"
                variant="text"
                size="small"
                onClick={showUnavailable}
                sx={{
                  minWidth: 0,
                  p: 0,
                  textTransform: 'none',
                  fontWeight: 600,
                  color: COLORS.accent,
                }}
              >
              </Button>
            </Box>

            <Button
              type="submit"
              variant="contained"
              disableElevation
              disabled={loading}
              fullWidth
              sx={primaryButtonSx}
            >
              {loading ? 'Logowanie…' : 'Zaloguj się'}
            </Button>
          </Stack>
        </Form>

      </Box>
    </Box>
  );
}
