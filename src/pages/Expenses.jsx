import { Box, IconButton, Paper, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect } from "react";
import { useState } from "react";
export default function Expenses() {
  let amount = 0;
  const deleteFun = (item) => {
          fetch(`http://localhost:3001/myData/${item.id}`,{ method: "DELETE"})
          const newArr = myData.filter((myObject) => {
            return myObject.id !== item.id
          }
          )
          setMyData(newArr)
        }


  const [myData, setMyData] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3001/myData")
.then((response) => response.json())
.then((data) => setMyData(data));
  }, []) 
  return (
    <Box>
      {myData.map((item) => {
        amount += item.price;
        return(
      <Paper key={item.id}
        sx={{
          width: "350px",
          display: "flex",
          justifyContent: "space-between",
          mt: "25px",
          pb: "10px",
          pt: "10px",
          pl: "10px",
          position: "relative",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            ml: "15px",
            fontSize: "20px",
          }}
        >
          {item.title}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            mr: "35px",
            fontSize: "20px",
            fontWeight: "600",
            opacity: "0.7",
          }}
        >
          {item.price}$
        </Typography>
        <IconButton sx={{ position: "absolute", top: "0", right: "0" }}
        onClick={() => deleteFun(item)
        
        }>
          <CloseIcon />
        </IconButton>
      </Paper>
        )
      }
      )}
      <Typography variant="h6" sx={{mt:"40px", width:"100%" , textAlign:"center"}}>
        You Spend ${amount}</Typography>


    </Box>
  );
}