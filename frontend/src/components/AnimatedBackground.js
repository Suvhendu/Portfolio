import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: -1,
        opacity: 0.1,
      }}
    >
      {[...Array(50)].map((_, index) => (
        <motion.div
          key={index}
          style={{
            position: 'absolute',
            width: Math.random() * 20 + 10,
            height: Math.random() * 20 + 10,
            borderRadius: '50%',
            background: `rgba(144, 202, 249, ${Math.random() * 0.5 + 0.5})`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 400 - 200],
            x: [0, Math.random() * 400 - 200],
            scale: [1, Math.random() + 0.5],
            opacity: [0.7, 0.1],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      ))}
    </Box>
  );
};

export default AnimatedBackground; 