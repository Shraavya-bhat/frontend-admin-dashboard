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

import {
  Search,
  ShoppingCart,
  Dashboard,
  People,
  Logout,
  Star,
} from "@mui/icons-material";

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
          background: "#F8FAFC",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress
          sx={{
            color: "#0B1F4D",
          }}
        />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#F8FAFC",
      }}
    >
      <AppBar
        position="static"
        sx={{
          background: "#FFFFFF",
          borderBottom: "1px solid #E2E8F0",
          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Avatar
              sx={{
                backgroundColor: "#0B1F4D",
              }}
            >
              <ShoppingCart />
            </Avatar>

            <Typography
              variant="h6"
              sx={{
                color: "#0B1F4D",
                fontWeight: "bold",
              }}
            >
              Products Management
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              onClick={() =>
                router.push("/dashboard")
              }
              sx={{
                borderColor: "#CBD5E1",
                color: "#0B1F4D",
                borderRadius: "25px",
                textTransform: "none",
                fontWeight: "bold",
              }}
            >
              <Dashboard sx={{ mr: 1 }} />
              Dashboard
            </Button>

            <Button
              variant="outlined"
              onClick={() =>
                router.push("/users")
              }
              sx={{
                borderColor: "#CBD5E1",
                color: "#0B1F4D",
                borderRadius: "25px",
                textTransform: "none",
                fontWeight: "bold",
              }}
            >
              <People sx={{ mr: 1 }} />
              Users
            </Button>

            <Button
              variant="contained"
              onClick={handleLogout}
              sx={{
                backgroundColor: "#0B1F4D",
                borderRadius: "25px",
                textTransform: "none",
                px: 3,
                fontWeight: "bold",

                "&:hover": {
                  backgroundColor: "#14213D",
                },
              }}
            >
              <Logout sx={{ mr: 1 }} />
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        <Typography
          variant="h2"
          sx={{
            textAlign: "center",
            fontWeight: "900",
            color: "#0B1F4D",
            mb: 1,
          }}
        >
          Products Catalog
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#475569",
            mb: 5,
            fontSize: "18px",
          }}
        >
          Discover and manage your product inventory
        </Typography>

        <Grid
          container
          spacing={3}
          sx={{ mb: 5 }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              placeholder="Search Products"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root":
                  {
                    borderRadius: "18px",
                    backgroundColor:
                      "#FFFFFF",
                  },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              sx={{
                "& .MuiOutlinedInput-root":
                  {
                    borderRadius: "18px",
                    backgroundColor:
                      "#FFFFFF",
                  },
              }}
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

        <Grid container spacing={4}>
          {filteredProducts.map((product) => (
            <Grid
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
              key={product.id}
            >
              <Card
                onClick={() =>
                  router.push(
                    `/products/${product.id}`
                  )
                }
                sx={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  cursor: "pointer",
                  height: "100%",
                  backgroundColor:
                    "#FFFFFF",
                  border:
                    "1px solid #E2E8F0",
                  transition: "0.3s",

                  "&:hover": {
                    transform:
                      "translateY(-8px)",
                    boxShadow: 8,
                  },
                }}
              >
                <Box
                  sx={{
                    height: 240,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor:
                      "#FFFFFF",
                    p: 3,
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
                    }}
                  />

                  <Chip
                    label={`${product.discountPercentage}% OFF`}
                    sx={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      backgroundColor:
                        "#0B1F4D",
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
                      color: "#0B1F4D",
                      mb: 1,
                    }}
                  >
                    {product.title}
                  </Typography>

                  <Chip
                    label={product.category}
                    sx={{
                      mb: 2,
                      backgroundColor:
                        "#E2E8F0",
                      textTransform:
                        "capitalize",
                      fontWeight: "bold",
                    }}
                  />

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Star
                      sx={{
                        color: "#F59E0B",
                        mr: 1,
                      }}
                    />

                    <Typography>
                      {product.rating}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: "bold",
                        color: "#0B1F4D",
                      }}
                    >
                      ${product.price}
                    </Typography>

                    <Typography
                      sx={{
                        textDecoration:
                          "line-through",
                        color: "#94A3B8",
                      }}
                    >
                      $
                      {(
                        product.price /
                        (1 -
                          product.discountPercentage /
                            100)
                      ).toFixed(2)}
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
        >
          <Pagination
            count={Math.ceil(total / limit)}
            page={page}
            onChange={(_, value) =>
              setPage(value)
            }
          />
        </Box>
      </Box>
    </Box>
  );
}