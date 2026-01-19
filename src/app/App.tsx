import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Box,
  Typography,
  CircularProgress,
} from '@mui/material';
import Masonry from 'react-responsive-masonry';
import { Header } from '@/app/components/Header';
import { Filters } from '@/app/components/FilterDropdown';
import { ResourceCard, Resource } from '@/app/components/ResourceCard';
import { ResourceDetail } from '@/app/components/ResourceDetail';
import { mockResources } from '@/app/components/mockData';

const ITEMS_PER_PAGE = 9;

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    category: 'All',
    year: [1950, 2026],
    fileType: 'All',
  });
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [displayedItems, setDisplayedItems] = useState(ITEMS_PER_PAGE);
  const [isLoading, setIsLoading] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: darkMode ? '#8AB4F8' : '#1A73E8',
            light: darkMode ? '#A8C7FA' : '#4285F4',
            dark: darkMode ? '#669DF6' : '#1557B0',
            contrastText: '#FFFFFF',
          },
          secondary: {
            main: darkMode ? '#F28B82' : '#E8453C',
            light: darkMode ? '#F6AEA9' : '#EA6C65',
            dark: darkMode ? '#EE675D' : '#C5221F',
            contrastText: '#FFFFFF',
          },
          background: {
            default: darkMode ? '#121212' : '#F8F9FA',
            paper: darkMode ? '#1E1E1E' : '#FFFFFF',
          },
          surface: {
            main: darkMode ? '#1E1E1E' : '#FFFFFF',
          },
          surfaceVariant: {
            main: darkMode ? '#2C2C2C' : '#E3E3E3',
          },
          text: {
            primary: darkMode ? '#E8EAED' : '#202124',
            secondary: darkMode ? '#9AA0A6' : '#5F6368',
          },
          success: {
            main: '#1E8E3E',
          },
          warning: {
            main: '#F9AB00',
          },
          error: {
            main: '#D93025',
          },
          info: {
            main: '#1A73E8',
          },
          divider: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
        },
        typography: {
          fontFamily: '"Inter", "Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          // Material Design 3 Typography Scale
          h1: {
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '57px',
            fontWeight: 400,
            lineHeight: 1.12,
            letterSpacing: '-0.25px',
          },
          h2: {
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '45px',
            fontWeight: 400,
            lineHeight: 1.16,
          },
          h3: {
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '36px',
            fontWeight: 400,
            lineHeight: 1.22,
          },
          h4: {
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '32px',
            fontWeight: 400,
            lineHeight: 1.25,
          },
          h5: {
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '28px',
            fontWeight: 400,
            lineHeight: 1.29,
          },
          h6: {
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '24px',
            fontWeight: 500,
            lineHeight: 1.33,
          },
          subtitle1: {
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: 1.5,
            letterSpacing: '0.15px',
          },
          subtitle2: {
            fontSize: '14px',
            fontWeight: 500,
            lineHeight: 1.43,
            letterSpacing: '0.1px',
          },
          body1: {
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '0.5px',
          },
          body2: {
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.43,
            letterSpacing: '0.25px',
          },
          caption: {
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: 1.33,
            letterSpacing: '0.4px',
          },
          button: {
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: 1.43,
            letterSpacing: '0.1px',
            textTransform: 'none',
          },
          overline: {
            fontSize: '11px',
            fontWeight: 500,
            lineHeight: 1.45,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          },
        },
        spacing: 4,
        shape: {
          borderRadius: 12,
        },
        shadows: [
          'none',
          darkMode
            ? '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)'
            : '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
          darkMode
            ? '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)'
            : '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
          darkMode
            ? '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)'
            : '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)',
          darkMode
            ? '0px 6px 10px 4px rgba(0, 0, 0, 0.15), 0px 2px 3px rgba(0, 0, 0, 0.3)'
            : '0px 6px 10px 4px rgba(0, 0, 0, 0.15), 0px 2px 3px rgba(0, 0, 0, 0.3)',
          darkMode
            ? '0px 8px 12px 6px rgba(0, 0, 0, 0.15), 0px 4px 4px rgba(0, 0, 0, 0.3)'
            : '0px 8px 12px 6px rgba(0, 0, 0, 0.15), 0px 4px 4px rgba(0, 0, 0, 0.3)',
          // Continue with existing shadow values for higher elevations
          'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none',
          'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none',
        ],
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: {
                boxShadow: 'none',
                borderBottom: `1px solid ${darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)'}`,
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: 16,
                border: `1px solid ${darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)'}`,
                boxShadow: 'none',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  boxShadow: darkMode
                    ? '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)'
                    : '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)',
                  transform: 'translateY(-2px)',
                },
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                borderRadius: 8,
                fontWeight: 500,
              },
              filled: {
                backgroundColor: darkMode ? '#2C2C2C' : '#E3E3E3',
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 20,
                textTransform: 'none',
                fontWeight: 500,
                padding: '10px 24px',
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
              },
              contained: {
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: darkMode
                    ? '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)'
                    : '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
                },
              },
              outlined: {
                borderWidth: '1px',
                '&:hover': {
                  borderWidth: '1px',
                },
              },
            },
          },
          MuiIconButton: {
            styleOverrides: {
              root: {
                borderRadius: 12,
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                '& .MuiOutlinedInput-root': {
                  borderRadius: 12,
                },
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                borderRadius: 16,
                backgroundImage: 'none',
              },
              elevation1: {
                boxShadow: darkMode
                  ? '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)'
                  : '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
              },
              elevation2: {
                boxShadow: darkMode
                  ? '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)'
                  : '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
              },
              elevation3: {
                boxShadow: darkMode
                  ? '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)'
                  : '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)',
              },
            },
          },
          MuiFab: {
            styleOverrides: {
              root: {
                borderRadius: 16,
                boxShadow: darkMode
                  ? '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)'
                  : '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)',
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: 28,
              },
            },
          },
        },
      }),
    [darkMode]
  );

  const filteredResources = useMemo(() => {
    return mockResources.filter((resource) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory =
        filters.category === 'All' || resource.category === filters.category;

      // Year filter
      const matchesYear =
        resource.year >= filters.year[0] && resource.year <= filters.year[1];

      // File type filter
      const matchesFileType =
        filters.fileType === 'All' || resource.fileType === filters.fileType;

      return matchesSearch && matchesCategory && matchesYear && matchesFileType;
    });
  }, [searchQuery, filters]);

  const visibleResources = useMemo(() => {
    return filteredResources.slice(0, displayedItems);
  }, [filteredResources, displayedItems]);

  const hasMore = displayedItems < filteredResources.length;

  // Reset displayed items when filters or search change
  useEffect(() => {
    setDisplayedItems(ITEMS_PER_PAGE);
  }, [searchQuery, filters]);

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setDisplayedItems((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredResources.length));
      setIsLoading(false);
    }, 500);
  }, [isLoading, hasMore, filteredResources.length]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [hasMore, isLoading, loadMore]);

  const handleViewDetails = (resource: Resource) => {
    setSelectedResource(resource);
    setDetailOpen(true);
  };

  const handleCloseDetails = () => {
    setDetailOpen(false);
    setSelectedResource(null);
  };

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          filters={filters}
          onFilterChange={setFilters}
        />

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            bgcolor: 'background.default',
            p: { xs: 2, md: 3 },
          }}
        >
          <Container maxWidth="xl">
            <Box sx={{ mb: 3 }}>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                Library Repository
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {filteredResources.length} resources found
                {searchQuery && ` for "${searchQuery}"`}
              </Typography>
            </Box>

            {visibleResources.length > 0 ? (
              <Masonry columnsCount={3} gutter="24px">
                {visibleResources.map((resource) => (
                  <Box key={resource.id}>
                    <ResourceCard
                      resource={resource}
                      onViewDetails={handleViewDetails}
                    />
                  </Box>
                ))}
              </Masonry>
            ) : (
              <Box
                sx={{
                  textAlign: 'center',
                  py: 8,
                }}
              >
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No resources found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Try adjusting your filters or search query
                </Typography>
              </Box>
            )}

            {/* Loader for infinite scroll */}
            {hasMore && (
              <Box
                ref={loaderRef}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  py: 4,
                }}
              >
                {isLoading && <CircularProgress />}
              </Box>
            )}

            {/* End of results message */}
            {!hasMore && filteredResources.length > 0 && (
              <Box
                sx={{
                  textAlign: 'center',
                  py: 4,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  You've reached the end of the results
                </Typography>
              </Box>
            )}
          </Container>
        </Box>

        {/* Resource Detail Dialog */}
        <ResourceDetail
          resource={selectedResource}
          open={detailOpen}
          onClose={handleCloseDetails}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;