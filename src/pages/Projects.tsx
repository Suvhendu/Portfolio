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
} from '@mui/material';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Project One',
      description: 'A full-stack web application built with React and Node.js',
      image: 'https://source.unsplash.com/random/800x600?tech',
      technologies: ['React', 'Node.js', 'MongoDB'],
      githubUrl: '#',
      liveUrl: '#',
    },
    {
      id: 2,
      title: 'Project Two',
      description: 'A responsive web application with modern UI/UX',
      image: 'https://source.unsplash.com/random/800x600?coding',
      technologies: ['React', 'TypeScript', 'Material-UI'],
      githubUrl: '#',
    },
  ];

  return (
    <Container>
      <Box sx={{ py: 8 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          My Projects
        </Typography>
        <Grid container spacing={4}>
          {projects.map((project) => (
            <Grid item key={project.id} xs={12} sm={6} md={4}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={project.image}
                    alt={project.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h5" component="h2">
                      {project.title}
                    </Typography>
                    <Typography>{project.description}</Typography>
                    <Box sx={{ mt: 2 }}>
                      {project.technologies.map((tech) => (
                        <Typography
                          key={tech}
                          variant="body2"
                          color="text.secondary"
                          component="span"
                          sx={{ mr: 1 }}
                        >
                          #{tech}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>
                  <CardActions>
                    {project.githubUrl && (
                      <Button size="small" href={project.githubUrl} target="_blank">
                        GitHub
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="small" href={project.liveUrl} target="_blank">
                        Live Demo
                      </Button>
                    )}
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default Projects; 