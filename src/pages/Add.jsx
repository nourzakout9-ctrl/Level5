import { Box } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
export default function Add() {
  return (
    <Box component="form" className='border' sx={{width:"400px"}}>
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
    </Box>
  )
}