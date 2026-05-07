"use client";

import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";

import api from "@/services/api";

import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();

  const { setAuth } = useAuthStore();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {
    try {
      const response = await api.post(
        "/auth/login",
        {
          username,
          password,
        }
      );

      const data = response.data;

      setAuth(data.token, data);

      alert("Login Successful");

      router.push("/dashboard");
    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #1976d2, #42a5f5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        sx={{
          width: 400,
          borderRadius: 4,
          boxShadow: 5,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            mb={3}
          >
            Admin Login
          </Typography>

          <TextField
            fullWidth
            label="Username"
            margin="normal"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
            }}
            onClick={handleLogin}
          >
            Login
          </Button>

          <Button
            fullWidth
            sx={{ mt: 2 }}
            onClick={() => router.push("/")}
          >
            Back to Home
          </Button>

          <Typography
            mt={3}
            textAlign="center"
            color="gray"
          >
            Demo Credentials:
            <br />
            Username: emilys
            <br />
            Password: emilyspass
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}