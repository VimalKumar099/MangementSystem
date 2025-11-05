import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  AppBar,
  Toolbar,
  IconButton,
  Divider,
} from "@mui/material";
import {
  School as SchoolIcon,
  CheckCircle as CheckCircleIcon,
  ArrowBack as ArrowBackIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// Sample courses data - beginner friendly with simple structure
const availableCourses = [
  {
    id: 1,
    name: "Web Development Basics",
    description: "Learn HTML, CSS, and JavaScript fundamentals",
    duration: "8 weeks",
    difficulty: "Beginner",
    
  },
  {
    id: 2,
    name: "React.js Fundamentals",
    description: "Master React components, hooks, and state management",
    duration: "6 weeks",
    difficulty: "Intermediate",
    
  },
  {
    id: 3,
    name: "Node.js Backend Development",
    description: "Build server-side applications with Node.js and Express",
    duration: "10 weeks",
    difficulty: "Intermediate",
    
  },
  {
    id: 4,
    name: "Database Design & SQL",
    description: "Learn database concepts, SQL queries, and data modeling",
    duration: "7 weeks",
    difficulty: "Beginner",
    
  },
  {
    id: 5,
    name: "Full Stack Development",
    description: "Complete web application development from frontend to backend",
    duration: "12 weeks",
    difficulty: "Advanced",
    
  },
  {
    id: 6,
    name: "Mobile App Development",
    description: "Build mobile apps using React Native",
    duration: "9 weeks",
    difficulty: "Intermediate",
    
  },
];

export default function ViewCourse() {
  // State to track selected courses
  const [selectedCourses, setSelectedCourses] = useState([]);
  // State to track if courses have been submitted
  const [submitted, setSubmitted] = useState(false);
  // State to store submitted courses for display in table
  const [submittedCourses, setSubmittedCourses] = useState([]);
  
  const navigate = useNavigate();

  // Function to handle course selection/deselection
  const handleCourseSelection = (courseId) => {
    setSelectedCourses(prev => {
      if (prev.includes(courseId)) {
        // Remove course if already selected
        return prev.filter(id => id !== courseId);
      } else {
        // Add course if not selected
        return [...prev, courseId];
      }
    });
  };

  // Function to submit selected courses
  const handleSubmit = () => {
    if (selectedCourses.length === 0) {
      alert("Please select at least one course!");
      return;
    }
    
    // Get course details for selected courses
    const coursesToSubmit = availableCourses.filter(course => 
      selectedCourses.includes(course.id)
    );
    
    // Store submitted courses and mark as submitted
    setSubmittedCourses(coursesToSubmit);
    setSubmitted(true);
  };

  // Function to reset selections
  const handleReset = () => {
    setSelectedCourses([]);
    setSubmitted(false);
    setSubmittedCourses([]);
  };

  // Function to go back to previous page
  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <Box>
      {/* Custom App Bar for this page */}
      <AppBar position="static" color="primary">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleGoBack}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <SchoolIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            View & Select Courses
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Header Section */}
        <Paper elevation={3} sx={{ p: 4, mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h1" gutterBottom color="primary">
            🎓 Available Courses
          </Typography>
          <Typography variant="body1" paragraph>
            Select the courses you want to enroll in. You can choose multiple courses and view them in a table after submission.
          </Typography>
          
          {/* Selection Summary */}
          <Alert severity="info" sx={{ mt: 2 }}>
            {selectedCourses.length === 0 
              ? "No courses selected yet" 
              : `${selectedCourses.length} course(s) selected`
            }
          </Alert>
        </Paper>

        {!submitted ? (
          <>
            {/* Course Selection Grid */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {availableCourses.map((course) => (
                <Grid item xs={12} md={6} lg={4} key={course.id}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      border: selectedCourses.includes(course.id) ? '2px solid #1976d2' : '1px solid #e0e0e0',
                      '&:hover': {
                        boxShadow: 3,
                      }
                    }}
                  >
                    <CardContent>
                      <Typography variant="h6" component="h2" gutterBottom>
                        {course.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {course.description}
                      </Typography>
                      
                      {/* Course Details */}
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>Duration:</strong> {course.duration}
                        </Typography>
                         <Typography variant="body2" sx={{ mb: 1 }}>
                           <strong>Difficulty:</strong> {course.difficulty}
                         </Typography>
                      </Box>
                    </CardContent>
                    
                    <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={selectedCourses.includes(course.id)}
                            onChange={() => handleCourseSelection(course.id)}
                            color="primary"
                          />
                        }
                        label={
                          selectedCourses.includes(course.id) ? "Selected" : "Select Course"
                        }
                      />
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Submit Button */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                disabled={selectedCourses.length === 0}
                startIcon={<CheckCircleIcon />}
                sx={{ mr: 2 }}
              >
                Submit Selected Courses
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={handleReset}
                sx={{ ml: 2 }}
              >
                Reset Selection
              </Button>
            </Box>
          </>
        ) : (
          <>
            {/* Success Message and Table */}
            <Alert severity="success" sx={{ mb: 4 }}>
              ✅ Successfully submitted {submittedCourses.length} course(s)!
            </Alert>

            {/* Courses Table */}
            <Paper elevation={3} sx={{ mb: 4 }}>
              <Typography variant="h5" component="h2" sx={{ p: 3, pb: 0 }}>
                📋 Selected Courses Table
              </Typography>
              <Divider sx={{ mx: 3, mt: 2 }} />
              
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.100' }}>
                       <TableCell><strong>Course Name</strong></TableCell>
                       <TableCell><strong>Description</strong></TableCell>
                       <TableCell><strong>Duration</strong></TableCell>
                       <TableCell><strong>Difficulty</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {submittedCourses.map((course) => (
                      <TableRow key={course.id} hover>
                         <TableCell>{course.name}</TableCell>
                         <TableCell>{course.description}</TableCell>
                         <TableCell>{course.duration}</TableCell>
                         <TableCell>{course.difficulty}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>

            {/* Action Buttons */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleReset}
                sx={{ mr: 2 }}
              >
                Select Different Courses
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={handleGoBack}
                sx={{ ml: 2 }}
              >
                Go Back
              </Button>
            </Box>
          </>
        )}
      </Container>
    </Box>
  );
}
