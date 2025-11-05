import React from "react";
import { Box, Typography, Container, Paper, Button } from "@mui/material";

export default function Booking() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Book Your Appointment 📅
        </Typography>
        <Typography variant="body1" paragraph>
          Schedule your next salon visit with our professional team. Choose from our wide range of services.
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Button variant="contained" color="primary" size="large">
            Book Now
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
