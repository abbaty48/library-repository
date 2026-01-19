import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Chip,
  Box,
  Divider,
  IconButton,
} from '@mui/material';
import {
  Close,
  GetApp,
  BookmarkBorder,
  Share,
  Person,
  CalendarToday,
  Description,
  Category,
} from '@mui/icons-material';
import { Resource } from './ResourceCard';

interface ResourceDetailProps {
  resource: Resource | null;
  open: boolean;
  onClose: () => void;
}

export function ResourceDetail({ resource, open, onClose }: ResourceDetailProps) {
  if (!resource) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { 
          borderRadius: '28px',
        },
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 600, pr: 2 }}>
            {resource.title}
          </Typography>
          <IconButton onClick={onClose} size="small" sx={{ borderRadius: '12px' }}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Chip 
              label={resource.category} 
              color="primary" 
              sx={{ borderRadius: '8px', fontWeight: 500 }}
            />
            <Chip 
              label={resource.fileType} 
              variant="outlined" 
              sx={{ borderRadius: '8px', fontWeight: 500 }}
            />
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Person fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>Author:</strong> {resource.author}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <CalendarToday fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>Year:</strong> {resource.year}
            </Typography>
          </Box>

          {resource.publisher && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Category fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                <strong>Publisher:</strong> {resource.publisher}
              </Typography>
            </Box>
          )}

          {resource.pages && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Description fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                <strong>Pages:</strong> {resource.pages}
              </Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Description
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.6 }}>
            {resource.description}
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.6 }}>
            This resource has been downloaded {resource.downloads.toLocaleString()} times
            and is available in {resource.fileType} format. It is categorized under{' '}
            {resource.category}.
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Abstract
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1 }}>
        <Button startIcon={<BookmarkBorder />} variant="outlined" sx={{ borderRadius: '20px' }}>
          Save
        </Button>
        <Button startIcon={<Share />} variant="outlined" sx={{ borderRadius: '20px' }}>
          Share
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        <Button startIcon={<GetApp />} variant="contained" size="large" sx={{ borderRadius: '20px', px: 4 }}>
          Download {resource.fileType}
        </Button>
      </DialogActions>
    </Dialog>
  );
}