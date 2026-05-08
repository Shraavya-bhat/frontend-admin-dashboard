"use client";

import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Avatar,
} from "@mui/material";

import { Visibility, VisibilityOff, Person, Lock } from "@mui/icons-material";

import { useRouter } from "next/navigation";

import api from "@/services/api";

import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();

  const { setAuth } = useAuthStore();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      const data = response.data;

      setAuth(data.token, data);

      alert("Login Successful");

      router.push("/dashboard");
    } catch (error) {
      alert("Invalid Credentials");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "var(--background)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        px: 2,
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 15% 25%, rgba(15, 23, 42, 0.06), transparent 18%), radial-gradient(circle at 85% 80%, rgba(15, 23, 42, 0.04), transparent 18%)",
          pointerEvents: "none",
        },
      }}
    >
      <Card
        className="glass fade-in-up"
        sx={{
          width: { xs: "100%", sm: 460 },
          maxWidth: 480,
          borderRadius: "var(--border-radius)",
          boxShadow: "var(--card-shadow)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 120,
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(248, 250, 252, 0.96))",
            zIndex: 0,
          }}
        />
        <CardContent sx={{ position: "relative", zIndex: 1, p: { xs: 4, sm: 5 }, pt: 8 }}>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Avatar
              sx={{
                width: 88,
                height: 88,
                mx: "auto",
                mb: 3,
                background: "var(--primary)",
                boxShadow: "0 16px 40px rgba(37, 99, 235, 0.12)",
              }}
            >
              <Lock sx={{ color: "white" }} />
            </Avatar>
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                mb: 1,
                color: "var(--foreground)",
              }}
            >
              Admin Login
            </Typography>
            <Typography sx={{ color: "rgba(15, 23, 42, 0.76)", fontSize: "1rem" }}>
              Sign in to access your dashboard
            </Typography>
          </Box>

          <TextField
            variant="outlined"
            fullWidth
            label="Username"
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                borderRadius: "16px",
                border: "1px solid rgba(148, 163, 184, 0.35)",
                boxShadow: "0 8px 20px rgba(15, 23, 42, 0.05)",
                "& fieldset": {
                  borderColor: "rgba(148, 163, 184, 0.35)",
                },
                "&:hover fieldset": {
                  borderColor: "rgba(37, 99, 235, 0.45)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "var(--secondary)",
                },
              },
              "& .MuiInputLabel-root": {
                color: "rgba(15, 23, 42, 0.7)",
                fontWeight: 600,
                "&.Mui-focused": {
                  color: "var(--secondary)",
                },
              },
              "& .MuiOutlinedInput-input": {
                color: "#0f172a",
                fontWeight: 500,
              },
            }}
            startAdornment={
              <InputAdornment position="start">
                <Person sx={{ color: "rgba(15, 23, 42, 0.7)" }} />
              </InputAdornment>
            }
          />

          <TextField
            variant="outlined"
            fullWidth
            label="Password"
            type={showPassword ? "text" : "password"}
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                borderRadius: "16px",
                border: "1px solid rgba(148, 163, 184, 0.35)",
                boxShadow: "0 8px 20px rgba(15, 23, 42, 0.05)",
                "& fieldset": {
                  borderColor: "rgba(148, 163, 184, 0.35)",
                },
                "&:hover fieldset": {
                  borderColor: "rgba(37, 99, 235, 0.45)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "var(--secondary)",
                },
              },
              "& .MuiInputLabel-root": {
                color: "rgba(15, 23, 42, 0.7)",
                fontWeight: 600,
                "&.Mui-focused": {
                  color: "var(--secondary)",
                },
              },
              "& .MuiOutlinedInput-input": {
                color: "#0f172a",
                fontWeight: 500,
              },
            }}
            startAdornment={
              <InputAdornment position="start">
                <Lock sx={{ color: "rgba(15, 23, 42, 0.7)" }} />
              </InputAdornment>
            }
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  sx={{ color: "rgba(15, 23, 42, 0.7)" }}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: "25px",
              fontWeight: "bold",
              textTransform: "none",
              backgroundColor: "var(--primary)",
              color: "white",
              '&:hover': {
                backgroundColor: '#1d4ed8',
              },
            }}
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? "Signing In..." : "Login"}
          </Button>

          <Button
            fullWidth
            variant="text"
            sx={{
              mt: 2,
              borderRadius: "25px",
              color: "rgba(15, 23, 42, 0.8)",
              textTransform: "none",
              '&:hover': {
                backgroundColor: 'rgba(15, 23, 42, 0.05)',
              },
            }}
            onClick={() => router.push("/")}
          >
            Back to Home
          </Button>

          <Box
            sx={{
              mt: 4,
              p: 3,
              borderRadius: "18px",
              backgroundColor: "rgba(15, 23, 42, 0.04)",
              border: "1px solid rgba(15, 23, 42, 0.08)",
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: "rgba(15, 23, 42, 0.9)",
                fontWeight: "bold",
                mb: 1,
              }}
            >
              Demo Credentials:
            </Typography>
            <Typography sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" }}>
              Username: <strong>emilys</strong>
              <br />
              Password: <strong>emilyspass</strong>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}