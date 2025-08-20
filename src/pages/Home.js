import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Avatar,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';

const LargeAvatar = styled(Avatar)(({ theme }) => ({
  width: 280,
  height: 280,
  border: `4px solid ${theme.palette.primary.main}`,
  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  backgroundColor: theme.palette.primary.main,
  '&:hover': {
    transform: 'scale(1.02)',
    boxShadow: '0 8px 32px rgba(31, 38, 135, 0.25)',
  },
}));

const GradientTypography = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
  textAlign: 'left',
}));

const SocialButton = styled(Button)(({ theme }) => ({
  marginRight: theme.spacing(2),
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-3px)',
  },
}));

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [imageError, setImageError] = useState(false);

  return (
    <Container>
      <Box
        sx={{
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          py: 8,
        }}
      >
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                variant="h6"
                color="primary"
                gutterBottom
                sx={{ fontWeight: 500 }}
              >
                Hello, I'm
              </Typography>
              <GradientTypography
                variant="h2"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  fontSize: isMobile ? '2.5rem' : '3.5rem',
                  mb: 2,
                }}
              >
                Suvhendu Saha
              </GradientTypography>
              <Typography
                variant="h5"
                color="textSecondary"
                gutterBottom
                sx={{ mb: 3 }}
              >
                Full Stack Developer
              </Typography>
              <Typography
                variant="body1"
                color="textSecondary"
                paragraph
                sx={{ mb: 4, maxWidth: '600px' }}
              >
                I specialize in building exceptional digital experiences. Currently, I'm focused on building accessible,
                human-centered products using MERN stack technologies.
              </Typography>
              <Box sx={{ mb: 4 }}>
                <SocialButton
                  variant="contained"
                  color="primary"
                  startIcon={<LinkedInIcon />}
                  href="https://www.linkedin.com/in/suvhendu-saha/"
                  target="_blank"
                >
                  LinkedIn
                </SocialButton>
                <SocialButton
                  variant="outlined"
                  color="primary"
                  startIcon={<GitHubIcon />}
                  href="https://github.com/Suvhendu"
                  target="_blank"
                >
                  GitHub
                </SocialButton>
                <SocialButton
                  variant="outlined"
                  color="primary"
                  startIcon={<EmailIcon />}
                  href="mailto:suvhendusaha99@gmail.com"
                >
                  Contact
                </SocialButton>
              </Box>
            </motion.div>
          </Grid>
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0, 0.71, 0.2, 1.01],
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    top: '20px',
                    left: '20px',
                    borderRadius: '50%',
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}20)`,
                    zIndex: -1,
                  },
                }}
              >
                <LargeAvatar
                  alt="Suvhendu Saha"
                  src={imageError ? null : "/images/profile/profile.jpg"}
                  onError={() => setImageError(true)}
                  sx={{
                    width: isMobile ? 220 : 280,
                    height: isMobile ? 220 : 280,
                  }}
                >
                  {imageError && <PersonIcon sx={{ fontSize: 120 }} />}
                </LargeAvatar>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Home; 