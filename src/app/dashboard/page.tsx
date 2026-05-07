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
} from "@mui/material";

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
        backgroundColor: "#f4f6f8",
      }}
    >
      <AppBar position="static">
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6">
            Admin Dashboard
          </Typography>

          <Box>
            <Button
              color="inherit"
              onClick={() => router.push("/users")}
            >
              Users
            </Button>

            <Button
              color="inherit"
              onClick={() => router.push("/products")}
            >
              Products
            </Button>

            <Button
              color="inherit"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box p={4}>
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={4}
          color="black"
        >
          Welcome to Admin Dashboard
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                borderRadius: 3,
                cursor: "pointer",
              }}
              onClick={() => router.push("/users")}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={2}
                >
                  Users Section
                </Typography>

                <Typography>
                  Manage users data, search users,
                  and view complete profiles.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                borderRadius: 3,
                cursor: "pointer",
              }}
              onClick={() => router.push("/products")}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={2}
                >
                  Products Section
                </Typography>

                <Typography>
                  Browse products, categories,
                  pricing, and product details.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}