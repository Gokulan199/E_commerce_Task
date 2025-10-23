import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  MenuItem,
  Container,
  Avatar,
  Button,
  Tooltip,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingCart,
  Favorite,
  Dashboard,
  AdminPanelSettings,
  Home,
  Logout,
  Login,
} from '@mui/icons-material';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorElUser, setAnchorElUser] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = async () => {
    try {
      await logout();
      handleCloseUserMenu();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const menuItems = [
    { text: 'Products', icon: <Home />, path: '/' },
    ...(user ? [
      { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
      { text: 'Cart', icon: <ShoppingCart />, path: '/cart' },
    ] : []),
  ];

  const drawer = (
    <Box sx={{ width: 280 }}>
      <Box sx={{ p: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
          E-Shop
        </Typography>
        {user && (
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar src={user.photoURL} sx={{ width: 48, height: 48 }} />
            <Box>
              <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }}>
                {user.displayName}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                {user.email}
              </Typography>
            </Box>
          </Box>
        )}
      </Box>

      <List sx={{ p: 2 }}>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => {
              navigate(item.path);
              setDrawerOpen(false);
            }}
            sx={{
              borderRadius: 2,
              mb: 1,
              '&:hover': {
                backgroundColor: 'primary.main',
                color: 'white',
                '& .MuiListItemIcon-root': { color: 'white' },
              },
            }}
          >
            <ListItemIcon sx={{ color: 'primary.main' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>

      {user && (
        <>
          <Divider sx={{ my: 2 }} />
          <List sx={{ px: 2 }}>
            <ListItem
              button
              onClick={handleLogout}
              sx={{
                borderRadius: 2,
                color: 'error.main',
                '&:hover': {
                  backgroundColor: 'error.main',
                  color: 'white',
                  '& .MuiListItemIcon-root': { color: 'white' },
                },
              }}
            >
              <ListItemIcon sx={{ color: 'error.main' }}>
                <Logout />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItem>
          </List>
        </>
      )}
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: 'blur(20px)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
          color: 'text.primary',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {isMobile && (
              <IconButton size="large" onClick={() => setDrawerOpen(true)} sx={{ mr: 2 }}>
                <MenuIcon />
              </IconButton>
            )}

            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                mr: 2,
                display: 'flex',
                fontWeight: 800,
                fontSize: '1.5rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textDecoration: 'none',
                flexGrow: isMobile ? 1 : 0,
              }}
            >
              E_Shop
            </Typography>

            {!isMobile && (
              <Box sx={{ flexGrow: 1, display: 'flex', gap: 2, ml: 4 }}>
                <Button
                  component={Link}
                  to="/"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  Products
                </Button>
                {user && (
                  <>
                    <Button
                      component={Link}
                      to="/dashboard"
                      sx={{
                        color: 'text.primary',
                        fontWeight: 600,
                        textTransform: 'none',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      Dashboard
                    </Button>
                    <Button
                      component={Link}
                      to="/cart"
                      startIcon={<ShoppingCart />}
                      sx={{
                        color: 'text.primary',
                        fontWeight: 600,
                        textTransform: 'none',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      Cart
                    </Button>
                    {user.email === 'kathiravanvittopa717@gmail.com' && (
                      <Button
                        component={Link}
                        to="/admin"
                        startIcon={<AdminPanelSettings />}
                        sx={{
                          color: 'text.primary',
                          fontWeight: 600,
                          textTransform: 'none',
                          '&:hover': { color: 'primary.main' },
                        }}
                      >
                        Admin
                      </Button>
                    )}
                  </>
                )}
              </Box>
            )}

            <Box sx={{ flexGrow: 0 }}>
              {user ? (
                <Tooltip title="Account settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt={user.displayName} src={user.photoURL} />
                  </IconButton>
                </Tooltip>
              ) : (
                <Button
                  component={Link}
                  to="/login"
                  variant="contained"
                  startIcon={<Login />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    boxShadow: '0 4px 20px rgba(102,126,234,0.4)',
                    color: 'white',
                    '&:hover': {
                      boxShadow: '0 6px 25px rgba(102,126,234,0.6)',
                      transform: 'translateY(-1px)',
                    },
                    textTransform: 'none',
                  }}
                >
                  Login
                </Button>
              )}

              <Menu
                sx={{ mt: '45px' }}
                anchorEl={anchorElUser}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                <MenuItem
                  onClick={() => {
                    navigate('/dashboard');
                    handleCloseUserMenu();
                  }}
                >
                  <Dashboard sx={{ mr: 1 }} /> Dashboard
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <Logout sx={{ mr: 1 }} /> Logout
                </MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
