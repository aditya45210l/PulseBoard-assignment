'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Container,
    Typography,
    Box,
    TextField,
    Button,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Rating,
    Pagination,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";

import { useProductStore } from "@/lib/store/useProductStore";

export default function ProductsPage() {
    const router = useRouter();
    const {
        products,
        total,
        loading,
        fetchProducts,
        searchProducts,
        filterByCategory,
    } = useProductStore();

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const limit = 10;

    useEffect(() => {
        const skip = (page - 1) * limit;
        fetchProducts(limit, skip);
    }, [page, fetchProducts]);

    const handleSearch = () => {
        if (search.trim()) {
            searchProducts(search);
        }
    };

    const handleCategoryChange = (value: string) => {
        setCategory(value);
        filterByCategory(value);
    };

    return (
        <Container>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Products
            </Typography>

            {/* Search + Filter */}
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <TextField
                    size="small"
                    label="Search Products"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Button variant="contained" onClick={handleSearch}>
                    Search
                </Button>

                <FormControl size="small" sx={{ minWidth: 150 }}>
                    <InputLabel>Category</InputLabel>
                    <Select
                        value={category}
                        label="Category"
                        onChange={(e) =>
                            handleCategoryChange(e.target.value)
                        }
                    >
                        <MenuItem value="smartphones">Smartphones</MenuItem>
                        <MenuItem value="laptops">Laptops</MenuItem>
                        <MenuItem value="fragrances">Fragrances</MenuItem>
                        <MenuItem value="skincare">Skincare</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {loading ? (
                <CircularProgress />
            ) : (
                <>
                    <Grid container spacing={3}>
                        {products.map((product) => (
                            <Grid item xs={12} sm={6} md={4} key={product.id}>
                                <Card>
                                    <CardMedia
                                        component="img"
                                        height="200"
                                        image={product.thumbnail}
                                        alt={product.title}
                                    />
                                    <CardContent>
                                        <Typography variant="h6">
                                            {product.title}
                                        </Typography>
                                        <Typography color="text.secondary">
                                            ${product.price}
                                        </Typography>
                                        <Rating value={product.rating} readOnly />
                                        <Button
                                            fullWidth
                                            sx={{ mt: 1 }}
                                            variant="outlined"
                                            onClick={() =>
                                                router.push(`/products/${product.id}`)
                                            }
                                        >
                                            View
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
                        <Pagination
                            count={Math.ceil(total / limit)}
                            page={page}
                            onChange={(_, value) => setPage(value)}
                        />
                    </Box>
                </>
            )}
        </Container>
    );
}