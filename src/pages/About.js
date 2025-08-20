import React from 'react';
import { Container, Typography, Box, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';

const About = () => {
  const skills = [
    'JavaScript',
    'Python',
    'React.js',
    'Node.js',
    'MongoDB',
    'Express.js',
    'HTML5',
    'CSS3',
    'Bootstrap',
    'RESTful APIs',
    'JWT',
    'Responsive Design'
  ];

  const education = [
    {
      degree: 'B.E. (CSE)',
      institution: 'Guru Nanak Institute of Engineering and Technology, Nagpur',
      year: '2020–2023',
      score: '60%'
    },
    {
      degree: 'Diploma',
      institution: 'G.H. Raisoni Polytechnic, Nagpur',
      year: '2015–2019',
      score: '72.25%'
    },
    {
      degree: 'SSC',
      institution: 'Kendriya Vidyalaya, Ordnance Factory Ambajhari, Nagpur',
      year: '2014–2015',
      score: '60%'
    }
  ];

  const experience = [
    {
      role: 'Process Associate',
      company: 'Dhandhania Infotech',
      duration: 'September 2023 – Present',
      description: 'Focused on data management and process improvements.'
    },
    {
      role: 'MERN Stack Intern',
      company: 'Internship',
      duration: 'October 2023 – March 2024',
      description: 'Developed full-stack web applications using MERN Stack. Gained practical experience in front-end and back-end integration.'
    }
  ];

  return (
    <Container>
      <Box sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography variant="h2" gutterBottom>
            About Me
          </Typography>
          <Typography variant="body1" paragraph>
            Enthusiastic and detail-oriented web developer with strong foundations in front-end and back-end technologies.
            Proficient in developing responsive websites and applications using modern web technologies.
            Strong communication, collaboration, and problem-solving abilities.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Typography variant="h4" gutterBottom sx={{ mt: 6, mb: 3 }}>
            Technical Skills
          </Typography>
          <Grid container spacing={2}>
            {skills.map((skill) => (
              <Grid item xs={6} sm={4} md={3} key={skill}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 2,
                    textAlign: 'center',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography>{skill}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Typography variant="h4" gutterBottom sx={{ mt: 6, mb: 3 }}>
            <SchoolIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Education
          </Typography>
          <Grid container spacing={3}>
            {education.map((edu) => (
              <Grid item xs={12} key={edu.degree}>
                <Paper elevation={3} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    {edu.degree}
                  </Typography>
                  <Typography variant="body1">{edu.institution}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {edu.year} | Score: {edu.score}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Typography variant="h4" gutterBottom sx={{ mt: 6, mb: 3 }}>
            <WorkIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Experience
          </Typography>
          <Grid container spacing={3}>
            {experience.map((exp) => (
              <Grid item xs={12} key={exp.role}>
                <Paper elevation={3} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    {exp.role}
                  </Typography>
                  <Typography variant="subtitle1" color="primary">
                    {exp.company}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    {exp.duration}
                  </Typography>
                  <Typography variant="body1">
                    {exp.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Box>
    </Container>
  );
};

export default About; 