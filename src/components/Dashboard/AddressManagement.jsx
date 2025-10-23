import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { userAPI } from "../../services/api";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  IconButton,
  Paper,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { Add, Edit, Delete, LocationOn, Home } from "@mui/icons-material";

const AddressManagement = () => {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    isDefault: false,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      fetchAddresses();
    }
  }, [user]);

  const fetchAddresses = async () => {
    try {
      const response = await userAPI.get(user.uid);
      if (response.data.length > 0) {
        setAddresses(response.data[0].addresses || []);
      }
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.street.trim()) newErrors.street = "Street is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.zipCode.trim()) newErrors.zipCode = "Zip code is required";
    if (formData.zipCode && !/^\d{6}$/.test(formData.zipCode)) {
      newErrors.zipCode = "Invalid zip code";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const response = await userAPI.get(user.uid);
      const userData = response.data[0];

      let updatedAddresses;
      if (editingId !== null) {
        updatedAddresses = addresses.map((addr) =>
          addr.id === editingId ? { ...formData, id: editingId } : addr
        );
      } else {
        const newId =
          addresses.length > 0
            ? Math.max(...addresses.map((a) => a.id)) + 1
            : 1;
        updatedAddresses = [...addresses, { ...formData, id: newId }];
      }

      if (formData.isDefault) {
        updatedAddresses = updatedAddresses.map((addr) => ({
          ...addr,
          isDefault:
            addr.id ===
            (editingId || updatedAddresses[updatedAddresses.length - 1].id),
        }));
      }

      await userAPI.update(userData.id, {
        ...userData,
        addresses: updatedAddresses,
      });

      fetchAddresses();
      handleCloseDialog();
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  const handleEdit = (address) => {
    setFormData(address);
    setEditingId(address.id);
    setOpenDialog(true);
  };

  const handleDelete = async (addressId) => {
    try {
      const response = await userAPI.get(user.uid);
      const userData = response.data[0];
      const updatedAddresses = addresses.filter(
        (addr) => addr.id !== addressId
      );

      await userAPI.update(userData.id, {
        ...userData,
        addresses: updatedAddresses,
      });

      fetchAddresses();
    } catch (error) {
      console.error("Error deleting address:", error);
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      const response = await userAPI.get(user.uid);
      const userData = response.data[0];
      const updatedAddresses = addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === addressId,
      }));

      await userAPI.update(userData.id, {
        ...userData,
        addresses: updatedAddresses,
      });

      fetchAddresses();
    } catch (error) {
      console.error("Error setting default address:", error);
    }
  };

  const handleCloseDialog = () => {
    setFormData({
      street: "",
      city: "",
      state: "",
      zipCode: "",
      isDefault: false,
    });
    setEditingId(null);
    setOpenDialog(false);
    setErrors({});
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          My Addresses
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          sx={{ borderRadius: 2 }}
        >
          Add New Address
        </Button>
      </Box>

      {addresses.length === 0 ? (
        <Paper
          sx={{
            p: 8,
            textAlign: "center",
            borderRadius: 3,
          }}
        >
          <LocationOn sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
            No addresses saved
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Add an address to get started
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {addresses.map((address) => (
            <Grid item xs={12} md={6} key={address.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  border: address.isDefault ? 2 : 0,
                  borderColor: "primary.main",
                  position: "relative",
                  height: "100%",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {address.isDefault && (
                    <Chip
                      icon={<Home />}
                      label="Default"
                      color="primary"
                      size="small"
                      sx={{ mb: 2, fontWeight: 600 }}
                    />
                  )}
                  <Box sx={{ display: "flex", alignItems: "start", mb: 2 }}>
                    <LocationOn sx={{ color: "primary.main", mr: 1 }} />
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {address.street}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {address.city}, {address.state} - {address.zipCode}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => handleEdit(address)}
                      sx={{ borderRadius: 2 }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<Delete />}
                      onClick={() => handleDelete(address.id)}
                      sx={{ borderRadius: 2 }}
                    >
                      Delete
                    </Button>
                    {!address.isDefault && (
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleSetDefault(address.id)}
                        sx={{ borderRadius: 2 }}
                      >
                        Set Default
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          {editingId ? "Edit Address" : "Add New Address"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
            <TextField
              fullWidth
              label="Street Address"
              value={formData.street}
              onChange={(e) =>
                setFormData({ ...formData, street: e.target.value })
              }
              error={!!errors.street}
              helperText={errors.street}
              required
            />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  error={!!errors.city}
                  helperText={errors.city}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="State"
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({ ...formData, state: e.target.value })
                  }
                  error={!!errors.state}
                  helperText={errors.state}
                  required
                />
              </Grid>
            </Grid>
            <TextField
              fullWidth
              label="Zip Code"
              value={formData.zipCode}
              onChange={(e) =>
                setFormData({ ...formData, zipCode: e.target.value })
              }
              error={!!errors.zipCode}
              helperText={errors.zipCode}
              required
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isDefault}
                  onChange={(e) =>
                    setFormData({ ...formData, isDefault: e.target.checked })
                  }
                />
              }
              label="Set as default address"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseDialog} sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{ borderRadius: 2 }}
          >
            {editingId ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AddressManagement;
