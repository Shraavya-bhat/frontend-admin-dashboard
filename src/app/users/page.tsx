"use client";

import { useEffect, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Pagination,
  Avatar,
  Chip,
  InputAdornment,
} from "@mui/material";

import { Search, People, Dashboard, ShoppingCart, Logout } from "@mui/icons-material";

import { useRouter } from "next/navigation";

import { useUserStore } from "@/store/userStore";

import { useAuthStore } from "@/store/authStore";

export default function UsersPage() {
  const router = useRouter();

  const { logout } = useAuthStore();

  const {
    users,
    loading,
    total,
    fetchUsers,
  } = useUserStore();

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const limit = 10;

  useEffect(() => {
    const skip = (page - 1) * limit;

    fetchUsers(limit, skip);
  }, [page]);

  const handleLogout = () => {
    logout();

    router.push("/login");
  };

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
              color: "var(--primary)",
              mb: 2,
            }}
          />
          <Typography
            variant="h6"
            sx={{
              color: "rgba(15, 23, 42, 0.9)",
              fontWeight: "bold",
            }}
          >
            Loading Users...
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
          background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"users-pattern\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"20\" cy=\"20\" r=\"1\" fill=\"rgba(255,255,255,0.03)\"/><circle cx=\"80\" cy=\"80\" r=\"1\" fill=\"rgba(255,255,255,0.03)\"/><circle cx=\"50\" cy=\"30\" r=\"0.5\" fill=\"rgba(255,255,255,0.03)\"/><circle cx=\"70\" cy=\"60\" r=\"0.5\" fill=\"rgba(255,255,255,0.03)\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23users-pattern)\"/></svg>')",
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
              <People sx={{ color: "white" }} />
            </Avatar>
            <Typography
              variant="h6"
              sx={{
                color: "#0f172a",
                fontWeight: "bold",
              }}
            >
              Users Management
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
              onClick={() => router.push("/products")}
            >
              <ShoppingCart sx={{ mr: 1 }} />
              Products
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
            Users List
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(15, 23, 42, 0.8)",
              textAlign: "center",
              mb: 4,
            }}
          >
            Manage and search through your user database
          </Typography>
        </Box>

        <Box sx={{ mb: 4 }} className="fade-in-up">
          <TextField
            fullWidth
            label="🔍 Search Users"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              maxWidth: "600px",
              mx: "auto",
              display: "block",
              "& .MuiOutlinedInput-root": {
                background: "rgba(255, 255, 255, 0.98) !important",
                borderRadius: "30px !important",
                border: "1px solid rgba(15, 23, 42, 0.12) !important",
                boxShadow: "0 12px 24px rgba(15, 23, 42, 0.06) !important",
                transition: "var(--transition) !important",
                "& fieldset": {
                  border: "none !important",
                },
                "&:hover": {
                  borderColor: "rgba(37, 99, 235, 0.3) !important",
                  boxShadow: "0 16px 34px rgba(37, 99, 235, 0.12) !important",
                  transform: "translateY(-1px) scale(1.01) !important",
                },
                "&.Mui-focused": {
                  borderColor: "var(--primary) !important",
                  boxShadow: "0 0 0 4px rgba(37, 99, 235, 0.12) !important",
                  transform: "translateY(-1px) scale(1.01) !important",
                },
              },
              "& .MuiInputLabel-root": {
                color: "rgba(0, 0, 0, 0.8) !important",
                fontWeight: "700 !important",
                fontSize: "1.1rem !important",
                "&.Mui-focused": {
                  color: "var(--primary) !important",
                  fontWeight: "800 !important",
                },
              },
              "& .MuiOutlinedInput-input": {
                color: "rgba(0, 0, 0, 0.9) !important",
                fontWeight: "600 !important",
                fontSize: "1.1rem !important",
                padding: "16px 20px !important",
              },
            }}
            startAdornment={
              <InputAdornment position="start">
                <Search
                  sx={{
                    color: "var(--primary) !important",
                    fontSize: "1.5rem !important",
                    mr: 1
                  }}
                />
              </InputAdornment>
            }
          />
        </Box>

        <TableContainer
          component={Paper}
          className="glass fade-in-up hover-lift"
          sx={{
            borderRadius: "var(--border-radius)",
            overflow: "hidden",
            border: "1px solid rgba(15, 23, 42, 0.12)",
            boxShadow: "var(--card-shadow)",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "6px",
              background: "rgba(37, 99, 235, 0.12)",
              borderRadius: "20px 20px 0 0",
            },
          }}
        >
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  background: "#f8fafc",
                  "& th": {
                    color: "#0f172a",
                    fontWeight: "bold",
                    fontSize: "1rem",
                    borderBottom: "none",
                  },
                }}
              >
                <TableCell sx={{ borderRadius: "16px 0 0 0" }}>User</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell sx={{ borderRadius: "0 16px 0 0" }}>Company</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users
                .filter((user) =>
                  `${user.firstName} ${user.lastName}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((user) => (
                  <TableRow
                    key={user.id}
                    hover
                    sx={{
                      cursor: "pointer",
                      transition: "var(--transition)",
                      position: "relative",
                      "&:hover": {
                        backgroundColor: "rgba(37, 99, 235, 0.08) !important",
                        transform: "translateY(-2px)",
                        boxShadow: "0 10px 24px rgba(37, 99, 235, 0.12)",
                      },
                      "& td": {
                        borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
                        color: "rgba(15, 23, 42, 0.92)",
                        fontWeight: "500",
                        position: "relative",
                        zIndex: 1,
                      },
                    }}
                    onClick={() => router.push(`/users/${user.id}`)}
                  >
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Avatar
                          sx={{
                            background: "var(--primary)",
                            width: 50,
                            height: 50,
                            fontSize: "1.2rem",
                            fontWeight: "bold",
                            boxShadow: "0 8px 20px rgba(37, 99, 235, 0.15)",
                            border: "2px solid rgba(15, 23, 42, 0.08)",
                            transition: "var(--transition)",
                          }}
                        >
                          {user.firstName[0]}{user.lastName[0]}
                        </Avatar>
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontSize: "1.1rem",
                            color: "#0f172a",
                          }}
                        >
                          {user.firstName} {user.lastName}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: "0.95rem",
                          color: "#0f172a",
                          fontWeight: "600",
                        }}
                      >
                        {user.email}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={user.gender}
                        size="small"
                        sx={{
                          background: "rgba(37, 99, 235, 0.12)",
                          color: "#0f172a",
                          fontWeight: "bold",
                          textTransform: "capitalize",
                          fontSize: "0.9rem",
                          px: 2,
                          py: 1,
                          borderRadius: "20px",
                          boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                          border: "1px solid rgba(15, 23, 42, 0.08)",
                          transition: "var(--transition)",
                          '&:hover': {
                            transform: "scale(1.03)",
                            boxShadow: "0 6px 16px rgba(15, 23, 42, 0.12)",
                          },
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: "0.95rem",
                          color: "#0f172a",
                          fontWeight: "600",
                        }}
                      >
                        {user.phone}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          fontWeight: "bold",
                          fontSize: "1rem",
                          color: "#0f172a",
                        }}
                      >
                        {user.company?.name}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={{
            mt: 4,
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