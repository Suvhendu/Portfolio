import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Box,
  Chip,
  useTheme,
  Tooltip,
  Zoom,
} from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import { styled } from '@mui/material/styles';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
  },
}));

const StyledChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  background: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  '&:hover': {
    background: theme.palette.primary.dark,
  },
}));

const ProjectImage = styled(CardMedia)(({ theme }) => ({
  height: 250,
  position: 'relative',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%)',
    opacity: 0,
    transition: 'opacity 0.3s ease-in-out',
  },
  '&:hover::after': {
    opacity: 1,
  },
}));

const Projects = () => {
  const theme = useTheme();
  
  const projects = [
    {
      title: 'Office Login System',
      description: 'A comprehensive attendance management system that enables employees to track work hours and manage breaks efficiently. Features include secure authentication with JWT, role-based access control, and real-time work/break timers.',
      image: '/images/Office Login/Screenshot 2025-05-30 130429.png',
      github: 'https://github.com/Suvhendu/office-login-system',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Bootstrap'],
      features: [
        'Secure authentication with JWT',
        'Role-based access control',
        'Real-time work/break timers',
        'Attendance history tracking',
        'Dark/light themes'
      ]
    },
    {
      title: 'LearnHub',
      description: 'An interactive learning platform designed to provide comprehensive educational content with modern UI/UX. Features include course management, progress tracking, and responsive design for optimal learning experience across all devices.',
      image: '/images/LearnHub/Screenshot 2025-05-30 131754.png',
      github: 'https://github.com/Suvhendu/learnhub',
      technologies: ['React.js', 'JavaScript', 'CSS3', 'HTML5', 'Responsive Design'],
      features: [
        'Interactive course interface',
        'Progress tracking system',
        'Modern responsive design',
        'User-friendly navigation',
        'Cross-platform compatibility'
      ]
    },
    {
      title: 'Recipe Explorer',
      description: 'A platform for discovering and sharing recipes with features like search functionality and a "Surprise Me" option. Includes categorized navigation and animated UI elements for enhanced user experience.',
      image: '/images/Recepie Explorer/Screenshot 2025-05-30 131049.png',
      github: 'https://github.com/Suvhendu/recipe-explorer',
      technologies: ['React.js', 'CSS3', 'API Integration', 'Responsive Design'],
      features: [
        'Recipe search functionality',
        'Surprise Me feature',
        'Categorized navigation',
        'Animated UI elements',
        'Mobile responsive design'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <Container>
      <Box sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography 
            variant="h2" 
            gutterBottom
            sx={{
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textAlign: 'center',
              mb: 4,
            }}
          >
            My Projects
          </Typography>
          <Typography 
            variant="body1" 
            paragraph 
            sx={{ 
              textAlign: 'center',
              maxWidth: '800px',
              margin: '0 auto',
              mb: 6,
            }}
          >
            Here are some of my recent projects. Each one represents a unique challenge and learning experience.
            Check out my{' '}
            <Button 
              href="https://github.com/Suvhendu" 
              target="_blank"
              startIcon={<GitHubIcon />}
              sx={{ 
                textTransform: 'none',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              GitHub profile
            </Button>
            {' '}for more.
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {projects.map((project, index) => (
              <Grid item xs={12} md={6} key={project.title}>
                <motion.div variants={cardVariants}>
                  <StyledCard>
                    <ProjectImage
                      component="img"
                      image={project.image}
                      alt={project.title}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h5" gutterBottom component="h2">
                        {project.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {project.description}
                      </Typography>
                      <Box sx={{ mb: 2 }}>
                        {project.technologies.map((tech) => (
                          <StyledChip
                            key={tech}
                            label={tech}
                            size="small"
                          />
                        ))}
                      </Box>
                      <Typography variant="subtitle2" color="primary" gutterBottom>
                        Key Features:
                      </Typography>
                      <ul style={{ paddingLeft: '20px', margin: '8px 0' }}>
                        {project.features.map((feature, idx) => (
                          <li key={idx}>
                            <Typography variant="body2" color="text.secondary">
                              {feature}
                            </Typography>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0, justifyContent: 'center' }}>
                      <Tooltip title="View Source Code" TransitionComponent={Zoom} arrow>
                        <Button
                          variant="contained"
                          startIcon={<GitHubIcon />}
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          color="primary"
                          sx={{
                            minWidth: '150px',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                            },
                          }}
                        >
                          View Code
                        </Button>
                      </Tooltip>
                    </CardActions>
                  </StyledCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Box>
    </Container>
  );
};

export default Projects; 