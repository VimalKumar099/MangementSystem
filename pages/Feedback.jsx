import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Autocomplete,
  RadioGroup,
  FormControlLabel,
  Radio,
  Rating,
  Slider,
  FormGroup,
  Checkbox,
  Button,
  Box,
  Grid,
  Alert,
  Snackbar,
  Divider,
} from "@mui/material";
import { School as SchoolIcon, Send as SendIcon } from "@mui/icons-material";

const courseOptions = ["DSA", "Operating Systems", "DBMS", "Networks"];
const instructorOptions = [
  "Dr. Sarah Johnson",
  "Prof. Michael Chen",
  "Dr. Emily Rodriguez",
  "Prof. David Kim",
  "Dr. Lisa Thompson",
  "Prof. James Wilson",
];
const workedWellOptions = ["Lectures", "Labs", "Assignments", "Projects", "Others"];

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    course: "",
    instructor: "",
    recommend: "",
    rating: 0,
    pace: 5,
    workedWell: [],
    comments: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Student Name validation
    if (!formData.studentName.trim()) {
      newErrors.studentName = "Student name is required";
    } else if (formData.studentName.trim().length < 2) {
      newErrors.studentName = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Course validation
    if (!formData.course) {
      newErrors.course = "Please select a course";
    }

    // Instructor validation
    if (!formData.instructor.trim()) {
      newErrors.instructor = "Instructor name is required";
    }

    // Recommendation validation
    if (!formData.recommend) {
      newErrors.recommend = "Please select an option";
    }

    // Rating validation
    if (formData.rating === 0) {
      newErrors.rating = "Please provide a rating";
    }

    // Pace validation (slider always has a value, but let's be explicit)
    if (formData.pace === null || formData.pace === undefined) {
      newErrors.pace = "Please set the pace";
    }

    // Comments validation
    if (!formData.comments.trim()) {
      newErrors.comments = "Comments are required";
    } else if (formData.comments.trim().length < 50) {
      newErrors.comments = `Comments must be at least 50 characters (${formData.comments.trim().length}/50)`;
    }

    // Consent validation
    if (!formData.consent) {
      newErrors.consent = "You must agree to share feedback";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Simulate form submission
      console.log("Form submitted:", formData);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        studentName: "",
        email: "",
        course: "",
        instructor: "",
        recommend: "",
        rating: 0,
        pace: 5,
        workedWell: [],
        comments: "",
        consent: false,
      });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={4} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <SchoolIcon sx={{ fontSize: 48, color: "primary.main", mb: 2 }} />
          <Typography variant="h4" component="h1" gutterBottom color="primary">
            Student Course Feedback Form
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Help us improve our courses by sharing your valuable feedback
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Student Name */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Student Name"
                value={formData.studentName}
                onChange={(e) => handleInputChange("studentName", e.target.value)}
                error={!!errors.studentName}
                helperText={errors.studentName}
                required
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                required
              />
            </Grid>

            {/* Course Selection */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth error={!!errors.course}>
                <InputLabel>Course *</InputLabel>
                <Select
                  value={formData.course}
                  onChange={(e) => handleInputChange("course", e.target.value)}
                  label="Course *"
                >
                  {courseOptions.map((course) => (
                    <MenuItem key={course} value={course}>
                      {course}
                    </MenuItem>
                  ))}
                </Select>
                {errors.course && (
                  <Typography variant="caption" color="error" sx={{ mt: 1, ml: 2 }}>
                    {errors.course}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            {/* Instructor */}
            <Grid item xs={12} md={6}>
              <Autocomplete
                freeSolo
                options={instructorOptions}
                value={formData.instructor}
                onChange={(event, newValue) => handleInputChange("instructor", newValue || "")}
                onInputChange={(event, newValue) => handleInputChange("instructor", newValue)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Instructor"
                    error={!!errors.instructor}
                    helperText={errors.instructor}
                    required
                  />
                )}
              />
            </Grid>

            {/* Recommendation */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Would you recommend this course? *
              </Typography>
              <FormControl error={!!errors.recommend}>
                <RadioGroup
                  row
                  value={formData.recommend}
                  onChange={(e) => handleInputChange("recommend", e.target.value)}
                >
                  <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                  <FormControlLabel value="no" control={<Radio />} label="No" />
                </RadioGroup>
                {errors.recommend && (
                  <Typography variant="caption" color="error">
                    {errors.recommend}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            {/* Overall Rating */}
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Overall Rating *
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Rating
                  value={formData.rating}
                  onChange={(event, newValue) => handleInputChange("rating", newValue)}
                  size="large"
                />
                <Typography variant="body2" color="text.secondary">
                  {formData.rating > 0 ? `${formData.rating}/5` : "Not rated"}
                </Typography>
              </Box>
              {errors.rating && (
                <Typography variant="caption" color="error">
                  {errors.rating}
                </Typography>
              )}
            </Grid>

            {/* Pace Slider */}
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Pace of the course: {formData.pace}/10
              </Typography>
              <Slider
                value={formData.pace}
                onChange={(event, newValue) => handleInputChange("pace", newValue)}
                min={0}
                max={10}
                step={1}
                marks
                valueLabelDisplay="auto"
                sx={{ mt: 2 }}
              />
            </Grid>

            {/* What worked well */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                What worked well? (Select all that apply)
              </Typography>
              <FormGroup row>
                {workedWellOptions.map((option) => (
                  <FormControlLabel
                    key={option}
                    control={
                      <Checkbox
                        checked={formData.workedWell.includes(option)}
                        onChange={(e) => {
                          const newWorkedWell = e.target.checked
                            ? [...formData.workedWell, option]
                            : formData.workedWell.filter(item => item !== option);
                          handleInputChange("workedWell", newWorkedWell);
                        }}
                      />
                    }
                    label={option}
                  />
                ))}
              </FormGroup>
            </Grid>

            {/* Comments */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Comments"
                placeholder="Please provide detailed feedback about your course experience..."
                value={formData.comments}
                onChange={(e) => handleInputChange("comments", e.target.value)}
                error={!!errors.comments}
                helperText={
                  errors.comments || 
                  `${formData.comments.length}/50 characters minimum`
                }
                required
              />
            </Grid>

            {/* Consent */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.consent}
                    onChange={(e) => handleInputChange("consent", e.target.checked)}
                    color="primary"
                  />
                }
                label="I agree to share this feedback with the instructor"
              />
              {errors.consent && (
                <Typography variant="caption" color="error" display="block">
                  {errors.consent}
                </Typography>
              )}
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12}>
              <Box sx={{ textAlign: "center", mt: 3 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<SendIcon />}
                  sx={{ px: 4, py: 1.5 }}
                >
                  Submit Feedback
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>

        {/* Success Snackbar */}
        <Snackbar
          open={showSuccess}
          autoHideDuration={6000}
          onClose={() => setShowSuccess(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert 
            onClose={() => setShowSuccess(false)} 
            severity="success" 
            sx={{ width: "100%" }}
          >
            Thank you for your feedback! Your response has been submitted successfully.
          </Alert>
        </Snackbar>
      </Paper>
    </Container>
  );
}
