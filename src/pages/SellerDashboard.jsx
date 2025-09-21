import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { CloudUpload, Email, Phone, LocationOn } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const initialPet = {
  name: '',
  species: '',
  breed: '',
  age: '',
  gender: '',
  description: '',
  image: '',
  size: '',
  healthStatus: '',
  temperament: '',
  specialNeeds: '',
  adoptionFee: '',
};

const speciesOptions = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Hamster', 'Fish', 'Other'];
const genderOptions = ['Male', 'Female'];
const sizeOptions = ['Small', 'Medium', 'Large'];

function SellerDashboard() {
  const { token, user } = useAuth();
  const [pets, setPets] = useState([]);
  const [petForm, setPetForm] = useState(initialPet);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [sellerInfo, setSellerInfo] = useState({
    phoneNumber: '',
    address: ''
  });

  useEffect(() => {
    fetchMyPets();
    fetchSellerInfo();
  }, []);

  const fetchSellerInfo = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const userData = await res.json();
        setSellerInfo({
          phoneNumber: userData.phoneNumber || '',
          address: userData.address || ''
        });
      }
    } catch (err) {
      console.error('Failed to fetch seller info:', err);
    }
  };

  const fetchMyPets = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:8080/api/pets/mine', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setPets(data);
    } catch (err) {
      setError('Failed to fetch pets');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPetForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSellerInfoChange = (e) => {
    const { name, value } = e.target;
    setSellerInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateSellerInfo = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:8080/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(sellerInfo)
      });
      if (!res.ok) throw new Error('Failed to update contact information');
      setSuccess('Contact information updated successfully!');
    } catch (err) {
      setError('Failed to update contact information');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target.result);
      setPetForm(prev => ({
        ...prev,
        image: event.target.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddPet = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:8080/api/pets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...petForm, age: Number(petForm.age), adoptionFee: Number(petForm.adoptionFee) })
      });
      if (!res.ok) throw new Error('Failed to add pet');
      setSuccess('Pet added successfully!');
      setPetForm(initialPet);
      fetchMyPets();
    } catch (err) {
      setError('Failed to add pet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>Seller Dashboard</Typography>
      
      {/* Contact Information Section */}
      <Box component="form" onSubmit={handleUpdateSellerInfo} sx={{ mb: 4, p: 3, background: '#f8f9fa', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Email color="primary" />
          Contact Information
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField 
              label="Email" 
              value={user?.email || ''} 
              fullWidth 
              disabled 
              helperText="Email cannot be changed"
              InputProps={{
                startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField 
              label="Mobile Number" 
              name="phoneNumber" 
              value={sellerInfo.phoneNumber} 
              onChange={handleSellerInfoChange} 
              fullWidth 
              placeholder="Enter your mobile number"
              InputProps={{
                startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField 
              label="Address" 
              name="address" 
              value={sellerInfo.address} 
              onChange={handleSellerInfoChange} 
              fullWidth 
              multiline 
              rows={2}
              placeholder="Enter your address"
              InputProps={{
                startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary', alignSelf: 'flex-start', mt: 1 }} />
              }}
            />
          </Grid>
        </Grid>
        <Button type="submit" variant="outlined" sx={{ mt: 2 }} disabled={loading}>
          {loading ? 'Updating...' : 'Update Contact Info'}
        </Button>
      </Box>

      {/* Add Pet Section */}
      <Box component="form" onSubmit={handleAddPet} sx={{ mb: 4, p: 3, background: '#fff', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>Add a New Pet</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField label="Name *" name="name" value={petForm.name} onChange={handleChange} fullWidth required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel>Species *</InputLabel>
              <Select name="species" value={petForm.species} onChange={handleChange} label="Species *">
                {speciesOptions.map((option) => (
                  <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Breed *" name="breed" value={petForm.breed} onChange={handleChange} fullWidth required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Age *" name="age" value={petForm.age} onChange={handleChange} fullWidth required type="number" />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel>Gender *</InputLabel>
              <Select name="gender" value={petForm.gender} onChange={handleChange} label="Gender *">
                {genderOptions.map((option) => (
                  <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Size</InputLabel>
              <Select name="size" value={petForm.size} onChange={handleChange} label="Size">
                {sizeOptions.map((option) => (
                  <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField label="Description" name="description" value={petForm.description} onChange={handleChange} fullWidth multiline rows={3} />
          </Grid>
          <Grid item xs={12}>
            <Button
              component="label"
              variant="outlined"
              startIcon={<CloudUpload />}
              fullWidth
              sx={{ mb: 2 }}
            >
              Upload Pet Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </Button>
            {imagePreview && (
              <Box
                component="img"
                src={imagePreview}
                alt="Pet preview"
                sx={{
                  width: '100%',
                  maxHeight: 300,
                  objectFit: 'cover',
                  borderRadius: 1,
                  mb: 2
                }}
              />
            )}
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Health Status" name="healthStatus" value={petForm.healthStatus} onChange={handleChange} fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Temperament" name="temperament" value={petForm.temperament} onChange={handleChange} fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Special Needs" name="specialNeeds" value={petForm.specialNeeds} onChange={handleChange} fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Adoption Fee" name="adoptionFee" value={petForm.adoptionFee} onChange={handleChange} fullWidth type="number" />
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" sx={{ mt: 3 }} disabled={loading}>
          {loading ? 'Adding...' : 'Add Pet'}
        </Button>
        {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
        {success && <Typography color="primary" sx={{ mt: 2 }}>{success}</Typography>}
      </Box>
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>My Pets</Typography>
        <List>
          {pets.map((pet) => (
            <React.Fragment key={pet.id}>
              <ListItem>
                <ListItemText
                  primary={`${pet.name} (${pet.species}, ${pet.breed})`}
                  secondary={`Age: ${pet.age}, Gender: ${pet.gender}, Adoption Fee: ${pet.adoptionFee}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
          {pets.length === 0 && <Typography>No pets added yet.</Typography>}
        </List>
      </Paper>
    </Container>
  );
}

export default SellerDashboard; 