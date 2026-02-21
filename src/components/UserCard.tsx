'use client';

import { useRouter } from 'next/navigation';
import {
    Container,
    Card,
    CardContent,
    Typography,
    Grid,
    Divider,
    Avatar,
    Button,
    Box,
} from '@mui/material';
interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    gender: string;
    phone: string;
}
interface UserCardProps {
    user: User;
}

export default function UserCard({ user }: UserCardProps) {
    const router = useRouter();

    return (
        <Container maxWidth="md">
            <Button
                variant="outlined"
                sx={{ mb: 2 }}
                onClick={() => router.push('/users')}
            >
                ← Back to Users
            </Button>

            <Card>
                <CardContent>

                    {/* Header */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar
                            src={user.image}
                            sx={{ width: 80, height: 80 }}
                        />
                        <Box>
                            <Typography variant="h5">
                                {user.firstName} {user.lastName}
                            </Typography>
                            <Typography color="text.secondary">
                                {user.email}
                            </Typography>
                            <Typography color="text.secondary">
                                {user.phone}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Personal Info */}
                    <Typography variant="h6" gutterBottom>
                        Personal Information
                    </Typography>

                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Typography>Gender: {user.gender}</Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography>Age: {user.age}</Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography>Birth Date: {user.birthDate}</Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography>Blood Group: {user.bloodGroup}</Typography>
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    {/* Address */}
                    <Typography variant="h6" gutterBottom>
                        Address
                    </Typography>

                    <Typography>
                        {user.address.address}
                    </Typography>
                    <Typography>
                        {user.address.city}, {user.address.state}
                    </Typography>
                    <Typography>
                        {user.address.postalCode}
                    </Typography>

                    <Divider sx={{ my: 3 }} />

                    {/* Company */}
                    <Typography variant="h6" gutterBottom>
                        Company
                    </Typography>

                    <Typography>{user.company.name}</Typography>
                    <Typography>{user.company.department}</Typography>
                    <Typography>{user.company.title}</Typography>

                </CardContent>
            </Card>
        </Container>
    );
}