"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";

import { useParams, useRouter } from "next/navigation";

import api from "@/services/api";

export default function SingleUserPage() {
  const params = useParams();

  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(
          `/users/${params.id}`
        );

        setUser(response.data);

        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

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
        p: 4,
      }}
    >
      <Button
        variant="contained"
        sx={{ mb: 3 }}
        onClick={() => router.push("/users")}
      >
        Back to Users
      </Button>

      <Card
        sx={{
          maxWidth: 600,
          margin: "auto",
          borderRadius: 3,
        }}
      >
        <CardContent>
          <Typography variant="h4" mb={2}>
            {user.firstName} {user.lastName}
          </Typography>

          <Typography mb={1}>
            <strong>Email:</strong> {user.email}
          </Typography>

          <Typography mb={1}>
            <strong>Phone:</strong> {user.phone}
          </Typography>

          <Typography mb={1}>
            <strong>Gender:</strong> {user.gender}
          </Typography>

          <Typography mb={1}>
            <strong>Age:</strong> {user.age}
          </Typography>

          <Typography mb={1}>
            <strong>Company:</strong>{" "}
            {user.company?.name}
          </Typography>

          <Typography mb={1}>
            <strong>Address:</strong>{" "}
            {user.address?.address}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}