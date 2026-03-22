import React from 'react';
import { Box, Toolbar, Typography, Button, Avatar } from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { ProductTable } from '../components/productTable';

const TablePage: React.FC = () => {
    const { user, logout } = useAuth();

    return (
        <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Box position="static" sx={{background: "none", border: "none", color: "text.primary"}}>
                <Toolbar sx={{justifyContent: "flex-end"}}>
                    {user && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar src={user.image} sx={{ width: 32, height: 32 }}>
                                {user.firstName?.[0]}
                            </Avatar>
                            <Typography variant="body2">
                                {user.firstName} {user.lastName}
                            </Typography>
                            <Button 
                                color="inherit" 
                                onClick={logout}
                                startIcon={<LogoutIcon />}
                            >
                                Выйти
                            </Button>
                        </Box>
                    )}
                </Toolbar>
            </Box>
            
            <Box sx={{ flex: 1}}>
                <ProductTable />
            </Box>
        </Box>
    );
};

export default TablePage;