"use client";

import {
  useEffect,
  useState,
  useMemo,
} from "react";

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
  MenuItem,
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

  const [category, setCategory] =
    useState("all");

  const limit = 9;

  useEffect(() => {
    const skip = (page - 1) * limit;

    fetchProducts(limit, skip);
  }, [page]);

  const handleLogout = () => {
    logout();

    router.push("/login");
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        product.category === category;

      return (
        matchesSearch && matchesCategory
      );
    });
  }, [products, search, category]);

  const categories = [
    "all",
    ...new Set(
      products.map((p) => p.category)
    ),
  ];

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

        <Grid
          container
          spacing={2}
          mb={4}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Search Products"
              sx={{
                backgroundColor: "white",
              }}
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              label="Filter by Category"
              sx={{
                backgroundColor: "white",
              }}
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              {categories.map((cat) => (
                <MenuItem
                  key={cat}
                  value={cat}
                >
                  {cat}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {filteredProducts.map((product) => (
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
                <Box
  sx={{
    height: 220,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    overflow: "hidden",
    p: 2,
  }}
>
  <CardMedia
    component="img"
    image={product.thumbnail}
    alt={product.title}
    sx={{
      maxHeight: "100%",
      maxWidth: "100%",
      objectFit: "contain",
    }}
  />
</Box>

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

                  <Typography mb={1}>
                    ⭐ Rating: {product.rating}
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