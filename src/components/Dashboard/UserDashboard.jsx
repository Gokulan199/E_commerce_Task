import { useState } from "react";
import Wishlist from "./Wishlist";
import Cart from "./Cart";
import OrderHistory from "./OrderHistory";
import AddressManagement from "./AddressManagement";
import { Container, Box, Typography, Paper, Tabs, Tab } from "@mui/material";
import {
  Favorite,
  ShoppingCart,
  History,
  LocationOn,
} from "@mui/icons-material";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabs = [
    { label: "Wishlist", icon: <Favorite />, component: <Wishlist /> },
    { label: "Cart", icon: <ShoppingCart />, component: <Cart /> },
    { label: "Orders", icon: <History />, component: <OrderHistory /> },
    {
      label: "Addresses",
      icon: <LocationOn />,
      component: <AddressManagement />,
    },
  ];

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: 700,
            mb: 4,
          }}
        >
          My Dashboard
        </Typography>

        <Paper sx={{ borderRadius: 3 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              "& .MuiTab-root": {
                minHeight: 64,
                fontSize: "1rem",
                fontWeight: 600,
                textTransform: "none",
              },
            }}
          >
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                icon={tab.icon}
                label={tab.label}
                iconPosition="start"
              />
            ))}
          </Tabs>

          <Box sx={{ p: 4 }}>{tabs[activeTab].component}</Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default UserDashboard;
