import { Box, Button, styled } from '@mui/material';
import { indigo } from '@mui/material/colors';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import ArrowIcon from '@mui/icons-material/ArrowForward';
const ColorButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(indigo[500]),
  // @ts-ignore
  backgroundColor: theme.palette.malak.main,
  '&:hover': {
    // @ts-ignore
    backgroundColor: theme.palette.malak.main,
    scale: "0.9"
  },
}));

export default function Add() {
  return (
    <Box component="form" sx={{width:"400px"}}>
        <TextField
        label="Title"
         fullWidth={true}
        sx={{ m: 1
          
         }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">👉</InputAdornment>
          ),
        }}
        variant="filled"
      />

      <br />

      <TextField
        label="price"
        sx={{ m: 1 }}
        fullWidth={true}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">$</InputAdornment>
          ),
        }}
        variant="filled"
      />
      <ColorButton variant="contained" sx={{ml:"300px", mt:"10px"}}>Submit<ArrowIcon/></ColorButton>
    </Box>
  )
}