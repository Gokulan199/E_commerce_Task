import { useState, useEffect } from 'react';
import { productAPI, categoryAPI } from '../../services/api';
import ProductCard from './ProductCard';
import {
  Container,
  Box,
  TextField,
  MenuItem,
  Typography,
  Paper,
  InputAdornment,
  Chip,
  CircularProgress,
  Fade,
  Stack,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, searchTerm, selectedCategory, sortBy]);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        productAPI.getAll(),
        categoryAPI.getAll(),
      ]);
      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.categoryId === parseInt(selectedCategory)
      );
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-az':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'stock':
        filtered.sort((a, b) => b.stock - a.stock);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        <Fade in timeout={800}>
          <Box>
            {/* Title Section */}
            <Box sx={{ mb: 6, textAlign: 'center' }}>
              <Typography
                variant="h2"
                gutterBottom
                sx={{
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Discover Amazing Products
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                Shop the latest collection of premium products at unbeatable prices
              </Typography>
            </Box>

            {/* Filters Section */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mb: 4,
                borderRadius: 3,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
              }}
            >
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
                <TextField
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ minWidth: 240 }}
                />
                <TextField
                  select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  label="Category"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FilterList />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ minWidth: 180 }}
                >
                  <MenuItem value="">All Categories</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  label="Sort By"
                  sx={{ minWidth: 180 }}
                >
                  <MenuItem value="">Default</MenuItem>
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                  <MenuItem value="name-az">Name: A-Z</MenuItem>
                  <MenuItem value="stock">Stock Availability</MenuItem>
                </TextField>
              </Box>

              {(searchTerm || selectedCategory) && (
                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                  {searchTerm && (
                    <Chip
                      label={`Search: "${searchTerm}"`}
                      onDelete={() => setSearchTerm('')}
                      color="primary"
                      variant="outlined"
                    />
                  )}
                  {selectedCategory && (
                    <Chip
                      label={`Category: ${categories.find(c => c.id === parseInt(selectedCategory))?.name}`}
                      onDelete={() => setSelectedCategory('')}
                      color="secondary"
                      variant="outlined"
                    />
                  )}
                </Stack>
              )}
            </Paper>

            {/* No products */}
            {filteredProducts.length === 0 ? (
              <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 3 }}>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                  No products found
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Try adjusting your search or filters
                </Typography>
              </Paper>
            ) : (
              <>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                </Typography>

                {/* CSS Grid wrapper for equal card sizes */}
                <Box className="product-grid">
                  {filteredProducts.map((product) => (
                    <Box key={product.id} className="product-grid-item">
                      <Box className="product-card-wrapper">
                        {/* Wrap ProductCard in a div to prevent MUI Fade error */}
                        <Fade in timeout={600}>
                          <div style={{ height: '100%' }}>
                            <ProductCard product={product} onUpdate={fetchData} />
                          </div>
                        </Fade>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default ProductList;
