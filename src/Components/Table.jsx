// Table.jsx
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Button,
} from "@mui/material";
import dayjs from "dayjs";
import { useState } from "react";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import Tooltip from "@mui/material/Tooltip";
import { useNavigate } from "react-router";

const TableComponent = ({
  data,
  totalPriceSum,
  purchasePriceSum,
  segmentSum,
  profitSum,
}) => {
  const [page, setPage] = useState(0); // Current page
  const [rowsPerPage, setRowsPerPage] = useState(10); // Rows per page

  const navigate = useNavigate();

  const handleIconClick = (id) => {
    navigate(`/getuser/${id}`); // Navigate to /getuser route
  };

  const handleLedgerClick = () => {
    navigate("/ledger");
  };

  const handlePaymentClick = () => {
    navigate("/payment");
  };

  const cellStyle = {
    borderRight: "1px solid #ddd",
    fontWeight: "bold",
  };

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page when rows per page changes
  };

  const displayedRows = data.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Ensure totalPriceSum and purchasePriceSum are numbers
  const totalPrice = Number(totalPriceSum) || 0;
  const purchasePrice = Number(purchasePriceSum) || 0;
  const segment = Number(segmentSum) || 0;
  const profit = Number(profitSum) || 0;

  return (
    <TableContainer component={Paper}>
      {/* <Button>Ledger</Button>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          // padding: "10px",
        }}
      /> */}
      {/* Flex container for button and pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between", // Aligns the children with space between them
          alignItems: "center", // Vertically centers the content
          padding: "10px", // Adds padding
        }}
      >
        {/* Buttons on the left */}
        <div style={{ display: "flex", gap: "10px" }}>
          <Button
            sx={{
              color: "white",
              background: "#1f75d1",
              "&:hover": { background: "#155a9c" },
            }}
            onClick={handleLedgerClick}
          >
            Ledger
          </Button>
          {/* <Button
            sx={{
              color: "white",
              background: "#1f75d1",
              "&:hover": { background: "#155a9c" },
            }}
            onClick={handlePaymentClick}
          >
            Payment
          </Button> */}
        </div>

        {/* Pagination on the right */}
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component="div"
          count={data.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            display: "flex",
            justifyContent: "flex-end", // Aligns pagination to the right
          }}
        />
      </div>

      <Table>
        <TableHead sx={{ backgroundColor: "rgba(11, 11, 234, 0.2)" }}>
          <TableRow>
            <TableCell sx={cellStyle}>S. No.</TableCell>
            <TableCell sx={cellStyle}>Age</TableCell>
            <TableCell sx={cellStyle}>Flight</TableCell>
            <TableCell sx={cellStyle}>PNR</TableCell>
            <TableCell sx={cellStyle}>Ticket Number</TableCell>
            <TableCell sx={cellStyle}>Airlines</TableCell>
            <TableCell sx={cellStyle}>Passenger Name</TableCell>
            <TableCell sx={cellStyle}>Phone Number</TableCell>
            <TableCell sx={cellStyle}>Sector</TableCell>
            <TableCell sx={cellStyle}>Departure Date</TableCell>
            <TableCell sx={cellStyle}>Return Date</TableCell>
            <TableCell sx={cellStyle}>Selling Price</TableCell>
            <TableCell sx={cellStyle}>Total Selling Price</TableCell>
            <TableCell sx={cellStyle}>Reference By</TableCell>
            <TableCell sx={cellStyle}>Vendor</TableCell>
            <TableCell sx={cellStyle}>Segment</TableCell>
            <TableCell sx={cellStyle}>Base Fare</TableCell>
            <TableCell sx={cellStyle}>Tax</TableCell>
            <TableCell sx={cellStyle}>Discount</TableCell>
            <TableCell sx={cellStyle}>Purchase Price</TableCell>
            <TableCell sx={cellStyle}>Profit</TableCell>
            <TableCell sx={cellStyle}>GDS</TableCell>
            <TableCell sx={cellStyle}>GDS PNR</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {displayedRows.map((item, index) => (
            <TableRow
              key={index}
              sx={{
                backgroundColor:
                  index % 2 === 0 ? "rgba(240, 240, 240, 1)" : "white",
              }}
            >
              <TableCell
                sx={{
                  borderRight: "1px solid #ddd",
                  fontWeight: "bold",
                  // display: "flex",
                  // alignItems: "center",
                  position: "relative", // Position for better control over the icon
                  paddingLeft: "40px", // Add padding to leave space for the icon
                }}
              >
                <Tooltip title={`Details for row ${index + 1}`} arrow>
                  <InfoOutlined
                    sx={{
                      color: "#1976d2", // Icon color (optional)
                      cursor: "pointer", // Makes the icon look clickable
                      position: "absolute", // Position the icon at the start of the cell
                      left: "8px", // Add some spacing from the cell's left edge
                      top: "50%", // Center vertically
                      transform: "translateY(-50%)", // Adjust for vertical centering
                    }}
                    onClick={() => handleIconClick(item._id)} // Pass `item._id` dynamically
                  />
                </Tooltip>
                {page * rowsPerPage + index + 1}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.age}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.flight}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.pnr}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.ticketNumber}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.airlines}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.paxName}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.phoneNumber}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.sector}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.departureDate
                  ? dayjs(item.departureDate).format("MM/DD/YYYY")
                  : ""}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.returnDate
                  ? dayjs(item.returnDate).format("MM/DD/YYYY")
                  : ""}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.sellingPrice}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.totalPrice}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.referenceBy}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.vendor}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.segment}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.baseFare}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.tax}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.discount}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.purchasePrice}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.profit}
              </TableCell>
              <TableCell sx={{ borderRight: "1px solid #ddd" }}>
                {item.gds}
              </TableCell>
              <TableCell>{item.gdsPnr}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* Display totals always, both initially and when filtered */}
      <Table>
        <TableBody>
          <TableRow>
            <TableCell colSpan={10} sx={{ textAlign: "right" }}>
              <strong>Total Selling Price:</strong> {totalPrice.toFixed(2)}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell colSpan={10} sx={{ textAlign: "right" }}>
              <strong>Total Purchase Price:</strong> {purchasePrice.toFixed(2)}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell colSpan={10} sx={{ textAlign: "right" }}>
              <strong>Total Profit Price:</strong> {profit.toFixed(2)}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell colSpan={10} sx={{ textAlign: "right" }}>
              <strong>Total Segment:</strong> {segment}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TableComponent;
