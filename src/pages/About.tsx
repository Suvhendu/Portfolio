import React from 'react';
import { Container, Typography, Grid, Paper, Box } from '@mui/material';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const skills = [
    'React',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'HTML/CSS',
    'Material-UI',
  ];

  return (
    <Container>
      <Box sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h3" component="h1" gutterBottom>
            About Me
          </Typography>
          <Typography variant="body1" paragraph>
            I'm a full-stack developer passionate about creating beautiful and functional web applications.
            With a strong foundation in modern web technologies, I love turning complex problems into simple,
            beautiful, and intuitive solutions.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, mb: 3 }}>
            Skills
          </Typography>
          <Grid container spacing={2}>
            {skills.map((skill) => (
              <Grid item key={skill}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Paper
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      backgroundColor: 'primary.main',
                      color: 'white',
                    }}
                  >
                    <Typography>{skill}</Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Box>
    </Container>
  );
};

export default About; 