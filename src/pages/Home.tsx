import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  return (
    <Container>
      <Box
        sx={{
          minHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography variant="h2" component="h1" gutterBottom>
            Welcome to My Portfolio
          </Typography>
          <Typography variant="h5" color="textSecondary" paragraph>
            I'm a passionate developer creating amazing web experiences
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            href="#projects"
            sx={{ mt: 4 }}
          >
            View My Work
          </Button>
        </motion.div>
      </Box>
    </Container>
  );
};

export default Home; 