"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
  CardMedia,
} from "@mui/material";

import { useParams, useRouter } from "next/navigation";

import api from "@/services/api";

export default function SingleProductPage() {
  const params = useParams();

  const router = useRouter();

  const [product, setProduct] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(
          `/products/${params.id}`
        );

        setProduct(response.data);

        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchProduct();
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
        onClick={() =>
          router.push("/products")
        }
      >
        Back to Products
      </Button>

      <Card
        sx={{
          maxWidth: 700,
          margin: "auto",
          borderRadius: 3,
        }}
      >
        <Box
  sx={{
    display: "flex",
    gap: 2,
    overflowX: "auto",
    p: 2,
  }}
>
  {product.images?.map(
    (image: string, index: number) => (
      <CardMedia
        key={index}
        component="img"
        image={image}
        alt={product.title}
        sx={{
          width: 250,
          borderRadius: 2,
        }}
      />
    )
  )}
</Box>

        <CardContent>
          <Typography
            variant="h4"
            fontWeight="bold"
            mb={2}
          >
            {product.title}
          </Typography>

          <Typography
            color="text.secondary"
            mb={2}
          >
            {product.description}
          </Typography>

          <Typography mb={1}>
            <strong>Category:</strong>{" "}
            {product.category}
          </Typography>

          <Typography mb={1}>
            <strong>Brand:</strong>{" "}
            {product.brand}
          </Typography>

          <Typography mb={1}>
            <strong>Stock:</strong>{" "}
            {product.stock}
          </Typography>

          <Typography
            variant="h5"
            color="primary"
            mt={2}
          >
            ${product.price}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}