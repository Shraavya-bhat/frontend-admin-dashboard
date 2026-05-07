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
} from "@mui/material";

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
            Users Management
          </Typography>

          <Box>
            <Button
              color="inherit"
              onClick={() => router.push("/dashboard")}
            >
              Dashboard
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
          mb={3}
          color="black"
        >
          Users List
        </Typography>

        <TextField
          fullWidth
          label="Search Users"
          variant="outlined"
          sx={{
            mb: 3,
            backgroundColor: "white",
          }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#1976d2",
                }}
              >
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Name
                </TableCell>

                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Email
                </TableCell>

                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Gender
                </TableCell>

                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Phone
                </TableCell>

                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Company
                </TableCell>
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
                    }}
                    onClick={() =>
                      router.push(`/users/${user.id}`)
                    }
                  >
                    <TableCell>
                      {user.firstName} {user.lastName}
                    </TableCell>

                    <TableCell>
                      {user.email}
                    </TableCell>

                    <TableCell>
                      {user.gender}
                    </TableCell>

                    <TableCell>
                      {user.phone}
                    </TableCell>

                    <TableCell>
                      {user.company?.name}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          mt={4}
          display="flex"
          justifyContent="center"
        >
          <Pagination
            count={Math.ceil(total / limit)}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
          />
        </Box>
      </Box>
    </Box>
  );
}