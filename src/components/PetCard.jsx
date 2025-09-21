import React, { useRef } from 'react';
import { Card, CardMedia, CardContent, Typography, Button, Box, Chip, Divider } from '@mui/material';
import { Email, Phone, LocationOn } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { petCardHover, petCardHoverOut, buttonClick, petImageHover } from '../utils/animations';

const PetCard = ({ pet }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const imageRef = useRef(null);

  const handleMouseEnter = () => {
    petCardHover(cardRef.current);
    petImageHover(imageRef.current);
  };

  const handleMouseLeave = () => {
    petCardHoverOut(cardRef.current);
  };

  const handleAdoptClick = (e) => {
    buttonClick(e.currentTarget);
    navigate(`/adopt/${pet.id}`);
  };

  return (
    <Card
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        maxWidth: 345,
        height: 'auto',
        minHeight: 450,
        m: 2,
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
      }}
    >
      <CardMedia
        ref={imageRef}
        component="img"
        height="200"
        image={pet.image}
        alt={pet.name}
        sx={{
          objectFit: 'cover',
          transition: 'transform 0.3s ease-in-out',
        }}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {pet.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {pet.breed} • {pet.age} years old
        </Typography>
        
        {/* Seller Contact Information */}
        {pet.addedBy && (
          <>
            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle2" color="primary" sx={{ mb: 1, fontWeight: 600 }}>
              Contact Seller
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {pet.addedBy.email && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Email sx={{ fontSize: 14, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    {pet.addedBy.email}
                  </Typography>
                </Box>
              )}
              {pet.addedBy.phoneNumber && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Phone sx={{ fontSize: 14, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    {pet.addedBy.phoneNumber}
                  </Typography>
                </Box>
              )}
              {pet.addedBy.address && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocationOn sx={{ fontSize: 14, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '200px'
                  }}>
                    {pet.addedBy.address}
                  </Typography>
                </Box>
              )}
            </Box>
            <Divider sx={{ my: 1 }} />
          </>
        )}
        
        <Box sx={{ mt: 2 }}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleAdoptClick}
            sx={{
              borderRadius: '20px',
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Adopt Me
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PetCard; 