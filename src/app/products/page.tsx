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
  Avatar,
  Chip,
  InputAdornment,
} from "@mui/material";

import { Search, ShoppingCart, Dashboard, People, Logout, Star } from "@mui/icons-material";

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

  const [category, setCategory] = useState("all");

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
        sx={{
          minHeight: "100vh",
          background: "var(--background)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress
            size={60}
            sx={{
              color: "var(--secondary)",
              mb: 2,
            }}
          />
          <Typography
            variant="h6"
            sx={{
              color: "rgba(255, 255, 255, 0.8)",
              fontWeight: "bold",
            }}
          >
            Loading Products...
          </Typography>
        </Box>
      </Box>
    );
  }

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
          background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"products-pattern\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"25\" cy=\"25\" r=\"1\" fill=\"rgba(255,255,255,0.03)\"/><circle cx=\"75\" cy=\"75\" r=\"1\" fill=\"rgba(255,255,255,0.03)\"/><circle cx=\"50\" cy=\"10\" r=\"0.5\" fill=\"rgba(255,255,255,0.03)\"/><circle cx=\"90\" cy=\"40\" r=\"0.5\" fill=\"rgba(255,255,255,0.03)\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23products-pattern)\"/></svg>')",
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
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              sx={{
                background: "var(--primary)",
                width: 40,
                height: 40,
              }}
            >
              <ShoppingCart sx={{ color: "white" }} />
            </Avatar>
            <Typography
              variant="h6"
              sx={{
                color: "#0f172a",
                fontWeight: "bold",
              }}
            >
              Products Management
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              variant="outlined"
              sx={{
                borderColor: "rgba(15, 23, 42, 0.15)",
                color: "#0f172a",
                borderRadius: "25px",
                textTransform: "none",
                '&:hover': {
                  borderColor: "var(--primary)",
                  backgroundColor: "rgba(37, 99, 235, 0.08)",
                },
              }}
              onClick={() => router.push("/dashboard")}
            >
              <Dashboard sx={{ mr: 1 }} />
              Dashboard
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderColor: "rgba(15, 23, 42, 0.15)",
                color: "#0f172a",
                borderRadius: "25px",
                textTransform: "none",
                '&:hover': {
                  borderColor: "var(--primary)",
                  backgroundColor: "rgba(37, 99, 235, 0.08)",
                },
              }}
              onClick={() => router.push("/users")}
            >
              <People sx={{ mr: 1 }} />
              Users
            </Button>

            <Button
              variant="contained"
              sx={{
                borderRadius: "25px",
                textTransform: "none",
                px: 3,
                backgroundColor: "var(--primary)",
                color: "white",
                '&:hover': {
                  backgroundColor: '#1d4ed8',
                },
              }}
              onClick={handleLogout}
            >
              <Logout sx={{ mr: 1 }} />
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }} className="fade-in-up">
          <Typography
            variant="h3"
            sx={{
              fontWeight: "900",
              mb: 2,
              color: "#0f172a",
              textAlign: "center",
            }}
          >
            Products Catalog
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(15, 23, 42, 0.8)",
              textAlign: "center",
              mb: 4,
            }}
          >
            Discover and manage your product inventory
          </Typography>
        </Box>

        <Grid
          container
          spacing={3}
          sx={{ mb: 4 }}
          className="fade-in-up"
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Search Products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "rgba(255, 255, 255, 0.98)",
                  borderRadius: "25px",
                  border: "1px solid rgba(15, 23, 42, 0.12)",
                  boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
                  "& fieldset": {
                    border: "none",
                  },
                  "&:hover": {
                    boxShadow: "0 12px 28px rgba(37, 99, 235, 0.12)",
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 0 0 4px rgba(37, 99, 235, 0.12)",
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "rgba(15, 23, 42, 0.8)",
                  "&.Mui-focused": {
                    color: "var(--primary)",
                  },
                },
                "& .MuiOutlinedInput-input": {
                  color: "#0f172a",
                },
              }}
              startAdornment={
                <InputAdornment position="start">
                  <Search sx={{ color: "rgba(15, 23, 42, 0.65)" }} />
                </InputAdornment>
              }
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              label="Filter by Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "rgba(255, 255, 255, 0.98)",
                  borderRadius: "25px",
                  border: "1px solid rgba(15, 23, 42, 0.12)",
                  boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
                  "& fieldset": {
                    border: "none",
                  },
                  "&:hover": {
                    boxShadow: "0 12px 28px rgba(37, 99, 235, 0.12)",
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 0 0 4px rgba(37, 99, 235, 0.12)",
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "rgba(15, 23, 42, 0.8)",
                  "&.Mui-focused": {
                    color: "var(--primary)",
                  },
                },
                "& .MuiSelect-select": {
                  color: "#0f172a",
                },
                "& .MuiOutlinedInput-input": {
                  color: "#0f172a",
                },
              }}
            >
              {categories.map((cat) => (
                <MenuItem
                  key={cat}
                  value={cat}
                  sx={{
                    textTransform: "capitalize",
                  }}
                >
                  {cat}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <Grid container spacing={3} className="fade-in-up">
          {filteredProducts.map((product) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={product.id}
            >
              <Card
                className="glass hover-lift"
                sx={{
                  borderRadius: "var(--border-radius)",
                  cursor: "pointer",
                  height: "100%",
                  transition: "var(--transition)",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  overflow: "hidden",
                  position: "relative",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    background: "rgba(37, 99, 235, 0.12)",
                  },
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  },
                }}
                onClick={() => router.push(`/products/${product.id}`)}
              >
                <Box
                  sx={{
                    height: 220,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8fafc",
                    overflow: "hidden",
                    p: 2,
                    position: "relative",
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
                      transition: "var(--transition)",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  />
                  <Chip
                    label={`${product.discountPercentage}% OFF`}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      background: "var(--primary)",
                      color: "white",
                      fontWeight: "bold",
                    }}
                  />
                </Box>

                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      mb: 1,
                      color: "#0f172a",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {product.title}
                  </Typography>

                  <Chip
                    label={product.category}
                    size="small"
                    sx={{
                      mb: 2,
                      background: "rgba(37, 99, 235, 0.12)",
                      color: "#0f172a",
                      fontWeight: "bold",
                      textTransform: "capitalize",
                    }}
                  />

                  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Star sx={{ color: "#f59e0b", mr: 0.5 }} />
                    <Typography sx={{ color: "rgba(15, 23, 42, 0.78)" }}>
                      {product.rating}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: "bold",
                        color: "#0f172a",
                      }}
                    >
                      ${product.price}
                    </Typography>
                    <Typography
                      sx={{
                        textDecoration: "line-through",
                        color: "rgba(15, 23, 42, 0.5)",
                        fontSize: "0.9rem",
                      }}
                    >
                      ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mt: 6,
            display: "flex",
            justifyContent: "center",
          }}
          className="fade-in-up"
        >
          <Pagination
            count={Math.ceil(total / limit)}
            page={page}
            onChange={(_, value) => setPage(value)}
            sx={{
              "& .MuiPaginationItem-root": {
                color: "rgba(15, 23, 42, 0.78)",
                "&.Mui-selected": {
                  background: "var(--primary)",
                  color: "white",
                  "&:hover": {
                    background: "#1d4ed8",
                  },
                },
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}