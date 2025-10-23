import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { cartAPI, wishlistAPI } from '../../services/api';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  IconButton,
  Chip,
  Box,
  Snackbar,
  Alert,
  Modal,
  Backdrop,
  Fade,
  Grid,
  Divider,
} from '@mui/material';
import {
  ShoppingCart,
  FavoriteBorder,
  Visibility,
  LocalShipping,
  VerifiedUser,
} from '@mui/icons-material';

const ProductCard = ({ product, onUpdate }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [modalOpen, setModalOpen] = useState(false);

  const handleAddToCart = async (e) => {
    if (e) e.stopPropagation();
    if (!user) {
      setSnackbar({ open: true, message: 'Please login to add items to cart', severity: 'warning' });
      return;
    }

    setLoading(true);
    try {
      const existingCart = await cartAPI.getByUser(user.uid);
      const existingItem = existingCart.data.find((item) => item.productId === product.id);

      if (existingItem) {
        await cartAPI.update(existingItem.id, {
          quantity: existingItem.quantity + 1,
        });
      } else {
        await cartAPI.add({
          userId: user.uid,
          productId: product.id,
          quantity: 1,
        });
      }
      setSnackbar({ open: true, message: 'Added to cart successfully!', severity: 'success' });
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error adding to cart:', error);
      setSnackbar({ open: true, message: 'Failed to add to cart', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWishlist = async (e) => {
    if (e) e.stopPropagation(); // prevent modal open when clicking wishlist
    if (!user) {
      setSnackbar({ open: true, message: 'Please login to add items to wishlist', severity: 'warning' });
      return;
    }

    setLoading(true);
    try {
      const existingWishlist = await wishlistAPI.getByUser(user.uid);
      const alreadyInWishlist = existingWishlist.data.find((item) => item.productId === product.id);

      if (alreadyInWishlist) {
        setSnackbar({ open: true, message: 'Item already in wishlist', severity: 'info' });
      } else {
        await wishlistAPI.add({
          userId: user.uid,
          productId: product.id,
        });
        setSnackbar({ open: true, message: 'Added to wishlist!', severity: 'success' });
      }
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      setSnackbar({ open: true, message: 'Failed to add to wishlist', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const isOutOfStock = product.stock === 0;

  return (
    <>
      <Card
        sx={{
          height: '100%', // important: fill the grid cell
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 2,
        }}
        onClick={() => setModalOpen(true)}
      >
        {/* fixed aspect ratio image wrapper (4:3) */}
        <Box
          className="product-image-wrapper"
          sx={{ position: 'relative', width: '100%', pt: '75%' }}
        >
          <CardMedia
            component="img"
            image={product.image}
            alt={product.name}
            className="product-image"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              cursor: 'pointer',
            }}
            onClick={(e) => {
              e.stopPropagation();
              setModalOpen(true);
            }}
          />

          {isOutOfStock && (
            <Chip
              label="Out of Stock"
              color="error"
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                fontWeight: 600,
              }}
            />
          )}

          <IconButton
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': { backgroundColor: 'white' },
            }}
            onClick={(e) => {
              e.stopPropagation();
              setModalOpen(true);
            }}
          >
            <Visibility />
          </IconButton>
        </Box>

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 600, fontSize: '1.05rem' }} noWrap>
            {product.name}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              mb: 2,
            }}
          >
            {product.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
              ₹{product.price?.toLocaleString?.() ?? product.price}
            </Typography>
            <Chip
              label={`Stock: ${product.stock}`}
              size="small"
              color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
              sx={{ fontWeight: 600 }}
            />
          </Box>
        </CardContent>

        <CardActions sx={{ p: 2, pt: 0 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<ShoppingCart />}
            onClick={(e) => handleAddToCart(e)}
            disabled={isOutOfStock || loading}
            sx={{ mr: 1, flex: 1 }}
          >
            Add to Cart
          </Button>

          <IconButton
            color="error"
            onClick={(e) => handleAddToWishlist(e)}
            disabled={isOutOfStock || loading}
            sx={{
              border: '2px solid',
              borderColor: isOutOfStock ? 'grey.300' : 'error.main',
            }}
          >
            <FavoriteBorder />
          </IconButton>
        </CardActions>
      </Card>

      <Modal
  open={modalOpen}
  onClose={() => setModalOpen(false)}
  closeAfterTransition
  BackdropComponent={Backdrop}
  BackdropProps={{
    timeout: 500,
    style: { backgroundColor: 'rgba(0,0,0,0.6)' },
  }}
>
  <Fade in={modalOpen}>
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: { xs: '90%', md: 800 },
        bgcolor: 'background.paper',
        borderRadius: 3,
        boxShadow: 24,
        maxHeight: '90vh',
        overflowY: 'auto',
        p: 2,
      }}
    >
      {/* Close X Button */}
      <IconButton
        onClick={() => setModalOpen(false)}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          color: 'grey.600',
          backgroundColor: 'rgba(255,255,255,0.7)',
          '&:hover': { backgroundColor: 'rgba(255,255,255,1)' },
        }}
      >
        ✕
      </IconButton>

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 3,
        }}
      >
        {/* Left Side Image */}
        <Box
          sx={{
            flex: 1,
            minHeight: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
          />
        </Box>

        {/* Right Side Content */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
              {product.name}
            </Typography>
            <Typography variant="h5" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
              ₹{product.price.toLocaleString()}
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {product.description}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Chip
                label={`Stock: ${product.stock}`}
                color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
              />
              {product.stock > 0 && (
                <Chip label="Free Shipping" color="success" variant="outlined" />
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <VerifiedUser color="success" fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                Secure Payment & 7 Days Return
              </Typography>
            </Box>
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<ShoppingCart />}
              onClick={handleAddToCart}
              disabled={isOutOfStock || loading}
            >
              Add to Cart
            </Button>
            <IconButton
              color="error"
              size="large"
              onClick={handleAddToWishlist}
              disabled={isOutOfStock || loading}
              sx={{
                border: '2px solid',
                borderColor: 'error.main',
              }}
            >
              <FavoriteBorder />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  </Fade>
</Modal>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductCard;
