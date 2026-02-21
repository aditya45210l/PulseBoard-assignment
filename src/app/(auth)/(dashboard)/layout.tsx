'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import { createTheme } from '@mui/material/styles';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import SearchIcon from '@mui/icons-material/Search';

import { AppProvider, type Navigation } from '@toolpad/core/AppProvider';
import {
    DashboardLayout,
    ThemeSwitcher,
} from '@toolpad/core/DashboardLayout';
import { Account } from '@toolpad/core/Account';


//  Updated Navigation
const NAVIGATION: Navigation = [
    {
        kind: 'header',
        title: 'Management',
    },
    {
        segment: 'users',
        title: 'Users',
        icon: <PeopleIcon />,
    },
    {
        segment: 'products',
        title: 'Products',
        icon: <InventoryIcon />,
    },
];

const theme = createTheme({
    cssVariables: {
        colorSchemeSelector: 'data-toolpad-color-scheme',
    },
    colorSchemes: { light: true, dark: true },
});


//  Custom App Title
function CustomAppTitle() {
    return (
        <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="h6">Admin Dashboard</Typography>
            <Chip size="small" label="DummyJSON" color="info" />
        </Stack>
    );
}


//  Toolbar Search (optional)
function ToolbarActions() {
    return (
        <Stack direction="row" spacing={1} alignItems="center">
            <TextField
                size="small"
                placeholder="Search..."
                InputProps={{
                    endAdornment: (
                        <IconButton size="small">
                            <SearchIcon />
                        </IconButton>
                    ),
                }}
            />
            <ThemeSwitcher />
            <Account />
        </Stack>
    );
}


//  Main Layout Component
export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const nextRouter = useRouter();

    const toolpadRouter = React.useMemo(
        () => ({
            pathname,
            searchParams: new URLSearchParams(),
            navigate: (url: string | URL) => {
                const path = typeof url === "string" ? url : url.toString();
                nextRouter.push(path);
            },
        }),
        [pathname, nextRouter]
    );
    return (
        <AppProvider
            navigation={NAVIGATION}
            router={toolpadRouter}
            theme={theme}
        >
            <DashboardLayout
                slots={{
                    appTitle: CustomAppTitle,
                    toolbarActions: ToolbarActions,
                }}
            >
                <Box sx={{ p: 3 }}>{children}</Box>
            </DashboardLayout>
        </AppProvider>
    );
}