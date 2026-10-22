import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { alpha } from '@mui/material/styles';
import { Avatar, Box, ButtonBase, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight2, Book1, Crown1, Edit2, Headphone, People } from 'iconsax-react';

// project-imports
import Logo from 'components/logo';
import AuthWrapper3 from 'sections/auth/AuthWrapper3';
import { useAuth } from 'contexts/AuthContext';
import { getDemoAuthTokens, getDemoUserByRole } from './handlers/auth';
import { resetDemo } from './demoReset';
import { DASHBOARD_PATHS } from './utils';

// Per-demo config: one entry per role. Keys must match DEMO_USERS and DASHBOARD_PATHS.
const ROLES = [
  { key: 'admin', label: 'Admin', description: 'Manage companies, courses, users and billing', icon: Crown1 },
  { key: 'contributor', label: 'Contributor', description: 'Create and publish course content', icon: Edit2 },
  { key: 'groupLeader', label: 'Group Leader', description: 'Track your team’s training progress', icon: People },
  { key: 'subscriber', label: 'Subscriber', description: 'Take courses as a learner', icon: Book1 },
  { key: 'supportAgent', label: 'Support Agent', description: 'Handle help desk tickets', icon: Headphone }
];

// ==============================|| DEMO LOGIN - ROLE PICKER ||============================== //

export default function DemoLogin() {
  const navigate = useNavigate();
  const { passwordlessLogin } = useAuth();
  const [loadingRole, setLoadingRole] = useState(null);
  const [error, setError] = useState('');

  const handleSignInAs = async (roleKey) => {
    setLoadingRole(roleKey);
    setError('');
    try {
      const user = getDemoUserByRole(roleKey);
      if (!user) throw new Error('Unknown role');
      await passwordlessLogin(getDemoAuthTokens(user));
      navigate(DASHBOARD_PATHS[roleKey] || '/login');
    } catch (err) {
      setError(err.message || 'Sign in failed');
      setLoadingRole(null);
    }
  };

  return (
    <AuthWrapper3>
      <Grid container spacing={3} sx={{ minHeight: '100%', alignContent: 'space-between' }}>
        <Grid item xs={12}>
          <Logo />
        </Grid>
        <Grid item xs={12}>
          <Box sx={{ maxWidth: 440, mx: 'auto' }}>
            <Stack spacing={1} sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h3">Explore the demo</Typography>
              <Typography color="text.secondary">Pick a role to sign in instantly — no email or password needed.</Typography>
            </Stack>
            <Stack spacing={1.5}>
              {ROLES.map(({ key, label, description, icon: Icon }) => (
                <ButtonBase
                  key={key}
                  disabled={!!loadingRole}
                  onClick={() => handleSignInAs(key)}
                  sx={(theme) => ({
                    width: '100%',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    gap: 2,
                    p: 2,
                    borderRadius: 1.5,
                    border: `1px solid ${theme.palette.divider}`,
                    transition: 'border-color 0.15s, background-color 0.15s',
                    '&:hover, &.Mui-focusVisible': {
                      borderColor: theme.palette.primary.main,
                      bgcolor: alpha(theme.palette.primary.main, 0.04)
                    },
                    '&.Mui-disabled': { opacity: loadingRole === key ? 1 : 0.5 }
                  })}
                >
                  <Avatar variant="rounded" sx={{ bgcolor: 'primary.lighter', color: 'primary.main', width: 44, height: 44 }}>
                    <Icon size={22} variant="Bulk" />
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="subtitle1">{label}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {description}
                    </Typography>
                  </Box>
                  {loadingRole === key ? <CircularProgress size={20} /> : <ArrowRight2 size={18} />}
                </ButtonBase>
              ))}
            </Stack>
            {error && (
              <Typography color="error" variant="body2" textAlign="center" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="caption" color="text.secondary" component="p" textAlign="center">
            Demo mode with sample data.{' '}
            <Typography
              component="span"
              variant="caption"
              color="primary"
              onClick={resetDemo}
              sx={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              Reset demo data
            </Typography>{' '}
            (Ctrl + Shift + R)
          </Typography>
        </Grid>
      </Grid>
    </AuthWrapper3>
  );
}
