import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import ClearIcon from "@mui/icons-material/Clear";
import { Box } from "@mui/material";
import WishListButton from "./WishListButton";
import IconButton from "@mui/material/IconButton";

export default function WishListTable() {
  const headings = [
    {
      title: [
        "num",
        "delete",
        "img",
        "Product name	",
        "Unit price",
        "Stock status",
        "Cart",
      ],

      rows: [
        {
          icon: (
            <IconButton aria-label="delete">
              <ClearIcon
                sx={{
                  "&:hover": {
                    color: "#0163d2",
                  },
                  color: "#242424",
                }}
              />
            </IconButton>
          ),
          imgSrc: "/images/list1.png",
          imgAlt: "list1",
          productName: "Condimentum posuere consectetur urna	",
          price: "$115.00	",
          Stock: "In Stock	",
          cart: <WishListButton />,
        },
        {
          icon: (
            <IconButton aria-label="delete">
              <ClearIcon
                sx={{
                  "&:hover": {
                    color: "#0163d2",
                  },
                  color: "#242424",
                }}
              />
            </IconButton>
          ),
          imgSrc: "/images/list2.png",
          imgAlt: "list3",
          productName: "Kaoreet lobortis sagittis laoreet	",
          price: "$115.00	",
          Stock: "In Stock	",
          cart: <WishListButton />,
        },
        {
          icon: (
            <IconButton aria-label="delete">
              <ClearIcon
                sx={{
                  "&:hover": {
                    color: "#0163d2",
                  },
                  color: "#242424",
                }}
              />
            </IconButton>
          ),
          imgSrc: "/images/list3.png",
          imgAlt: "list3",
          productName: "Nostrum exercitationem itae ipsum",
          price: "$115.00	",
          Stock: "In Stock	",
          cart: <WishListButton />,
        },
      ],
    },
  ];

  return (
    <TableContainer component={Paper} sx={{ border: "1px solid #e5e5e5" }}>
      <Table
        sx={{
          minWidth: 650,
          "& .MuiTableCell-root": {
            border: "1px solid #e5e5e5",
            textAlign: "center",
            verticalAlign: "middle",
          },
        }}
        size="large"
        aria-label="wishlist table"
      >
        <TableHead>
          <TableRow>
            {headings.map((heading) =>
              heading.title.map((ele, index) => (
                <TableCell
                  key={index}
                  sx={{
                    fontSize: "15px",
                    color: "#242424",
                    fontWeight: "600",
                    textTransform: "capitalize",
                  }}
                >
                  {ele}
                </TableCell>
              ))
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {headings.map((heading) =>
            heading.rows.map((row, index) => (
              <TableRow
                sx={{
                  transition: "ease-in-out .3s",
                  "&:hover": {
                    backgroundColor: "#e5e5e5be",
                    zIndex: -1,
                  },
                }}
                key={index}
              >
                <TableCell component="th" scope="row">
                  {index + 1}
                </TableCell>
                <TableCell component="th" scope="row">
                  {row.icon}
                </TableCell>
                <TableCell>
                  <Box
                    component="img"
                    width={"59px"}
                    height={"58px"}
                    src={row.imgSrc}
                    alt={row.imgAlt}
                  />
                </TableCell>
                <TableCell sx={{ fontWeight: "600", color: "#242424" }}>
                  {row.productName}
                </TableCell>
                <TableCell sx={{ fontWeight: "600", color: "#242424" }}>
                  {row.price}
                </TableCell>
                <TableCell sx={{ fontWeight: "600", color: "#0163d2" }}>
                  {row.Stock}
                </TableCell>
                <TableCell>{row.cart}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
