import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  useScrollTrigger,
  Slide,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion } from 'framer-motion';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: theme.palette.mode === 'dark' 
    ? 'rgba(30, 30, 30, 0.9)' 
    : 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  boxShadow: theme.palette.mode === 'dark'
    ? '0px 2px 20px rgba(0, 0, 0, 0.3)'
    : '0px 2px 20px rgba(0, 0, 0, 0.1)',
  borderBottom: theme.palette.mode === 'dark'
    ? '1px solid rgba(255, 255, 255, 0.1)'
    : '1px solid rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease-in-out',
}));

const NavButton = styled(Button)(({ theme, active }) => ({
  position: 'relative',
  color: theme.palette.text.primary,
  fontWeight: 500,
  fontSize: '0.95rem',
  textTransform: 'none',
  transition: 'all 0.3s ease-in-out',
  '&::after': {
    content: '""',
    position: 'absolute',
    width: active ? '100%' : '0%',
    height: '2px',
    bottom: '0',
    left: '0',
    backgroundColor: theme.palette.primary.main,
    transition: 'width 0.3s ease-in-out',
  },
  '&:hover::after': {
    width: '100%',
  },
  '&:hover': {
    color: theme.palette.primary.main,
    transform: 'translateY(-1px)',
  },
}));

const LogoText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
  fontWeight: 700,
  fontSize: '1.5rem',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

const HideOnScroll = (props) => {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
};

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('/');

  useEffect(() => {
    setActiveTab(location.pathname);
  }, [location]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { text: 'Home', path: '/' },
    { text: 'About', path: '/about' },
    { text: 'Projects', path: '/projects' },
    { text: 'Contact', path: '/contact' },
  ];

  const drawer = (
    <Box
      sx={{
        height: '100%',
        background: theme.palette.background.paper,
        py: 2,
        transition: 'background 0.3s ease-in-out',
      }}
      onClick={handleDrawerToggle}
    >
      <Box sx={{ textAlign: 'right', px: 2, mb: 2 }}>
        <IconButton 
          onClick={handleDrawerToggle}
          sx={{
            color: theme.palette.text.primary,
            '&:hover': {
              color: theme.palette.primary.main,
              transform: 'scale(1.1)',
            },
            transition: 'all 0.3s ease-in-out',
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem 
            key={item.text}
            component={RouterLink}
            to={item.path}
            sx={{
              color: activeTab === item.path ? theme.palette.primary.main : theme.palette.text.primary,
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' 
                  ? 'rgba(255, 255, 255, 0.05)' 
                  : 'rgba(0, 0, 0, 0.05)',
                transform: 'translateX(5px)',
              },
            }}
          >
            <ListItemText 
              primary={item.text}
              primaryTypographyProps={{
                sx: {
                  fontWeight: activeTab === item.path ? 600 : 400,
                  transition: 'font-weight 0.3s ease-in-out',
                },
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <HideOnScroll>
        <StyledAppBar position="fixed">
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ py: 1 }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                style={{ flexGrow: 1 }}
              >
                <LogoText
                  component={RouterLink}
                  to="/"
                  sx={{
                    textDecoration: 'none',
                  }}
                >
                  Suvhendu
                </LogoText>
              </motion.div>

              {isMobile ? (
                <IconButton
                  color="primary"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{
                    '&:hover': {
                      transform: 'scale(1.1)',
                      backgroundColor: theme.palette.mode === 'dark' 
                        ? 'rgba(255, 255, 255, 0.1)' 
                        : 'rgba(0, 0, 0, 0.1)',
                    },
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  <MenuIcon />
                </IconButton>
              ) : (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.text}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <NavButton
                        component={RouterLink}
                        to={item.path}
                        active={activeTab === item.path ? 1 : 0}
                      >
                        {item.text}
                      </NavButton>
                    </motion.div>
                  ))}
                </Box>
              )}
            </Toolbar>
          </Container>
        </StyledAppBar>
      </HideOnScroll>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { 
            width: 240,
            transition: 'background 0.3s ease-in-out',
          },
        }}
      >
        {drawer}
      </Drawer>
      
      {/* Add toolbar spacing when navbar is fixed */}
      <Toolbar />
    </>
  );
};

export default Navbar; 