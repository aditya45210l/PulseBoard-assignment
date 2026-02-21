'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Pagination,
    TextField,
    Box,
    CircularProgress,
    Typography,
} from "@mui/material";

import { useUserStore } from "@/lib/store/userStore";

export default function UsersTable() {
    const router = useRouter();
    const { users, total, loading, fetchUsers, searchUsers } = useUserStore();

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    const limit = 6;

    useEffect(() => {
        const skip = (page - 1) * limit;
        fetchUsers(limit, skip);
    }, [page, fetchUsers]);

    const handleSearch = () => {
        if (search.trim()) {
            searchUsers(search);
        } else {
            fetchUsers(limit, 0);
        }
    };

    return (
        <Box >
            {/* <Typography variant="h5" sx={{ mb: 2 }}>
                Users
            </Typography> */}

            <Box sx={{ mb: 2, display: "flex", gap: 2 }}>
                <TextField
                    size="small"
                    label="Search Users"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Button variant="contained" onClick={handleSearch}>
                    Search
                </Button>
            </Box>

            {loading ? (
                <div className="flex items-center justify-center h-full">
                    <CircularProgress />
                </div>
            ) : (
                <>
                    <TableContainer component={Paper} className="max-h-full">
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Name</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Gender</TableCell>
                                    <TableCell>Phone</TableCell>
                                    <TableCell>Company</TableCell>
                                    <TableCell align="right">Action</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {users.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell>
                                            {user.firstName} {user.lastName}
                                        </TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.gender}</TableCell>
                                        <TableCell>{user.phone}</TableCell>
                                        <TableCell>{user.company?.name}</TableCell>
                                        <TableCell align="right">
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                onClick={() => router.push(`/users/${user.id}`)}
                                            >
                                                View
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
                        <Pagination
                            count={Math.ceil(total / limit)}
                            page={page}
                            onChange={(_, value) => setPage(value)}
                        />
                    </Box>
                </>
            )}
        </Box>
    );
}