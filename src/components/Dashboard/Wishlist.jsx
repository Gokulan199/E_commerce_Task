import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { wishlistAPI, productAPI, cartAPI } from "../../services/api";
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  IconButton,
  Chip,
  CircularProgress,
  Snackbar,
  Alert,
  Paper,
} from "@mui/material";
import { FavoriteBorder, ShoppingCart, Delete } from "@mui/icons-material";

const Wishlist = () => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistAPI.getByUser(user.uid);
      const items = await Promise.all(
        response.data.map(async (item) => {
          const productRes = await productAPI.getById(item.productId);
          return {
            ...item,
            product: productRes.data,
          };
        })
      );
      setWishlistItems(items);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
      setLoading(false);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await wishlistAPI.delete(itemId);
      fetchWishlist();
      setSnackbar({
        open: true,
        message: "Removed from wishlist",
        severity: "success",
      });
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      setSnackbar({
        open: true,
        message: "Failed to remove item",
        severity: "error",
      });
    }
  };

  const handleMoveToCart = async (item) => {
    try {
      const existingCart = await cartAPI.getByUser(user.uid);
      const existingItem = existingCart.data.find(
        (cartItem) => cartItem.productId === item.productId
      );

      if (existingItem) {
        await cartAPI.update(existingItem.id, {
          quantity: existingItem.quantity + 1,
        });
      } else {
        await cartAPI.add({
          userId: user.uid,
          productId: item.productId,
          quantity: 1,
        });
      }

      await wishlistAPI.delete(item.id);
      fetchWishlist();
      setSnackbar({
        open: true,
        message: "Item moved to cart!",
        severity: "success",
      });
    } catch (error) {
      console.error("Error moving to cart:", error);
      setSnackbar({
        open: true,
        message: "Failed to move item to cart",
        severity: "error",
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 8 }}>
        <Paper
          sx={{
            p: 8,
            borderRadius: 3,
          }}
        >
          <FavoriteBorder
            sx={{ fontSize: 80, color: "text.secondary", mb: 2 }}
          />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
            Your wishlist is empty
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Save your favorite items here!
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <>
      <Grid container spacing={3}>
        {wishlistItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={item.product.image}
                alt={item.product.name}
                sx={{ objectFit: "cover" }}
              />
              <CardContent
                sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
              >
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {item.product.name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 2,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {item.product.description}
                </Typography>
                <Typography
                  variant="h6"
                  color="primary"
                  sx={{ fontWeight: 700, mb: 1 }}
                >
                  ₹{item.product.price.toLocaleString()}
                </Typography>
                <Chip
                  label={
                    item.product.stock > 0
                      ? `Stock: ${item.product.stock}`
                      : "Out of Stock"
                  }
                  color={item.product.stock > 0 ? "success" : "error"}
                  size="small"
                  sx={{ mb: 2, width: "fit-content" }}
                />
                <Box
                  sx={{
                    mt: "auto",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                  }}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<ShoppingCart />}
                    onClick={() => handleMoveToCart(item)}
                    disabled={item.product.stock === 0}
                    sx={{ borderRadius: 2 }}
                  >
                    Move to Cart
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    startIcon={<Delete />}
                    onClick={() => handleRemove(item.id)}
                    sx={{ borderRadius: 2 }}
                  >
                    Remove
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Wishlist;
