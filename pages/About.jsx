import React from "react";
import { Box, Typography, Container, Paper, Grid, Card, CardContent } from "@mui/material";

export default function About() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          About SalonCare ✨
        </Typography>
        <Typography variant="body1" paragraph align="center">
          We are a premium salon dedicated to providing exceptional beauty services with a focus on quality and customer satisfaction.
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Professional Team 👥
                </Typography>
                <Typography variant="body2">
                  Our experienced stylists and beauticians are trained in the latest techniques and trends.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Quality Products 💄
                </Typography>
                <Typography variant="body2">
                  We use only premium, professional-grade products for all our services.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Modern Facilities 🏪
                </Typography>
                <Typography variant="body2">
                  Our salon features state-of-the-art equipment and a relaxing atmosphere.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
