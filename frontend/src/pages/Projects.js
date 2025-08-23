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
  Paper,
  Divider,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import StarIcon from '@mui/icons-material/Star';
import { styled } from '@mui/material/styles';

// Enhanced styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 20,
  background: theme.palette.mode === 'dark' 
    ? 'linear-gradient(145deg, #1e1e1e 0%, #2d2d2d 100%)'
    : 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
  border: theme.palette.mode === 'dark'
    ? '1px solid rgba(255, 255, 255, 0.1)'
    : '1px solid rgba(0, 0, 0, 0.08)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: theme.palette.mode === 'dark'
      ? '0 20px 40px rgba(0, 0, 0, 0.6)'
      : '0 20px 40px rgba(0, 0, 0, 0.15)',
    '& .project-image': {
      transform: 'scale(1.1)',
    },
    '& .project-overlay': {
      opacity: 1,
    },
  },
}));

const StyledChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(45deg, #1976d2, #42a5f5)'
    : 'linear-gradient(45deg, #1976d2, #64b5f6)',
  color: '#ffffff',
  fontWeight: 600,
  fontSize: '0.75rem',
  height: 28,
  '&:hover': {
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(45deg, #1565c0, #1976d2)'
      : 'linear-gradient(45deg, #1565c0, #1976d2)',
    transform: 'translateY(-2px)',
  },
  transition: 'all 0.3s ease-in-out',
}));

const ProjectImage = styled(CardMedia)(({ theme }) => ({
  height: 280,
  position: 'relative',
  overflow: 'hidden',
  transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(233, 30, 99, 0.1) 100%)',
    opacity: 0,
    transition: 'opacity 0.3s ease-in-out',
    zIndex: 1,
  },
  '&:hover::before': {
    opacity: 1,
  },
}));

const ProjectOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.9) 0%, rgba(233, 30, 99, 0.9) 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  opacity: 0,
  transition: 'opacity 0.3s ease-in-out',
  zIndex: 2,
}));

const EnhancedButton = styled(Button)(({ theme }) => ({
  borderRadius: 25,
  padding: '12px 24px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '0.9rem',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(25, 118, 210, 0.3)'
    : '0 4px 20px rgba(25, 118, 210, 0.2)',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: theme.palette.mode === 'dark'
      ? '0 8px 30px rgba(25, 118, 210, 0.4)'
      : '0 8px 30px rgba(25, 118, 210, 0.3)',
  },
}));

const Projects = () => {
  const theme = useTheme();

  const projects = [
    {
      title: 'To-Do App',
      description: 'A simple and intuitive task management application built with vanilla web technologies. Features include adding, completing, and deleting tasks with a clean and responsive user interface.',
      image: '/images/To-Do/Screenshot 2025-08-23 210948.png',
      images: [
        '/images/To-Do/Screenshot 2025-08-23 210948.png',
        '/images/To-Do/Screenshot 2025-08-23 210924.png',
        '/images/To-Do/Screenshot 2025-08-23 210854.png'
      ],
      github: 'https://github.com/Suvhendu/To-Do',
      live: 'https://suvhendu.github.io/To-Do/',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      features: [
        'Add new tasks easily',
        'Mark tasks as completed',
        'Delete completed tasks',
        'Clean and intuitive UI',
        'Responsive design for all devices'
      ],
      difficulty: 'Beginner',
      rating: 4.5
    },
    {
      title: 'Office Login System',
      description: 'A comprehensive attendance management system that enables employees to track work hours and manage breaks efficiently. Features include secure authentication with JWT, role-based access control, and real-time work/break timers.',
      image: '/images/Office Login/Screenshot 2025-05-30 130429.png',
      github: 'https://github.com/Suvhendu/office-login-system',
      live: 'https://office-login-system.vercel.app/',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Bootstrap'],
      features: [
        'Secure authentication with JWT',
        'Role-based access control',
        'Real-time work/break timers',
        'Attendance history tracking',
        'Dark/light themes'
      ],
      difficulty: 'Advanced',
      rating: 4.8
    },
    {
      title: 'LearnHub',
      description: 'An interactive learning platform designed to provide comprehensive educational content with modern UI/UX. Features include course management, progress tracking, and responsive design for optimal learning experience across all devices.',
      image: '/images/LearnHub/Screenshot 2025-05-30 131754.png',
      github: 'https://github.com/Suvhendu/learnhub',
      live: 'https://learnhub-suvhendu.vercel.app/',
      technologies: ['React.js', 'JavaScript', 'CSS3', 'HTML5', 'Responsive Design'],
      features: [
        'Interactive course interface',
        'Progress tracking system',
        'Modern responsive design',
        'User-friendly navigation',
        'Cross-platform compatibility'
      ],
      difficulty: 'Intermediate',
      rating: 4.6
    },
      {
        title: 'Recipe Explorer',
        description: 'A platform for discovering and sharing recipes with features like search functionality and a "Surprise Me" option. Includes categorized navigation and animated UI elements for enhanced user experience.',
        image: '/images/Recepie Explorer/1.png',
        images: [
          '/images/Recepie Explorer/1.png',
          '/images/Recepie Explorer/2.png',
          '/images/Recepie Explorer/3.png',
          '/images/Recepie Explorer/4.png'
        ],
        github: 'https://github.com/Suvhendu/Recipe-Explorer',
        live: 'https://recipe-explorer-suvhendu.vercel.app/',
        technologies: ['React.js', 'CSS3', 'API Integration', 'Responsive Design'],
        features: [
          'Recipe search functionality',
          'Surprise Me feature',
          'Categorized navigation',
          'Animated UI elements',
          'Mobile responsive design'
        ],
        difficulty: 'Intermediate',
        rating: 4.7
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
    hidden: { y: 60, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: theme.palette.mode === 'dark'
        ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
        : 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 50%, #f8f9fa 100%)',
      py: 8,
    }}>
      <Container maxWidth="lg">
        {/* Enhanced Header Section */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant="h1" 
              gutterBottom
              sx={{
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                fontWeight: 800,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 3,
                textShadow: theme.palette.mode === 'dark' 
                  ? '0 0 30px rgba(25, 118, 210, 0.3)' 
                  : '0 0 20px rgba(25, 118, 210, 0.2)',
              }}
            >
              My Projects
            </Typography>
            <Typography 
              variant="h5" 
              paragraph 
              sx={{ 
                color: theme.palette.text.secondary,
                maxWidth: '800px',
                margin: '0 auto',
                mb: 4,
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              Here are some of my recent projects. Each one represents a unique challenge and learning experience.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <EnhancedButton
                href="https://github.com/Suvhendu" 
                target="_blank"
                startIcon={<GitHubIcon />}
                variant="contained"
                size="large"
              >
                View GitHub Profile
              </EnhancedButton>
              <EnhancedButton
                href="https://github.com/Suvhendu?tab=repositories" 
                target="_blank"
                startIcon={<LaunchIcon />}
                variant="outlined"
                size="large"
              >
                Browse All Repos
              </EnhancedButton>
            </Box>
          </Box>
        </motion.div>

        {/* Enhanced Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid item xs={12} lg={6} key={project.title}>
                <motion.div variants={cardVariants}>
                  <StyledCard>
                    {/* Enhanced Image Section */}
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <ProjectImage
                        className="project-image"
                        component="img"
                        image={project.image}
                        alt={project.title}
                      />
                      <ProjectOverlay className="project-overlay">
                        <Box sx={{ textAlign: 'center', color: 'white' }}>
                          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                            {project.title}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                            <EnhancedButton
                              href={project.github}
                              target="_blank"
                              startIcon={<GitHubIcon />}
                              variant="contained"
                              sx={{ 
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                color: 'white',
                                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.3)' }
                              }}
                            >
                              Code
                            </EnhancedButton>
                            {project.live && (
                              <EnhancedButton
                                href={project.live}
                                target="_blank"
                                startIcon={<LaunchIcon />}
                                variant="outlined"
                                sx={{ 
                                  borderColor: 'rgba(255, 255, 255, 0.5)',
                                  color: 'white',
                                  '&:hover': { borderColor: 'white' }
                                }}
                              >
                                Live Demo
                              </EnhancedButton>
                            )}
                          </Box>
                        </Box>
                      </ProjectOverlay>
                    </Box>

                    {/* Enhanced Content Section */}
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      {/* Project Header */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
                          {project.title}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <StarIcon sx={{ color: '#ffd700', fontSize: 20 }} />
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {project.rating}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Difficulty Badge */}
                      <Box sx={{ mb: 2 }}>
                        <Chip
                          label={project.difficulty}
                          size="small"
                          sx={{
                            backgroundColor: project.difficulty === 'Advanced' ? '#f44336' :
                                           project.difficulty === 'Intermediate' ? '#ff9800' : '#4caf50',
                            color: 'white',
                            fontWeight: 600,
                            fontSize: '0.7rem',
                          }}
                        />
                      </Box>

                      {/* Description */}
                      <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 3, lineHeight: 1.7 }}>
                        {project.description}
                      </Typography>

                      {/* Technologies */}
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle2" color="primary" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                          Technologies Used:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {project.technologies.map((tech) => (
                            <StyledChip
                              key={tech}
                              label={tech}
                              size="small"
                            />
                          ))}
                        </Box>
                      </Box>

                      {/* Features */}
                      <Box>
                        <Typography variant="subtitle2" color="primary" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                          Key Features:
                        </Typography>
                        <Box component="ul" sx={{ 
                          paddingLeft: '20px', 
                          margin: '8px 0',
                          '& li': {
                            mb: 0.5,
                            '&::marker': {
                              color: theme.palette.primary.main,
                            }
                          }
                        }}>
                          {project.features.map((feature, idx) => (
                            <li key={idx}>
                              <Typography variant="body2" color="text.secondary">
                                {feature}
                              </Typography>
                            </li>
                          ))}
                        </Box>
                      </Box>
                    </CardContent>

                    {/* Enhanced Actions */}
                    <CardActions sx={{ p: 3, pt: 0, justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <EnhancedButton
                          variant="contained"
                          startIcon={<GitHubIcon />}
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="medium"
                        >
                          View Code
                        </EnhancedButton>
                        {project.live && (
                          <EnhancedButton
                            variant="outlined"
                            startIcon={<LaunchIcon />}
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="medium"
                          >
                            Live Demo
                          </EnhancedButton>
                        )}
                      </Box>
                    </CardActions>
                  </StyledCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Projects; 