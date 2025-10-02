import { Box } from '@mui/material'
import React from 'react'

export default function SaleImage() {
  return (
    <Box position={"relative"}>
        <Box   component="img" width={"310px"}   height={"300px"} src='./images/sale.png'  alt='Tv Image' />
        <Box  position={"absolute"} sx={{  top:15, left:15 , zIndex:1,   color: "#fff"  , bgcolor: "#0163d2",  padding:"5px",  borderRadius: "2px"}}  >
            SALE
        </Box>
    </Box>
  )
}
