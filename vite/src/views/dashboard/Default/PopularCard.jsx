import PropTypes from 'prop-types';
import React from 'react';

// material-ui
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import SkeletonPopularCard from 'ui-component/cards/Skeleton/PopularCard';
import { gridSpacing } from 'store/constant';
import NextMaintenanceCard from './NextMaintenanceCard';

// assets
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';
import EngineeringIcon from '@mui/icons-material/Engineering';
import ComputerIcon from '@mui/icons-material/Computer';

export default function PopularCard({ isLoading }) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      {isLoading ? (
        <SkeletonPopularCard />
      ) : (
        <MainCard content={false}>
          <CardContent>
            <Stack sx={{ gap: gridSpacing }}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h4">Maintenances</Typography>
                <IconButton size="small" sx={{ mt: -0.625 }}>
                  <MoreHorizOutlinedIcon
                    fontSize="small"
                    sx={{ cursor: 'pointer' }}
                    aria-controls="menu-popular-card"
                    aria-haspopup="true"
                    onClick={handleClick}
                  />
                </IconButton>
              </Stack>
              <Menu
                id="menu-popular-card"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
                variant="selectedMenu"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <MenuItem onClick={handleClose}> Today</MenuItem>
                <MenuItem onClick={handleClose}> This Month</MenuItem>
                <MenuItem onClick={handleClose}> This Year </MenuItem>
              </Menu>

              <NextMaintenanceCard />
              <Box>
                <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                    Software Update
                  </Typography>
                  <Stack direction="row" sx={{ alignItems: 'center' }}>
                    <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                      2025 Dec, 21
                    </Typography>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '5px',
                        bgcolor: 'success.light',
                        color: 'success.dark',
                        ml: 2
                      }}
                    >
                      <ComputerIcon fontSize="small" color="inherit" />
                    </Avatar>
                  </Stack>
                </Stack>
                <Typography variant="subtitle2" sx={{ color: 'success.dark' }}>
                  Completed
                </Typography>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                    Routine Maintenance
                  </Typography>
                  <Stack direction="row" sx={{ alignItems: 'center' }}>
                    <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                      2025 July
                    </Typography>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '5px',
                        bgcolor: 'orange.light',
                        color: 'orange.dark',
                        marginLeft: 1.875
                      }}
                    >
                      <EngineeringIcon fontSize="small" color="inherit" />
                    </Avatar>
                  </Stack>
                </Stack>
                <Typography variant="subtitle2" sx={{ color: 'orange.dark' }}>
                  Not Completed
                </Typography>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                    Main Maintenance
                  </Typography>
                  <Stack direction="row" sx={{ alignItems: 'center' }}>
                    <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                      2025 Jan, 12
                    </Typography>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '5px',
                        bgcolor: 'success.light',
                        color: 'success.dark',
                        ml: 2
                      }}
                    >
                      <EngineeringIcon fontSize="small" color="inherit" />
                    </Avatar>
                  </Stack>
                </Stack>
                <Typography variant="subtitle2" sx={{ color: 'success.dark' }}>
                  Completed
                </Typography>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                    Captor Replacement
                  </Typography>
                  <Stack direction="row" sx={{ alignItems: 'center' }}>
                    <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                      2024 Jun, 21
                    </Typography>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '5px',
                        bgcolor: 'success.light',
                        color: 'success.dark',
                        ml: 2
                      }}
                    >
                      <EngineeringIcon fontSize="small" color="inherit" />
                    </Avatar>
                  </Stack>
                </Stack>
                <Typography variant="subtitle2" sx={{ color: 'success.dark' }}>
                  Completed
                </Typography>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                    Routine Maintenance
                  </Typography>
                  <Stack direction="row" sx={{ alignItems: 'center' }}>
                    <Typography variant="subtitle1" sx={{ color: 'inherit' }}>
                      2024 Jan, 16
                    </Typography>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '5px',
                        bgcolor: 'success.light',
                        color: 'success.dark',
                        ml: 2
                      }}
                    >
                      <EngineeringIcon fontSize="small" color="inherit" />
                    </Avatar>
                  </Stack>
                </Stack>
                <Typography variant="subtitle2" sx={{ color: 'success.dark' }}>
                  Completed
                </Typography>
              </Box>
            </Stack>
          </CardContent>
          <CardActions sx={{ p: 1.25, pt: 0, justifyContent: 'center' }}>
            <Button size="small" disableElevation>
              View All
              <ChevronRightOutlinedIcon />
            </Button>
          </CardActions>
        </MainCard>
      )}
    </>
  );
}

PopularCard.propTypes = { isLoading: PropTypes.bool };
