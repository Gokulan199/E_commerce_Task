import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { orderAPI, productAPI, userAPI } from "../../services/api";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  CircularProgress,
  Paper,
  Stack,
} from "@mui/material";
import {
  LocalShipping,
  CheckCircle,
  HourglassEmpty,
  ShoppingBag,
} from "@mui/icons-material";

const OrderHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null); // id of order being cancelled

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getByUser(user.uid);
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

          const userData = await userAPI.get(user.uid);
          const address = userData.data[0]?.addresses.find(
            (addr) => addr.id === order.addressId
          );

          return {
            ...order,
            items: itemsWithProducts,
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
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  // Improved cancel order handler adjusted to use orderAPI.update (exists in your api client)
  const handleCancelOrder = async (orderId) => {
    const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
    if (!confirmCancel) return;

    try {
      setCancellingId(orderId);
      console.log("[OrderHistory] Attempting to cancel order:", orderId);

      // Use the update method available on your orderAPI (patch /orders/:id)
      const res = await orderAPI.update(orderId, { status: "Cancelled" });
      console.log("[OrderHistory] orderAPI.update response:", res);

      if (res && res.status >= 400) {
        alert("Failed to cancel order: " + (res.statusText || "server error"));
        return;
      }

      // Optimistic UI update
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: "Cancelled" } : o)));

      // Refresh to ensure consistency
      try {
        await fetchOrders();
      } catch (e) {
        console.warn("[OrderHistory] fetchOrders after cancel failed, but UI updated optimistically.", e);
      }

      alert("Order cancelled successfully.");
    } catch (error) {
      console.error("[OrderHistory] Exception when cancelling:", error);
      const msg = error?.response?.data?.message || error?.message || "Unknown error";
      alert("Cancel failed: " + msg);
    } finally {
      setCancellingId(null);
    }
  };


  const getStatusColor = (status) => {
    switch (status) {
      case "On Process":
        return "warning";
      case "Shipped":
        return "info";
      case "Delivered":
        return "success";
      case "Cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "On Process":
        return <HourglassEmpty />;
      case "Shipped":
        return <LocalShipping />;
      case "Delivered":
        return <CheckCircle />;
      case "Cancelled":
        return <ShoppingBag color="error" />;
      default:
        return <ShoppingBag />;
    }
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

  if (orders.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 8 }}>
        <Paper
          sx={{
            p: 8,
            borderRadius: 3,
          }}
        >
          <ShoppingBag sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
            No orders yet
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your order history will appear here
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Stack spacing={3}>
      {orders.map((order) => (
        <Card key={order.id} sx={{ borderRadius: 3, boxShadow: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "start",
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Order #{order.id}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {new Date(order.createdAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Typography>
              </Box>

              {/* Right side: Cancel Button (if On Process) + Status Chip */}
              <Stack direction="row" spacing={1} alignItems="center">
                {order.status === "On Process" && (
                  <Chip
                    label={cancellingId === order.id ? "Cancelling..." : "Cancel Order"}
                    color="error"
                    onClick={() => handleCancelOrder(order.id)}
                    disabled={cancellingId === order.id}
                    sx={{
                      fontWeight: 600,
                      cursor: cancellingId === order.id ? "default" : "pointer",
                    }}
                  />
                )}

                <Chip
                  icon={getStatusIcon(order.status)}
                  label={order.status}
                  color={getStatusColor(order.status)}
                  sx={{ fontWeight: 600 }}
                />
              </Stack>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Items:
            </Typography>
            <Stack spacing={2}>
              {order.items.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 2,
                    bgcolor: "background.default",
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                      component="img"
                      src={item.product.image}
                      alt={item.product.name}
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        objectFit: "cover",
                      }}
                    />
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {item.product.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Quantity: {item.quantity}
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
                <Divider sx={{ my: 2 }} />
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Delivery Address:
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {order.address.street}, {order.address.city}, {" "}
                    {order.address.state} - {order.address.zipCode}
                  </Typography>
                </Box>
              </>
            )}

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Total Amount:
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "primary.main" }}
              >
                ₹{order.total.toLocaleString()}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default OrderHistory;
