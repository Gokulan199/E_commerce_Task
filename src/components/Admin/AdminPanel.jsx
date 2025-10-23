import { useState, useEffect } from 'react';
import { orderAPI, userAPI, productAPI } from '../../services/api';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  CircularProgress,
  Paper,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
} from '@mui/material';
import {
  LocalShipping,
  CheckCircle,
  HourglassEmpty,
  ShoppingBag,
  LocationOn,
  TrendingUp,
  Assessment,
} from '@mui/icons-material';

const AdminPanel = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await orderAPI.getAll();
      const ordersWithDetails = await Promise.all(
        response.data.map(async (order) => {
          const itemsWithProducts = await Promise.all(
            order.items.map(async (item) => {
              const productRes = await productAPI.getById(item.productId);
              return {
                ...item,
                product: productRes.data,
              };
            })
          );

          const userResponse = await userAPI.get(order.userId);
          const user = userResponse.data[0];
          const address = user?.addresses.find((addr) => addr.id === order.addressId);

          return {
            ...order,
            items: itemsWithProducts,
            userEmail: user?.email || 'Unknown',
            address,
          };
        })
      );

      ordersWithDetails.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setOrders(ordersWithDetails);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderAPI.update(orderId, { status: newStatus });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Process':
        return 'warning';
      case 'Shipped':
        return 'info';
      case 'Delivered':
        return 'success';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'On Process':
        return <HourglassEmpty />;
      case 'Shipped':
        return <LocalShipping />;
      case 'Delivered':
        return <CheckCircle />;
      default:
        return <ShoppingBag />;
    }
  };

  const filteredOrders = filterStatus
    ? orders.filter((order) => order.status === filterStatus)
    : orders;

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'On Process').length,
    shipped: orders.filter((o) => o.status === 'Shipped').length,
    delivered: orders.filter((o) => o.status === 'Delivered').length,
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

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="h3"
            gutterBottom
            sx={{
              fontWeight: 700,
              mb: 1,
            }}
          >
            Admin Panel
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage and track all customer orders
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Total Orders
                  </Typography>
                  <Assessment sx={{ fontSize: 40, opacity: 0.8 }} />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Pending
                  </Typography>
                  <HourglassEmpty sx={{ fontSize: 40, opacity: 0.8 }} />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700 }}>
                  {stats.pending}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                color: 'white',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Shipped
                  </Typography>
                  <LocalShipping sx={{ fontSize: 40, opacity: 0.8 }} />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700 }}>
                  {stats.shipped}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                color: 'white',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Delivered
                  </Typography>
                  <CheckCircle sx={{ fontSize: 40, opacity: 0.8 }} />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700 }}>
                  {stats.delivered}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
          <FormControl sx={{ minWidth: 250 }}>
            <InputLabel id="filter-status-label">Filter by Status</InputLabel>
            <Select
              labelId="filter-status-label"
              id="filter-status"
              value={filterStatus}
              label="Filter by Status"
              onChange={(e) => setFilterStatus(e.target.value)}
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="">
                <em>All Orders</em>
              </MenuItem>
              <MenuItem value="On Process">On Process</MenuItem>
              <MenuItem value="Shipped">Shipped</MenuItem>
              <MenuItem value="Delivered">Delivered</MenuItem>
            </Select>
          </FormControl>
        </Paper>

        {filteredOrders.length === 0 ? (
          <Paper
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 3,
            }}
          >
            <ShoppingBag sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              No orders found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Orders will appear here once customers start placing orders
            </Typography>
          </Paper>
        ) : (
          <Stack spacing={3}>
            {filteredOrders.map((order) => (
              <Card key={order.id} sx={{ borderRadius: 3, boxShadow: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                          Order #{order.id}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                          <Chip
                            icon={<ShoppingBag />}
                            label={order.userEmail}
                            variant="outlined"
                            sx={{ fontWeight: 600 }}
                          />
                          <Chip
                            label={new Date(order.createdAt).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                            variant="outlined"
                          />
                        </Box>
                      </Box>

                      <Divider sx={{ mb: 3 }} />

                      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                        Order Items:
                      </Typography>
                      <Stack spacing={2}>
                        {order.items.map((item, index) => (
                          <Box
                            key={index}
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              p: 2,
                              bgcolor: 'background.default',
                              borderRadius: 2,
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Box
                                component="img"
                                src={item.product.image}
                                alt={item.product.name}
                                sx={{
                                  width: 64,
                                  height: 64,
                                  borderRadius: 2,
                                  objectFit: 'cover',
                                }}
                              />
                              <Box>
                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                  {item.product.name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Quantity: {item.quantity} × ₹{item.price.toLocaleString()}
                                </Typography>
                              </Box>
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>

                      {order.address && (
                        <>
                          <Divider sx={{ my: 3 }} />
                          <Box sx={{ display: 'flex', alignItems: 'start', gap: 1 }}>
                            <LocationOn sx={{ color: 'primary.main', mt: 0.5 }} />
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                                Delivery Address:
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {order.address.street}, {order.address.city},{' '}
                                {order.address.state} - {order.address.zipCode}
                              </Typography>
                            </Box>
                          </Box>
                        </>
                      )}
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <Paper
                        sx={{
                          p: 3,
                          height: '100%',
                          bgcolor: 'primary.50',
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                          Order Status
                        </Typography>
                        <Chip
                          icon={getStatusIcon(order.status)}
                          label={order.status}
                          color={getStatusColor(order.status)}
                          sx={{ fontWeight: 700, mb: 3, fontSize: '1rem', py: 2.5 }}
                        />

                        <FormControl fullWidth sx={{ mb: 3 }}>
                          <InputLabel id={`status-select-${order.id}`}>
                            Update Status
                          </InputLabel>
                          <Select
                            labelId={`status-select-${order.id}`}
                            value={order.status}
                            label="Update Status"
                            onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                            sx={{ borderRadius: 2, bgcolor: 'white' }}
                          >
                            <MenuItem value="On Process">On Process</MenuItem>
                            <MenuItem value="Shipped">Shipped</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                          </Select>
                        </FormControl>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Total Amount
                          </Typography>
                          <Typography
                            variant="h4"
                            sx={{ fontWeight: 700, color: 'primary.main' }}
                          >
                            ₹{order.total.toLocaleString()}
                          </Typography>
                        </Box>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  );
};

export default AdminPanel;
