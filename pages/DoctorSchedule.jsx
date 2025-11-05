import React from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton
} from '@mui/material';
import { Add, Edit, Delete, CalendarToday } from '@mui/icons-material';

const DoctorSchedule = () => {
  // Sample schedule data
  const schedules = [
    {
      id: 1,
      doctorName: 'Dr. Smith',
      department: 'Cardiology',
      date: '2024-01-15',
      startTime: '09:00 AM',
      endTime: '05:00 PM',
      maxPatients: 20,
      currentPatients: 15,
      status: 'Active'
    },
    {
      id: 2,
      doctorName: 'Dr. Johnson',
      department: 'Pediatrics',
      date: '2024-01-15',
      startTime: '08:00 AM',
      endTime: '04:00 PM',
      maxPatients: 25,
      currentPatients: 18,
      status: 'Active'
    },
    {
      id: 3,
      doctorName: 'Dr. Brown',
      department: 'Neurology',
      date: '2024-01-16',
      startTime: '10:00 AM',
      endTime: '06:00 PM',
      maxPatients: 15,
      currentPatients: 0,
      status: 'Scheduled'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Scheduled':
        return 'info';
      case 'Completed':
        return 'default';
      case 'Cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Doctor Schedule
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage doctor schedules and availability
        </Typography>
      </Box>

      {/* Action Bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Select Date"
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: <CalendarToday sx={{ mr: 1, color: 'text.secondary' }} />
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: 'right' }}>
              <Button
                variant="contained"
                startIcon={<Add />}
                sx={{ mr: 1 }}
              >
                New Schedule
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Schedule Table */}
      <Card>
        <CardContent>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Doctor Name</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Start Time</TableCell>
                  <TableCell>End Time</TableCell>
                  <TableCell>Patients</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {schedules.map((schedule) => (
                  <TableRow key={schedule.id}>
                    <TableCell>{schedule.doctorName}</TableCell>
                    <TableCell>{schedule.department}</TableCell>
                    <TableCell>{schedule.date}</TableCell>
                    <TableCell>{schedule.startTime}</TableCell>
                    <TableCell>{schedule.endTime}</TableCell>
                    <TableCell>
                      {schedule.currentPatients}/{schedule.maxPatients}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={schedule.status}
                        color={getStatusColor(schedule.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary">
                        <Edit />
                      </IconButton>
                      <IconButton size="small" color="error">
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Container>
  );
};

export default DoctorSchedule;
