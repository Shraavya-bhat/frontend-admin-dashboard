"use client";

import {
  Box,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Container,
  Card,
  CardContent,
  Grid,
  Avatar,
} from "@mui/material";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "var(--background)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"grain\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"25\" cy=\"25\" r=\"1\" fill=\"rgba(255,255,255,0.1)\"/><circle cx=\"75\" cy=\"75\" r=\"1\" fill=\"rgba(255,255,255,0.1)\"/><circle cx=\"50\" cy=\"10\" r=\"0.5\" fill=\"rgba(255,255,255,0.1)\"/><circle cx=\"90\" cy=\"40\" r=\"0.5\" fill=\"rgba(255,255,255,0.1)\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23grain)\"/></svg>')",
          pointerEvents: "none",
        },
      }}
    >
      <AppBar
        position="static"
        sx={{
          background: "#ffffff",
          borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#0f172a",
              fontWeight: "bold",
            }}
          >
            Admin Dashboard
          </Typography>

          <Button
            variant="contained"
            sx={{
              borderRadius: "25px",
              px: 3,
              py: 1,
              fontWeight: "bold",
              textTransform: "none",
              backgroundColor: "var(--primary)",
              color: "white",
              '&:hover': {
                backgroundColor: '#1d4ed8',
              },
            }}
            onClick={() => router.push("/login")}
          >
            Login
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box
          sx={{
            textAlign: "center",
            py: 12,
            position: "relative",
          }}
          className="fade-in-up"
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "3rem", md: "4rem" },
              fontWeight: "900",
              mb: 3,
              color: "#0f172a",
            }}
          >
            Frontend Admin Dashboard
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(15, 23, 42, 0.8)",
              mb: 5,
              fontSize: "1.2rem",
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Built using Next.js, Material UI, Zustand, and DummyJSON APIs.
            Experience modern web development with seamless user management.
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              borderRadius: "30px",
              px: 4,
              py: 2,
              fontSize: "1.1rem",
              fontWeight: "bold",
              textTransform: "none",
              backgroundColor: "var(--primary)",
              color: "white",
              '&:hover': {
                backgroundColor: '#1d4ed8',
              },
            }}
            onClick={() => router.push("/login")}
          >
            Get Started
          </Button>
        </Box>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card
              className="glass hover-lift fade-in-up"
              sx={{
                borderRadius: "var(--border-radius)",
                p: 2,
                height: "100%",
                cursor: "pointer",
                transition: "var(--transition)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                },
              }}
            >
              <CardContent sx={{ textAlign: "center", p: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 3,
                    background: "var(--primary)",
                    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.15)",
                  }}
                >
                  🔐
                </Avatar>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    color: "#0f172a",
                  }}
                >
                  Authentication
                </Typography>

                <Typography sx={{ color: "rgba(15, 23, 42, 0.76)", lineHeight: 1.6 }}>
                  Secure login system with protected routes and token management.
                  Enterprise-grade security for your admin panel.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card
              className="glass hover-lift fade-in-up"
              sx={{
                borderRadius: "var(--border-radius)",
                p: 2,
                height: "100%",
                cursor: "pointer",
                transition: "var(--transition)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                animationDelay: "0.2s",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                },
              }}
            >
              <CardContent sx={{ textAlign: "center", p: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 3,
                    background: "var(--primary)",
                    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.15)",
                  }}
                >
                  👥
                </Avatar>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    color: "#0f172a",
                  }}
                >
                  Users Management
                </Typography>

                <Typography sx={{ color: "rgba(15, 23, 42, 0.76)", lineHeight: 1.6 }}>
                  Search, paginate, and manage users with detailed profiles.
                  Advanced filtering and real-time updates.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card
              className="glass hover-lift fade-in-up"
              sx={{
                borderRadius: "var(--border-radius)",
                p: 2,
                height: "100%",
                cursor: "pointer",
                transition: "var(--transition)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                animationDelay: "0.4s",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                },
              }}
            >
              <CardContent sx={{ textAlign: "center", p: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 3,
                    background: "var(--primary)",
                    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.15)",
                  }}
                >
                  📦
                </Avatar>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    color: "#0f172a",
                  }}
                >
                  Products Management
                </Typography>

                <Typography sx={{ color: "rgba(15, 23, 42, 0.76)", lineHeight: 1.6 }}>
                  Browse products, categories, pricing, and product details.
                  Comprehensive inventory management system.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}