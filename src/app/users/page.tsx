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
              color: "rgba(255, 255, 255, 0.8)",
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
                background: "linear-gradient(135deg, var(--accent), var(--primary))",
                width: 40,
                height: 40,
              }}
            >
              <People />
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
              Users Management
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
              onClick={() => router.push("/dashboard")}
            >
              <Dashboard sx={{ mr: 1 }} />
              Dashboard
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
              background: "linear-gradient(135deg, #fff, #e0e7ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textAlign: "center",
            }}
          >
            Users List
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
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
            label="Search Users"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              maxWidth: "500px",
              mx: "auto",
              display: "block",
              "& .MuiOutlinedInput-root": {
                backgroundColor: "var(--card-bg)",
                backdropFilter: "blur(20px)",
                borderRadius: "25px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "var(--card-shadow)",
                "& fieldset": {
                  border: "none",
                },
                "&:hover": {
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                },
                "&.Mui-focused": {
                  boxShadow: "0 8px 32px rgba(99, 102, 241, 0.2)",
                },
              },
              "& .MuiInputLabel-root": {
                color: "rgba(255, 255, 255, 0.7)",
                "&.Mui-focused": {
                  color: "var(--primary)",
                },
              },
              "& .MuiOutlinedInput-input": {
                color: "white",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <TableContainer
          component={Paper}
          className="glass fade-in-up"
          sx={{
            borderRadius: "var(--border-radius)",
            overflow: "hidden",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "var(--card-shadow)",
          }}
        >
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                  "& th": {
                    color: "white",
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
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        transform: "scale(1.01)",
                      },
                      "& td": {
                        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                        color: "rgba(255, 255, 255, 0.9)",
                      },
                    }}
                    onClick={() => router.push(`/users/${user.id}`)}
                  >
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Avatar
                          sx={{
                            background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                            width: 40,
                            height: 40,
                          }}
                        >
                          {user.firstName[0]}{user.lastName[0]}
                        </Avatar>
                        <Typography sx={{ fontWeight: "bold" }}>
                          {user.firstName} {user.lastName}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontFamily: "monospace" }}>
                        {user.email}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={user.gender}
                        size="small"
                        sx={{
                          background: user.gender === "male"
                            ? "linear-gradient(135deg, var(--primary), var(--primary-dark))"
                            : "linear-gradient(135deg, var(--secondary), var(--accent))",
                          color: "white",
                          fontWeight: "bold",
                          textTransform: "capitalize",
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontFamily: "monospace" }}>
                        {user.phone}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontWeight: "bold" }}>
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
                color: "rgba(255, 255, 255, 0.7)",
                "&.Mui-selected": {
                  background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                  color: "white",
                  "&:hover": {
                    background: "linear-gradient(135deg, var(--primary-dark), var(--primary))",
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