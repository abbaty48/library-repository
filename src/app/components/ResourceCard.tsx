import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  Box,
  IconButton,
} from '@mui/material';
import {
  GetApp,
  Visibility,
  BookmarkBorder,
  Share,
} from '@mui/icons-material';

export interface Resource {
  id: string;
  title: string;
  author: string;
  year: number;
  category: string;
  fileType: string;
  description: string;
  downloads: number;
  pages?: number;
  publisher?: string;
  thumbnail?: string;
  hasVideo?: boolean;
}

interface ResourceCardProps {
  resource: Resource;
  onViewDetails: (resource: Resource) => void;
}

export function ResourceCard({ resource, onViewDetails }: ResourceCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease-in-out',
      }}
    >
      {resource.thumbnail && (
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            paddingTop: '56.25%', // 16:9 aspect ratio
            overflow: 'hidden',
            bgcolor: 'action.hover',
          }}
        >
          <img
            src={resource.thumbnail}
            alt={resource.title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {resource.hasVideo && (
            <Chip
              label="Video"
              size="small"
              color="error"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                fontWeight: 600,
              }}
            />
          )}
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
          <Chip
            label={resource.category}
            size="small"
            color="primary"
            sx={{ 
              borderRadius: '8px',
              fontWeight: 500,
            }}
          />
          <Chip
            label={resource.fileType}
            size="small"
            variant="outlined"
            sx={{ 
              borderRadius: '8px',
              fontWeight: 500,
            }}
          />
        </Box>

        <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
          {resource.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
          {resource.author}
        </Typography>

        <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
          {resource.year} • {resource.downloads.toLocaleString()} downloads
          {resource.pages && ` • ${resource.pages} pages`}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, lineHeight: 1.6 }}>
          {resource.description}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <IconButton size="small" color="primary" sx={{ borderRadius: '12px' }}>
            <BookmarkBorder fontSize="small" />
          </IconButton>
          <IconButton size="small" color="primary" sx={{ borderRadius: '12px' }}>
            <Share fontSize="small" />
          </IconButton>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<Visibility />}
            onClick={() => onViewDetails(resource)}
            sx={{ borderRadius: '20px' }}
          >
            View
          </Button>
          <Button 
            size="small" 
            variant="contained" 
            startIcon={<GetApp />}
            sx={{ borderRadius: '20px' }}
          >
            Download
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}