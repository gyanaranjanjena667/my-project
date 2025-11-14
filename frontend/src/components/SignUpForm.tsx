/**
 * Optimized Sign Up Form Component
 * Attractive, modern design with animations
 */

'use client';

import React, { useEffect, useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Alert,
  Snackbar,
  CircularProgress,
  Fade,
  Grow,
} from '@mui/material';
import { PersonAdd, Refresh } from '@mui/icons-material';
import DynamicField from './DynamicField';
import formData from '../utils/form.json';
import { storage } from '../utils/storage';
import { FormValues } from '../types/form.types';

const SignUpForm: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    mode: 'onBlur',
  });

  const [snackbar, setSnackbar] = React.useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedData = storage.load();
    if (savedData) {
      reset(savedData);
    }
  }, [reset]);

  // Memoize form submission handler
  const onSubmit = useCallback(
    async (data: FormValues) => {
      const success = storage.save(data);

      setSnackbar({
        open: true,
        message: success
          ? 'Form submitted successfully! Data saved to localStorage.'
          : 'Error saving data. Please try again.',
        severity: success ? 'success' : 'error',
      });

      if (success) {
        console.log('Form Data:', data);
      }
    },
    []
  );

  // Memoize reset handler
  const handleReset = useCallback(() => {
    reset();
    storage.clear();
    setSnackbar({
      open: true,
      message: 'Form has been reset.',
      severity: 'success',
    });
  }, [reset]);

  // Memoize snackbar close handler
  const handleCloseSnackbar = useCallback(() => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  }, []);

  // Memoize sorted fields for consistent rendering
  const sortedFields = useMemo(
    () => [...formData.data].sort((a, b) => a.id - b.id),
    []
  );

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        position: 'relative',
        zIndex: 1,
      }}
    >
      <Container maxWidth="sm">
        <Fade in timeout={800}>
          <Paper
            elevation={24}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 4,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }}
          >
            {/* Header Section */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  mb: 2,
                  boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)',
                }}
              >
                <PersonAdd sx={{ fontSize: 32, color: 'white' }} />
              </Box>
              <Typography
                variant="h4"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 1,
                }}
              >
                Sign Up Form
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: '0.95rem' }}
              >
                Dynamic form built from JSON configuration
              </Typography>
            </Box>

            {/* Form Section */}
            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
              {sortedFields.map((field, index) => (
                <Grow in timeout={600 + index * 100} key={field.id}>
                  <Box>
                    <DynamicField field={field} control={control} />
                  </Box>
                </Grow>
              ))}

              {hasErrors && (
                <Fade in>
                  <Alert
                    severity="error"
                    sx={{
                      mt: 2,
                      mb: 2,
                      borderRadius: 2,
                      animation: 'shake 0.5s',
                    }}
                  >
                    Please fix the errors above before submitting.
                  </Alert>
                </Fade>
              )}

              {/* Action Buttons */}
              <Box
                sx={{
                  mt: 4,
                  display: 'flex',
                  gap: 2,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={isSubmitting}
                  startIcon={
                    isSubmitting ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <PersonAdd />
                    )
                  }
                  sx={{
                    minWidth: 140,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.4)',
                    '&:hover': {
                      boxShadow: '0 6px 20px 0 rgba(99, 102, 241, 0.5)',
                    },
                  }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  color="secondary"
                  size="large"
                  onClick={handleReset}
                  disabled={isSubmitting}
                  startIcon={<Refresh />}
                  sx={{
                    minWidth: 140,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    borderWidth: 2,
                    '&:hover': {
                      borderWidth: 2,
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(236, 72, 153, 0.3)',
                    },
                  }}
                >
                  Reset
                </Button>
              </Box>
            </Box>
          </Paper>
        </Fade>
      </Container>

      {/* Snackbar Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        TransitionComponent={Fade}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{
            width: '100%',
            borderRadius: 2,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
      `}</style>
    </Box>
  );
};

export default SignUpForm;
