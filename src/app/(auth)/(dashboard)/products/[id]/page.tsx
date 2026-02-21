'use client';

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
    Container,
    Grid,
    Typography,
    Box,
    Button,
    Rating,
    Chip,
    CircularProgress,
    Card,
    CardMedia,
} from "@mui/material";

interface Product {
    id: number;
    title: string;
    price: number;
    rating: number;
    description: string;
    category: string;
    thumbnail: string;
    stock: number;
}

export default function ProductDetailPage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProduct() {
            const res = await fetch(
                `https://dummyjson.com/products/${id}`
            );
            const data = await res.json();
            setProduct(data);
            setLoading(false);
        }

        fetchProduct();
    }, [id]);

    if (loading) return <CircularProgress />;

    if (!product) return <Typography>Product not found</Typography>;

    return (
        <Container maxWidth="lg">
            <Button
                variant="outlined"
                sx={{ mb: 3 }}
                onClick={() => router.push("/products")}
            >
                ← Back to Products
            </Button>

            <Card sx={{ p: 3 }}>
                <Grid container spacing={4}>

                    {/* Product Image */}
                    <Grid item xs={12} md={6}>
                        <CardMedia
                            component="img"
                            image={product.thumbnail}
                            alt={product.title}
                            sx={{
                                borderRadius: 2,
                                objectFit: "contain",
                                maxHeight: 400,
                            }}
                        />
                    </Grid>

                    {/* Product Details */}
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" gutterBottom>
                            {product.title}
                        </Typography>

                        <Chip
                            label={product.category}
                            color="primary"
                            sx={{ mb: 2 }}
                        />

                        <Box sx={{ mb: 2 }}>
                            <Rating value={product.rating} precision={0.5} readOnly />
                        </Box>

                        <Typography variant="h5" color="success.main" sx={{ mb: 2 }}>
                            ${product.price}
                        </Typography>

                        <Typography variant="body1" sx={{ mb: 2 }}>
                            {product.description}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Stock: {product.stock}
                        </Typography>
                    </Grid>

                </Grid>
            </Card>
        </Container>
    );
}