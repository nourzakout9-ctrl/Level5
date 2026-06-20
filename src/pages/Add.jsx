import { Box, Button, styled } from "@mui/material";
import { indigo } from "@mui/material/colors";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import ArrowIcon from "@mui/icons-material/ArrowForward";
import { useState } from "react";
import { useNavigate } from "react-router";
const ColorButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(indigo[500]),
  // @ts-ignore
  backgroundColor: theme.palette.malak.main,
  "&:hover": {
    // @ts-ignore
    backgroundColor: theme.palette.malak.main,
    scale: "0.9",
  },
}));

export default function Add() {
    let navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  return (
    <Box component="form" sx={{ width: "400px" }} autoComplete="off">
      <TextField
      onChange={(eo) => {
        setTitle(eo.target.value)
      }
      }
        label="Title"
        fullWidth={true}
        sx={{ m: 1 }}
        InputProps={{
          startAdornment: <InputAdornment position="start">👉</InputAdornment>,
        }}
        variant="filled"
      />

      <br />

      <TextField
        onChange={(eo) => {
        setPrice(Number(eo.target.value))
      }
      }
        label="price"
        sx={{ m: 1 }}
        fullWidth={true}
        InputProps={{
          startAdornment: <InputAdornment position="start">$</InputAdornment>,
        }}
        variant="filled"
      />
      <ColorButton
        variant="contained"
        onClick={() => {
          fetch("http://localhost:3001/myData", {
            method: "post",
            headers: {
              "Content-Type": "application/json",
            },
              body: JSON.stringify({title, price}),

          }).then(() => {
            navigate("/")
          }
          )
        }}
        sx={{ ml: "300px", mt: "10px" }}
      >
        Submit
        <ArrowIcon />
      </ColorButton>
    </Box>
  );
}