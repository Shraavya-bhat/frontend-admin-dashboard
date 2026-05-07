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
} from "@mui/material";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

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

          <Button
            color="inherit"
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
            py: 10,
          }}
        >
          <Typography
            variant="h2"
            fontWeight="bold"
            mb={3}
            color="black"
          >
            Frontend Admin Dashboard
          </Typography>

          <Typography
            variant="h6"
            color="gray"
            mb={5}
          >
            Built using Next.js, Material UI,
            Zustand, and DummyJSON APIs.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => router.push("/login")}
          >
            Get Started
          </Button>
        </Box>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={2}
                >
                  Authentication
                </Typography>

                <Typography>
                  Secure login system with
                  protected routes and token
                  management.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={2}
                >
                  Users Management
                </Typography>

                <Typography>
                  Search, paginate, and manage
                  users with detailed profiles.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={2}
                >
                  Products Management
                </Typography>

                <Typography>
                  Browse products, categories,
                  pricing, and product details.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}