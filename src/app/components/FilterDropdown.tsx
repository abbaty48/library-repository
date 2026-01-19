import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Chip,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Slider,
  Divider,
  Button,
  Popover,
  IconButton,
} from '@mui/material';
import { FilterList, Close } from '@mui/icons-material';

export interface Filters {
  category: string;
  year: number[];
  fileType: string;
}

interface FilterDropdownProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

const categories = [
  'All',
  'Research Papers',
  'Textbooks',
  'Theses',
  'Journals',
  'Conference Proceedings',
  'Case Studies',
];

const fileTypes = ['All', 'PDF', 'EPUB', 'DOC', 'Video'];

export function FilterDropdown({ filters, onFilterChange }: FilterDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filters, category });
  };

  const handleYearChange = (_event: Event, newValue: number | number[]) => {
    onFilterChange({ ...filters, year: newValue as number[] });
  };

  const handleFileTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, fileType: event.target.value });
  };

  const activeFiltersCount = 
    (filters.category !== 'All' ? 1 : 0) +
    (filters.fileType !== 'All' ? 1 : 0) +
    (filters.year[0] !== 1950 || filters.year[1] !== 2026 ? 1 : 0);

  return (
    <>
      <Button
        ref={buttonRef}
        variant="outlined"
        startIcon={<FilterList />}
        onClick={handleClick}
        sx={{
          borderRadius: '20px',
          borderColor: 'divider',
          color: 'text.primary',
          px: 3,
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'action.hover',
          },
        }}
      >
        Filters
        {activeFiltersCount > 0 && (
          <Chip
            label={activeFiltersCount}
            size="small"
            color="primary"
            sx={{ ml: 1, height: 20, minWidth: 20 }}
          />
        )}
      </Button>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        slotProps={{
          paper: {
            elevation: 3,
            sx: {
              mt: 1,
              width: 360,
              maxHeight: 600,
              overflow: 'auto',
              borderRadius: '16px',
            },
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Filters
            </Typography>
            <IconButton size="small" onClick={handleClose}>
              <Close fontSize="small" />
            </IconButton>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, mb: 1.5 }}>
              Category
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => handleCategoryChange(category)}
                  color={filters.category === category ? 'primary' : 'default'}
                  variant={filters.category === category ? 'filled' : 'outlined'}
                  size="small"
                />
              ))}
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, mb: 1.5 }}>
              Publication Year
            </Typography>
            <Slider
              value={filters.year}
              onChange={handleYearChange}
              valueLabelDisplay="auto"
              min={1950}
              max={2026}
              marks={[
                { value: 1950, label: '1950' },
                { value: 2026, label: '2026' },
              ]}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box>
            <FormControl component="fieldset">
              <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1 }}>
                File Type
              </FormLabel>
              <RadioGroup value={filters.fileType} onChange={handleFileTypeChange}>
                {fileTypes.map((type) => (
                  <FormControlLabel
                    key={type}
                    value={type}
                    control={<Radio size="small" />}
                    label={type}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                onFilterChange({
                  category: 'All',
                  year: [1950, 2026],
                  fileType: 'All',
                });
              }}
            >
              Clear All
            </Button>
            <Button
              fullWidth
              variant="contained"
              onClick={handleClose}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
}