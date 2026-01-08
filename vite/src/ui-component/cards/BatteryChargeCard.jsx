import PropTypes from 'prop-types';
import BatteryCharging90Icon from '@mui/icons-material/BatteryCharging90';
import Battery0BarIcon from '@mui/icons-material/Battery0Bar';
import Battery3BarIcon from '@mui/icons-material/Battery3Bar';
import Battery4BarIcon from '@mui/icons-material/Battery4Bar';
import Battery5BarIcon from '@mui/icons-material/Battery5Bar';
import Battery6BarIcon from '@mui/icons-material/Battery6Bar';

// material-ui
import { useTheme, styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TotalIncomeCard from 'ui-component/cards/Skeleton/TotalIncomeCard';
import { withAlpha } from 'utils/colorUtils';

const CardWrapper = styled(MainCard)(({ theme }) => ({
  overflow: 'hidden',
  position: 'relative',
  '&:after': {
    content: '""',
    position: 'absolute',
    width: 210,
    height: 210,
    background: `linear-gradient(210.04deg, ${theme.vars.palette.warning.dark} -50.94%, rgba(144, 202, 249, 0) 83.49%)`,
    borderRadius: '50%',
    top: -30,
    right: -180
  },
  '&:before': {
    content: '""',
    position: 'absolute',
    width: 210,
    height: 210,
    background: `linear-gradient(140.9deg, ${theme.vars.palette.warning.dark} -14.02%, rgba(144, 202, 249, 0) 70.50%)`,
    borderRadius: '50%',
    top: -160,
    right: -130
  }
}));

const getBatteryIcon = (percentage) => {
  if (percentage >= 90) return <BatteryCharging90Icon />;
  if (percentage >= 60) return <Battery6BarIcon />;
  if (percentage >= 50) return <Battery5BarIcon />;
  if (percentage >= 40) return <Battery4BarIcon />;
  if (percentage >= 20) return <Battery3BarIcon />;
  return <Battery0BarIcon />;
};

export default function BatteryCard({ isLoading, percentage = 75 }) {
  const theme = useTheme();
  
  const getBatteryColor = (pct) => {
    if (pct >= 50) return theme.palette.success;
    if (pct >= 20) return theme.palette.warning;
    return theme.palette.error;
  };

  const batteryColor = getBatteryColor(percentage);
  const batteryIcon = getBatteryIcon(percentage);

  return (
    <>
      {isLoading ? (
        <TotalIncomeCard />
      ) : (
        <CardWrapper border={false} content={false}>
          <Box sx={{ p: 2 }}>
            <List sx={{ py: 0 }}>
              <ListItem alignItems="center" disableGutters sx={{ py: 0 }}>
                <ListItemAvatar>
                  <Avatar
                    variant="rounded"
                    sx={{
                      ...theme.typography.largeAvatar,
                      borderRadius: 2,
                      bgcolor: withAlpha(batteryColor.light, 0.25),
                      color: batteryColor.dark
                    }}
                  >
                    {batteryIcon}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  sx={{ py: 0, mt: 0.45, mb: 0.45 }}
                  primary={
                    <Typography variant="h4">
                      {percentage}%
                    </Typography>
                  }
                  secondary={
                    <Typography variant="subtitle2" sx={{ color: 'grey.500', mt: 0.5 }}>
                      Battery Charge
                    </Typography>
                  }
                />
              </ListItem>
            </List>
          </Box>
        </CardWrapper>
      )}
    </>
  );
}

BatteryCard.propTypes = { 
  isLoading: PropTypes.bool, 
  percentage: PropTypes.number 
};
