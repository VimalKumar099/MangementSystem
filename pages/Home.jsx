import React from "react";
import { Box, Typography, Container, Paper, Button, Grid, Card, CardContent } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom color="primary">
          Welcome to SalonCare 💇‍♀️
        </Typography>
        <Typography variant="h6" paragraph>
          Your premier destination for beauty and wellness services
        </Typography>
        <Typography variant="body1" paragraph sx={{ mb: 4 }}>
          Experience luxury and professionalism at its finest. Our expert team is dedicated to making you look and feel your absolute best.
        </Typography>
        
        <Box sx={{ mb: 4 }}>
          <Button 
            variant="contained" 
            size="large" 
            component={Link} 
            to="/booking"
            sx={{ mr: 2, mb: 1 }}
          >
            Book Appointment
          </Button>
          <Button 
            variant="contained" 
            size="large" 
            component={Link} 
            to="/view-course"
            sx={{ mr: 2, mb: 1 }}
          >
            View Courses
          </Button>
          <Button 
            variant="outlined" 
            size="large" 
            component={Link} 
            to="/about"
            sx={{ mb: 1 }}
          >
            Learn More
          </Button>
        </Box>

        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Hair Services 💇‍♀️
                </Typography>
                <Typography variant="body2">
                  Professional haircuts, coloring, styling, and treatments tailored to your unique style.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Beauty Treatments 💄
                </Typography>
                <Typography variant="body2">
                  Facials, makeup, manicures, pedicures, and other premium beauty services.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Spa Services 🧖‍♀️
                </Typography>
                <Typography variant="body2">
                  Relaxing massage, wellness treatments, and rejuvenating spa experiences.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
