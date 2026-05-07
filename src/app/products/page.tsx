"use client";

import { useEffect, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Pagination,
  TextField,
} from "@mui/material";

import { useRouter } from "next/navigation";

import { useProductStore } from "@/store/productStore";

import { useAuthStore } from "@/store/authStore";

export default function ProductsPage() {
  const router = useRouter();

  const { logout } = useAuthStore();

  const {
    products,
    total,
    loading,
    fetchProducts,
  } = useProductStore();

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const limit = 9;

  useEffect(() => {
    const skip = (page - 1) * limit;

    fetchProducts(limit, skip);
  }, [page]);

  const handleLogout = () => {
    logout();

    router.push("/login");
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        mt={5}
      >
        <CircularProgress />
      </Box>
    );
  }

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
            Products Management
          </Typography>

          <Box>
            <Button
              color="inherit"
              onClick={() =>
                router.push("/dashboard")
              }
            >
              Dashboard
            </Button>

            <Button
              color="inherit"
              onClick={() =>
                router.push("/users")
              }
            >
              Users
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
          mb={3}
          color="black"
        >
          Products List
        </Typography>

        <TextField
          fullWidth
          label="Search Products"
          sx={{
            mb: 4,
            backgroundColor: "white",
          }}
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <Grid container spacing={3}>
          {products
            .filter((product) =>
              product.title
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((product) => (
              <Grid
                size={{ xs: 12, sm: 6, md: 4 }}
                key={product.id}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    cursor: "pointer",
                    height: "100%",
                  }}
                  onClick={() =>
                    router.push(
                      `/products/${product.id}`
                    )
                  }
                >
                  <CardMedia
                    component="img"
                    height="220"
                    image={product.thumbnail}
                    alt={product.title}
                  />

                  <CardContent>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      mb={1}
                    >
                      {product.title}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      mb={1}
                    >
                      {product.category}
                    </Typography>

                    <Typography
                      variant="h6"
                      color="primary"
                    >
                      ${product.price}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
        </Grid>

        <Box
          mt={5}
          display="flex"
          justifyContent="center"
        >
          <Pagination
            count={Math.ceil(total / limit)}
            page={page}
            onChange={(_, value) =>
              setPage(value)
            }
            color="primary"
          />
        </Box>
      </Box>
    </Box>
  );
}