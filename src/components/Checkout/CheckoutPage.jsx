import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { cartAPI, productAPI, userAPI, orderAPI } from '../../services/api';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Divider,
  Card,
  CardContent,
  RadioGroup,
  FormControlLabel,
  Radio,
  Chip,
  CircularProgress,
  Alert,
  Stack,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  ShoppingBag,
  LocationOn,
  Payment,
  CheckCircle,
  LocalShipping,
} from '@mui/icons-material';

const CheckoutPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const [cartRes, userRes] = await Promise.all([
        cartAPI.getByUser(user.uid),
        userAPI.get(user.uid),
      ]);

      const items = await Promise.all(
        cartRes.data.map(async (item) => {
          const productRes = await productAPI.getById(item.productId);
          return {
            ...item,
            product: productRes.data,
          };
        })
      );

      setCartItems(items);
      setAddresses(userRes.data[0]?.addresses || []);

      const defaultAddress = userRes.data[0]?.addresses.find((addr) => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  const handleConfirmOrder = async () => {
    if (!selectedAddressId) {
      alert('Please select a delivery address');
      return;
    }

    for (const item of cartItems) {
      if (item.quantity > item.product.stock) {
        alert(`Insufficient stock for ${item.product.name}`);
        return;
      }
    }

    try {
      const orderData = {
        userId: user.uid,
        items: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
        })),
        addressId: selectedAddressId,
        status: 'On Process',
        total: calculateTotal(),
        createdAt: new Date().toISOString(),
      };

      await orderAPI.create(orderData);

      for (const item of cartItems) {
        await productAPI.update(item.productId, {
          stock: item.product.stock - item.quantity,
        });
        await cartAPI.delete(item.id);
      }

      alert('Order placed successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '80vh',
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Paper
          sx={{
            p: 8,
            textAlign: 'center',
            borderRadius: 3,
          }}
        >
          <ShoppingBag sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Add some products to checkout
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/')}
            sx={{ px: 4 }}
          >
            Continue Shopping
          </Button>
        </Paper>
      </Container>
    );
  }

  const steps = ['Order Review', 'Delivery Address', 'Payment'];

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: 700,
            mb: 4,
          }}
        >
          Checkout
        </Typography>

        <Stepper activeStep={2} sx={{ mb: 5, bgcolor: 'transparent' }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Stack spacing={3}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <ShoppingBag sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Order Summary
                  </Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Stack spacing={2}>
                  {cartItems.map((item) => (
                    <Card
                      key={item.id}
                      sx={{
                        display: 'flex',
                        p: 2,
                        bgcolor: 'background.default',
                        boxShadow: 0,
                        border: 1,
                        borderColor: 'divider',
                      }}
                    >
                      <Box
                        component="img"
                        src={item.product.image}
                        alt={item.product.name}
                        sx={{
                          width: 80,
                          height: 80,
                          borderRadius: 2,
                          objectFit: 'cover',
                        }}
                      />
                      <Box sx={{ ml: 2, flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {item.product.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Quantity: {item.quantity}
                        </Typography>
                        <Typography
                          variant="h6"
                          color="primary"
                          sx={{ fontWeight: 700, mt: 1 }}
                        >
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </Typography>
                      </Box>
                    </Card>
                  ))}
                </Stack>
              </Paper>

              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <LocationOn sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Delivery Address
                  </Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                {addresses.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <LocationOn sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      No addresses saved
                    </Typography>
                    <Button
                      variant="outlined"
                      onClick={() => navigate('/dashboard')}
                      sx={{ mt: 2, borderRadius: 2 }}
                    >
                      Add an address
                    </Button>
                  </Box>
                ) : (
                  <RadioGroup
                    value={selectedAddressId}
                    onChange={(e) => setSelectedAddressId(Number(e.target.value))}
                  >
                    <Stack spacing={2}>
                      {addresses.map((address) => (
                        <Card
                          key={address.id}
                          sx={{
                            border: 2,
                            borderColor:
                              selectedAddressId === address.id
                                ? 'primary.main'
                                : 'divider',
                            bgcolor:
                              selectedAddressId === address.id
                                ? 'primary.50'
                                : 'background.default',
                            transition: 'all 0.3s',
                            cursor: 'pointer',
                            '&:hover': {
                              borderColor: 'primary.main',
                              transform: 'translateY(-2px)',
                              boxShadow: 3,
                            },
                          }}
                        >
                          <CardContent>
                            <FormControlLabel
                              value={address.id}
                              control={<Radio />}
                              sx={{ width: '100%', m: 0 }}
                              label={
                                <Box sx={{ ml: 1 }}>
                                  {address.isDefault && (
                                    <Chip
                                      label="Default"
                                      color="primary"
                                      size="small"
                                      sx={{ mb: 1, fontWeight: 600 }}
                                    />
                                  )}
                                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                    {address.street}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {address.city}, {address.state} - {address.zipCode}
                                  </Typography>
                                </Box>
                              }
                            />
                          </CardContent>
                        </Card>
                      ))}
                    </Stack>
                  </RadioGroup>
                )}
              </Paper>

              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Payment sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Payment
                  </Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Alert severity="info" icon={<Payment />} sx={{ mb: 3 }}>
                  Payment gateway integration skipped for this demo
                </Alert>
                <Alert severity="success" icon={<LocalShipping />}>
                  Free shipping on all orders with 7-day return policy
                </Alert>
              </Paper>
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                position: 'sticky',
                top: 80,
                border: 2,
                borderColor: 'primary.main',
              }}
            >
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                Price Details
              </Typography>
              <Divider sx={{ my: 2 }} />

              <Box sx={{ mb: 2 }}>
                {cartItems.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      mb: 1.5,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      {item.product.name} x {item.quantity}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      ₹{(item.product.price * item.quantity).toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                <Typography variant="body1">Subtotal</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  ₹{calculateTotal().toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body1">Delivery Charges</Typography>
                <Chip label="FREE" color="success" size="small" />
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  Total Amount
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: 'primary.main' }}
                >
                  ₹{calculateTotal().toLocaleString()}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<CheckCircle />}
                onClick={handleConfirmOrder}
                disabled={!selectedAddressId}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  borderRadius: 2,
                }}
              >
                Confirm Order
              </Button>

              <Alert severity="success" icon={<CheckCircle />} sx={{ mt: 3 }}>
                Safe and secure payments
              </Alert>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CheckoutPage;
