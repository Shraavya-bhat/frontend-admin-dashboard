"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";

import { People, ShoppingCart, Dashboard as DashboardIcon } from "@mui/icons-material";

import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/authStore";

export default function DashboardPage() {
  const router = useRouter();

  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "var(--background)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"dashboard-pattern\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"25\" cy=\"25\" r=\"1\" fill=\"rgba(255,255,255,0.05)\"/><circle cx=\"75\" cy=\"75\" r=\"1\" fill=\"rgba(255,255,255,0.05)\"/><circle cx=\"50\" cy=\"10\" r=\"0.5\" fill=\"rgba(255,255,255,0.05)\"/><circle cx=\"90\" cy=\"40\" r=\"0.5\" fill=\"rgba(255,255,255,0.05)\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23dashboard-pattern)\"/></svg>')",
          pointerEvents: "none",
        },
      }}
    >
      <AppBar
        position="static"
        sx={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              sx={{
                background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                width: 40,
                height: 40,
              }}
            >
              <DashboardIcon />
            </Avatar>
            <Typography
              variant="h6"
              sx={{
                background: "linear-gradient(135deg, #fff, #e0e7ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: "bold",
              }}
            >
              Admin Dashboard
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              variant="outlined"
              sx={{
                borderColor: "rgba(255, 255, 255, 0.3)",
                color: "white",
                borderRadius: "25px",
                textTransform: "none",
                "&:hover": {
                  borderColor: "var(--primary)",
                  backgroundColor: "rgba(99, 102, 241, 0.1)",
                },
              }}
              onClick={() => router.push("/users")}
            >
              <People sx={{ mr: 1 }} />
              Users
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderColor: "rgba(255, 255, 255, 0.3)",
                color: "white",
                borderRadius: "25px",
                textTransform: "none",
                "&:hover": {
                  borderColor: "var(--secondary)",
                  backgroundColor: "rgba(245, 158, 11, 0.1)",
                },
              }}
              onClick={() => router.push("/products")}
            >
              <ShoppingCart sx={{ mr: 1 }} />
              Products
            </Button>

            <Button
              variant="contained"
              className="btn-gradient"
              sx={{
                borderRadius: "25px",
                textTransform: "none",
                px: 3,
              }}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        <Box sx={{ textAlign: "center", mb: 6 }} className="fade-in-up">
          <Typography
            variant="h3"
            sx={{
              fontWeight: "900",
              mb: 3,
              background: "linear-gradient(135deg, #fff, #e0e7ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 40px rgba(255, 255, 255, 0.3)",
            }}
          >
            Welcome to Admin Dashboard
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(255, 255, 255, 0.8)",
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Manage your users and products with our intuitive admin interface.
            Everything you need in one beautiful dashboard.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              className="glass hover-lift fade-in-up"
              sx={{
                borderRadius: "var(--border-radius)",
                p: 3,
                height: "100%",
                cursor: "pointer",
                transition: "var(--transition)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                position: "relative",
                overflow: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, var(--accent), var(--primary))",
                },
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                },
              }}
              onClick={() => router.push("/users")}
            >
              <CardContent sx={{ textAlign: "center", p: 0 }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: "auto",
                    mb: 3,
                    background: "linear-gradient(135deg, var(--accent), var(--primary))",
                    boxShadow: "0 8px 32px rgba(16, 185, 129, 0.3)",
                    fontSize: "2.5rem",
                  }}
                >
                  👥
                </Avatar>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    background: "linear-gradient(135deg, var(--accent), var(--primary))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Users Section
                </Typography>

                <Typography sx={{ color: "rgba(255, 255, 255, 0.8)", lineHeight: 1.6, fontSize: "1.1rem" }}>
                  Manage users data, search users, and view complete profiles.
                  Advanced filtering and real-time updates for efficient user management.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              className="glass hover-lift fade-in-up"
              sx={{
                borderRadius: "var(--border-radius)",
                p: 3,
                height: "100%",
                cursor: "pointer",
                transition: "var(--transition)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                position: "relative",
                overflow: "hidden",
                animationDelay: "0.2s",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, var(--secondary), var(--accent))",
                },
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                },
              }}
              onClick={() => router.push("/products")}
            >
              <CardContent sx={{ textAlign: "center", p: 0 }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: "auto",
                    mb: 3,
                    background: "linear-gradient(135deg, var(--secondary), var(--accent))",
                    boxShadow: "0 8px 32px rgba(245, 158, 11, 0.3)",
                    fontSize: "2.5rem",
                  }}
                >
                  📦
                </Avatar>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    background: "linear-gradient(135deg, var(--secondary), var(--accent))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Products Section
                </Typography>

                <Typography sx={{ color: "rgba(255, 255, 255, 0.8)", lineHeight: 1.6, fontSize: "1.1rem" }}>
                  Browse products, categories, pricing, and product details.
                  Comprehensive inventory management with advanced search capabilities.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}