import { useEffect, useState } from "react";
import {
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  MenuItem,
  IconButton,
  Typography,
  Button,
  Box,
  Collapse,
  List,
  ListItem,
  ListItemText,
  Menu,
  Badge,
  ListSubheader,
} from "@mui/material";
import axios from "axios";
import dayjs from "dayjs";
import { ExpandLess, ExpandMore, InfoOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router";
import NotificationsIcon from "@mui/icons-material/Notifications";

const referenceOptions = {
  Travel: [
    { value: "asianlumbini", label: "Asian Lumbini" },
    { value: "globalrising", label: "Global Rising" },
    { value: "travellerskingdom", label: "Travellers Kingdom" },
    { value: "traveltrust", label: "Travel Trust" },
    { value: "aadhiyogi", label: "Aadhiyogi Express" },
    { value: "society", label: "Society" },
    { value: "proficient", label: "Proficient" },
    { value: "deligent", label: "Deligent" },
    { value: "aim", label: "Aim" },
    { value: "whitetiger", label: "White Tiger" },
  ],
  Consultancy: [
    { value: "threestar", label: "Three Star" },
    { value: "skyline", label: "Skyline" },
    { value: "kyoudai", label: "Kyoudai (DB dai)" },

    { value: "pioneernepal", label: "Pioneer (Shaya-Nepal)" },
    { value: "pioneerjapan", label: "Pioneer (Japan)" },
    { value: "quantum", label: "Quantum" },
    { value: "krypton", label: "Krypton" },
    { value: "susuki", label: "Susuki" },
    { value: "reunion", label: "Reunion" },
    { value: "geneliberty", label: "Gene Liberty" },
    { value: "kotodoma", label: "Kotodoma" },
    { value: "dumre", label: "Dumre" },
    { value: "banepa", label: "Banepa (Prakash stha)" },
  ],
  Corporate: [
    { value: "securitypal", label: "Security Pal" },
    { value: "centerfaragro", label: "Center Far Agro Ecology (CAED)" },
    { value: "bisauni", label: "Bisauni" },
    { value: "dipakkharek", label: "Deepak Kharel" },
    { value: "binayadhakal", label: "Binaya Dhakal" },
    { value: "sagundeshmaru", label: "Sagun Deshmaru" },
    { value: "sureshupadhyaya", label: "Suresh Upadhyaya" },
    { value: "manulahkg", label: "Manula (HKG dd)" },
    { value: "dineshdhakal", label: "Dinesh Dhakal" },
    { value: "dineshhamal", label: "Dinesh Hamal" },
    { value: "yubarajtimalsina", label: "Yubaraj Timalsina" },
    { value: "kamalsapkota", label: "Kamal Sapkota" },
    { value: "narayanghimire", label: "Narayan Ghimire" },
    { value: "meenachhetri", label: "Meena Chettri" },
    { value: "mohanghimire", label: "Mohan Ghimire" },
    { value: "naasa", label: "NAASA" },
    { value: "bigplus", label: "Big Plus" },
    { value: "sagardistrillery", label: "Sagar Distrillery" },
    { value: "mahalaxmivehicle", label: "Maha Laxmi Vehicle" },
  ],
  OfficeStaff: [
    { value: "bibekkhadka", label: "Bibek Khadka" },
    { value: "nimeshsitaula", label: "Nimesh Sitaula" },
    { value: "kripeshghimire", label: "Kripesh Ghimire" },
  ],
  Individual: [{ value: "individual", label: "Individual" }],
};

const Ledger = () => {
  const [data, setData] = useState([]); // State to store all user data
  const [filteredData, setFilteredData] = useState([]); // State to store filtered data
  const [paymentData, setPaymentData] = useState([]); // State to store payment data
  const [filterReferenceBy, setFilterReferenceBy] = useState(""); // State to store the filter value
  const [expanded, setExpanded] = useState(false);
  const [totals, setTotals] = useState({
    totalSellingPrice: 0,
    totalReceivedAmount: 0,
    totalBalanceAmount: 0,
  });
  const [users, setUsers] = useState([]);
  const [referenceBy, setReferenceBy] = useState("");
  const [receivedAmount, setReceivedAmount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [ticketNumber, setTicketNumber] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorEl1, setAnchorEl1] = useState(null);

  const [expandedTicket, setExpandedTicket] = useState(null);
  const [category, setCategory] = useState("");
  const [category1, setCategory1] = useState("");

  // Fetch users when the component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://api.tapobhumitechno.com/user/get-users"
        );
        const fetchedUsers = response.data.data;

        // Remove duplicate users based on referenceBy
        const uniqueUsers = Array.from(
          new Map(fetchedUsers.map((user) => [user.referenceBy, user])).values()
        );

        setUsers(uniqueUsers);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  // Update totals whenever the filteredData changes
  useEffect(() => {
    let totalSellingPrice = 0;
    let totalReceivedAmount = 0;

    filteredData.forEach((item) => {
      if (item.type === "user") {
        totalSellingPrice += item.sellingPrice || 0;
      }
      totalReceivedAmount += item.receivedAmount || 0;
    });

    const totalBalanceAmount = totalSellingPrice - totalReceivedAmount;

    setTotals({
      totalSellingPrice,
      totalReceivedAmount,
      totalBalanceAmount,
    });
  }, [filteredData]);

  // Fetch data from the backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://api.tapobhumitechno.com/user/get-users"
        ); // Your backend route
        setData(response.data.data); // Set the data from the backend
        setFilteredData(response.data.data); // Initially, set filtered data as all data
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Fetch payment data from the backend
  useEffect(() => {
    const fetchPaymentData = async () => {
      try {
        const response = await axios.get(
          "https://api.tapobhumitechno.com/payment/get-payments" // Add your endpoint for fetching payments
        );
        // console.log(response.data.data);
        setPaymentData(response.data.data); // Set the payment data

        // console.log(response.data.data);
      } catch (error) {
        console.error("Error fetching payment data:", error);
      }
    };

    fetchPaymentData();
  }, []);

  // Filter the data when filterReferenceBy changes
  useEffect(() => {
    // Filter user data by reference
    const filteredUserData = data.filter((item) =>
      item.referenceBy.toLowerCase().includes(filterReferenceBy.toLowerCase())
    );

    // Filter payment data by reference
    const filteredPaymentData = paymentData.filter((payment) => {
      const referenceBy =
        payment.referenceBy.referenceBy && payment.referenceBy.referenceBy
          ? payment.referenceBy.referenceBy.toLowerCase()
          : "";
      return referenceBy.includes(filterReferenceBy.toLowerCase());
    });

    // Combine filtered user data and filtered payment data
    const combinedData = [
      ...filteredUserData.map((item) => ({ ...item, type: "user" })),
      ...filteredPaymentData.map((payment) => ({
        ...payment,
        type: "payment",
      })),
    ];

    // Sort combined data by issueDate for users and paymentDate for payments
    const sortedData = combinedData.sort((a, b) => {
      const dateA =
        a.type === "user" ? dayjs(a.createdAt) : dayjs(a.paymentDate);
      const dateB =
        b.type === "user" ? dayjs(b.createdAt) : dayjs(b.paymentDate);
      return dateA.isBefore(dateB) ? -1 : 1;
    });
    setFilteredData(sortedData);
  }, [filterReferenceBy, data, paymentData]); // Apply filtering whenever filterReferenceBy, data, or paymentData changes

  // Handle filter input change
  const handleFilterChange = (event) => {
    setFilterReferenceBy(event.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://api.tapobhumitechno.com/payment/add-payment",
        {
          paymentDate,
          receivedAmount: Number(receivedAmount),
          remarks,
          referenceBy: referenceBy.id || referenceBy, // Ensure we send ID if available
          ticketNumber: referenceBy.type === "individual" ? ticketNumber : "",
        }
      );

      if (response.status === 201) {
        alert(response.data.message);

        const { newPayment, matchedPayments } = response.data;

        if (!newPayment) {
          console.error("Error: newPayment is undefined", response.data);
          return;
        }

        // ✅ Update the state correctly (preserve previous payments)
        setPaymentData((prev) => {
          const updatedPayments = [...matchedPayments, newPayment];
          return updatedPayments;
        });

        // Clear form fields after successful submission
        setReferenceBy("");
        setReceivedAmount("");
        setRemarks("");
        setPaymentDate("");
        setTicketNumber("");
      }
    } catch (error) {
      console.error("Error submitting payment:", error.response?.data || error);
    }
  };

  const toggleExpand = () => setExpanded(!expanded);

  // Open/Close Notification Menu
  const handleNotificationClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setAnchorEl(null);
  };

  // Generate Notifications Based on Conditions
  useEffect(() => {
    if (!filteredData || filteredData.length === 0) return;

    const generateNotifications = () => {
      let newNotifications = [];

      if (filterReferenceBy === "individual") {
        // Check for payments due within 7 days of departure
        const today = dayjs();
        filteredData.forEach((user) => {
          if (user.type === "user") {
            const departureDate = dayjs(user.departureDate);
            const daysLeft = departureDate.diff(today, "day");

            if (daysLeft <= 7) {
              // Calculate total received amount
              const totalReceived = paymentData
                .filter((payment) => payment.ticketNumber === user.ticketNumber)
                .reduce((total, payment) => total + payment.receivedAmount, 0);

              const remainingBalance = user.sellingPrice - totalReceived;

              if (remainingBalance > 0) {
                newNotifications.push(
                  `⚠️ Payment pending for ${user.paxName} (Ticket: ${user.ticketNumber}). Departure in ${daysLeft} days. Balance: ${remainingBalance}`
                );
              }
            }
          }
        });
      } else {
        // Check if selling price is above 500,000

        // Calculate total selling price for all users
        const totalSellingPrice = filteredData
          .filter((user) => user.type === "user") // Ensure we're considering only 'user' type
          .reduce((total, user) => total + user.sellingPrice, 0);

        if (totalSellingPrice > 500000) {
          newNotifications.push(
            `⚠️ Total selling price for all users exceeds 500,000. Total: ${totalSellingPrice}`
          );
        }
      }

      // Update the notifications state
      setNotifications(newNotifications);
    };

    generateNotifications();
  }, [filteredData, paymentData, filterReferenceBy]);

  const togglePaymentDetails = (ticketNumber) => {
    setExpandedTicket(expandedTicket === ticketNumber ? null : ticketNumber);
  };

  const handleDropdownClick1 = (event) => {
    setAnchorEl1(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClose1 = () => {
    setAnchorEl1(null);
    setCategory1("");
  };

  const handleCategorySelect1 = (selectedCategory) => {
    setCategory1(selectedCategory);
  };

  const handleReferenceSelect1 = (value) => {
    const selectedUser = users.find((user) => user.referenceBy === value);

    const newReference = selectedUser
      ? { id: selectedUser._id, type: selectedUser.referenceBy }
      : { id: null, type: value };

    setReferenceBy(newReference);

    // console.log("Selected Reference:", newReference); // Debugging

    if (value === "individual") {
      setTicketNumber(""); // Reset ticketNumber when "individual" is selected
    }

    setAnchorEl1(null);
    setCategory1("");
  };

  // const handleFilterChange = (event) => {
  //   setFilterReferenceBy(event.target.value);
  //   // Your existing logic will work here
  // };

  return (
    <div style={{ padding: "20px" }}>
      {/* Minimize/Expand Icon */}
      <IconButton
        onClick={toggleExpand}
        sx={{ position: "absolute", top: 8, right: 8 }}
      >
        {expanded ? <ExpandLess /> : <ExpandMore />}
      </IconButton>
      {/* Form Title */}

      <Typography
        variant="h6"
        component="div"
        sx={{ textAlign: "center", fontWeight: "bold" }}
      >
        Payment Section
      </Typography>
      <Collapse in={expanded}>
        <div style={{ padding: "20px" }}>
          <Box
            sx={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",

              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            {/* Nested Dropdown */}
            <TextField
              label="Reference By"
              name="referenceBy"
              value={referenceBy?.type || ""}
              onClick={handleDropdownClick1}
              fullWidth
              required
              sx={{ flex: 1, minWidth: "160px" }}
            />
            {/* ✅ Hidden input to ensure submission */}
            <input type="hidden" name="referenceBy" value={referenceBy} />

            <Menu
              anchorEl={anchorEl1}
              open={Boolean(anchorEl1)}
              onClose={handleClose1}
            >
              {!category1 ? (
                <>
                  <MenuItem onClick={() => handleCategorySelect1("Travel")}>
                    Travel
                  </MenuItem>
                  <MenuItem
                    onClick={() => handleCategorySelect1("Consultancy")}
                  >
                    Consultancy
                  </MenuItem>
                  <MenuItem onClick={() => handleCategorySelect1("Corporate")}>
                    Corporate
                  </MenuItem>
                  <MenuItem onClick={() => handleCategorySelect1("Individual")}>
                    Individual
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleCategorySelect1("OfficeStaff");
                    }}
                  >
                    Office Staff
                  </MenuItem>
                </>
              ) : (
                <>
                  <MenuItem onClick={() => setCategory1("")}>
                    🔙 Back to Categories
                  </MenuItem>
                  {referenceOptions[category1].map((option) => (
                    <MenuItem
                      key={option.value}
                      onClick={() => handleReferenceSelect1(option.value)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </>
              )}
            </Menu>

            {[
              "individual",
              "bibekkhadka",
              "nimeshsitaula",
              "kripeshghimire",
            ].includes(referenceBy?.type) && (
              <TextField
                required
                label="Ticket Number"
                variant="outlined"
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value)}
                sx={{ flex: 1, minWidth: "160px" }}
              />
            )}

            {/* {referenceBy?.type === "individual" && (
              <TextField
                required
                label="Ticket Number"
                variant="outlined"
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value)}
                sx={{ flex: 1, minWidth: "160px" }}
              />
            )} */}

            <TextField
              required
              type="number"
              label="Received Amount"
              variant="outlined"
              value={receivedAmount}
              onChange={(e) => setReceivedAmount(e.target.value)}
              sx={{ flex: 1, minWidth: "160px" }}
            />

            <TextField
              required
              label="Remarks"
              variant="outlined"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              sx={{ flex: 1, minWidth: "160px" }}
            />

            <TextField
              required
              type="date"
              variant="outlined"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              sx={{ flex: 1, minWidth: "160px" }}
            />
          </Box>

          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Add Payment
          </Button>
        </div>
      </Collapse>
      <Box
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        {/* Filter Input for ReferenceBy */}
        <TextField
          select
          label="Filter by Reference"
          variant="outlined"
          value={filterReferenceBy}
          onChange={handleFilterChange}
          sx={{ width: "250px", backgroundColor: "white", borderRadius: "4px" }}
        >
          {/* Grouped Options */}
          <ListSubheader sx={{ color: "blue", fontWeight: "bold" }}>
            Travel
          </ListSubheader>
          {referenceOptions.Travel.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}

          <ListSubheader sx={{ color: "blue", fontWeight: "bold" }}>
            Consultancy
          </ListSubheader>
          {referenceOptions.Consultancy.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}

          <ListSubheader sx={{ color: "blue", fontWeight: "bold" }}>
            Corporate
          </ListSubheader>
          {referenceOptions.Corporate.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}

          <ListSubheader sx={{ color: "blue", fontWeight: "bold" }}>
            Individual
          </ListSubheader>
          {referenceOptions.Individual.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}

          <ListSubheader sx={{ color: "blue", fontWeight: "bold" }}>
            Office Staff
          </ListSubheader>
          {referenceOptions.OfficeStaff.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        {/* Notification Icon with Badge */}
        <IconButton onClick={handleNotificationClick}>
          <Badge badgeContent={notifications.length} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>

        {/* Notification Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleNotificationClose}
          PaperProps={{
            sx: { width: 300 },
          }}
        >
          {notifications.length > 0 ? (
            <List>
              {notifications.map((note, index) => (
                <ListItem key={index}>
                  <ListItemText primary={note} />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography sx={{ padding: "10px", textAlign: "center" }}>
              No new notifications
            </Typography>
          )}
        </Menu>
      </Box>

      {/* Table to display filtered data */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "rgba(11, 11, 234, 0.2)" }}>
            <TableRow>
              <TableCell>S. No.</TableCell>
              <TableCell>Issue Date</TableCell>
              {/* Conditionally render Payments column header */}
              {[
                "individual",
                "bibekkhadka",
                "nimeshsitaula",
                "kripeshghimire",
              ].includes(referenceBy?.type) && <TableCell>Payments</TableCell>}
              <TableCell>Passenger Name</TableCell>
              <TableCell>Travelling Sector</TableCell>
              <TableCell>Date of Travelling</TableCell>
              <TableCell>Ticket Number</TableCell>
              <TableCell>Selling Price</TableCell>
              <TableCell>Received Amounts</TableCell>
              <TableCell>Balance Amounts</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((row, index) => {
              // Display payments directly in the ledger when NOT filtering by "individual"
              if (
                row.type === "payment" &&
                filterReferenceBy !== "individual"
              ) {
                return (
                  <TableRow
                    key={row._id}
                    style={{ backgroundColor: "#d8f3dc" }}
                  >
                    <TableCell>-</TableCell>
                    <TableCell>
                      {dayjs(row.paymentDate).format("YYYY-MM-DD")}
                    </TableCell>

                    <TableCell colSpan={3}>
                      {row.remarks || "No Remarks"}
                    </TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>

                    <TableCell>{row.receivedAmount}</TableCell>
                    <TableCell>-</TableCell>
                  </TableRow>
                );
              }

              if (row.type !== "user") return null;

              let cumulativeBalance = 0;
              let totalReceivedAmount = 0;
              let remainingBalance = row.sellingPrice; // Initialize it as the selling price initially
              let paymentStatus = `Due: ${remainingBalance}`;

              if (row.type === "user") {
                cumulativeBalance += row.sellingPrice || 0; // Update cumulative balance only for
              }

              if (row.type === "payment") {
                cumulativeBalance -= row.receivedAmount || 0;
              }

              // if (row.type === "user") {
              // You can find the matching payment row for this user by matching ticketNumber
              // const matchingPayment = paymentData.filter(
              //   (payment) => payment.ticketNumber === row.ticketNumber
              // );

              // console.log("Row Ticket Number:", row.ticketNumber);
              // console.log(JSON.stringify(paymentData));
              // console.log(
              //   "Payment Ticket Numbers:",
              //   paymentData.map((p) => p.ticketNumber)
              // );

              // // Calculate the remaining balance for all payments for this user
              // if (matchingPayment.length > 0) {
              //   let totalReceivedAmount = matchingPayment.reduce(
              //     (total, payment) => total + payment.receivedAmount,
              //     0
              //   );
              //   remainingBalance = row.sellingPrice - totalReceivedAmount;

              //   // Check if due is cleared
              //   paymentStatus =
              //     remainingBalance === 0
              //       ? "Payments Cleared"
              //       : `Due: ${remainingBalance}`;
              // } else {
              //   paymentStatus = `Due: ${row.sellingPrice}`;
              // }
              // // }

              if (filterReferenceBy === "individual") {
                // Find matching payments for this user
                const matchingPayment = paymentData.filter(
                  (payment) => payment.ticketNumber === row.ticketNumber
                );

                totalReceivedAmount = matchingPayment.reduce(
                  (total, payment) => total + payment.receivedAmount,
                  0
                );

                remainingBalance = row.sellingPrice - totalReceivedAmount;

                // Update payment status only for individual filter
                paymentStatus =
                  remainingBalance === 0
                    ? "Payments Cleared"
                    : `Due: ${remainingBalance}`;
              }

              // if (
              //   row.type === "payment" &&
              //   filteredData.some(
              //     (user) =>
              //       user.type === "user" &&
              //       user.ticketNumber === row.ticketNumber &&
              //       paymentData
              //         .filter(
              //           (payment) => payment.ticketNumber === user.ticketNumber
              //         )
              //         .reduce(
              //           (total, payment) => total + payment.receivedAmount,
              //           0
              //         ) >= user.sellingPrice
              //   )
              // ) {
              //   return null; // Skip this payment row
              // }

              // Determine row color based on payment status
              const rowStyle =
                // filterReferenceBy === "individual" && remainingBalance === 0
                //   ? { backgroundColor: "#ffe5e5" } // Light red when cleared
                //   : {};
                {
                  backgroundColor:
                    row.type === "user" && remainingBalance === 0
                      ? "#ffe5e5" // Light red for cleared payments
                      : row.type === "payment"
                      ? "#d8f3dc" // Light green for payment rows
                      : "transparent", // Default for other rows
                };

              return (
                <>
                  <TableRow key={index} style={rowStyle}>
                    <TableCell>
                      {row.type === "user" && (
                        <>
                          <IconButton
                            onClick={() =>
                              togglePaymentDetails(row.ticketNumber)
                            }
                          >
                            {expandedTicket === row.ticketNumber ? (
                              <ExpandLess />
                            ) : (
                              <ExpandMore />
                            )}
                            <InfoOutlined />
                          </IconButton>
                          {index + 1}
                        </>
                      )}
                    </TableCell>
                    <TableCell>
                      {
                        row.type === "user"
                          ? row.createdAt
                            ? dayjs(row.createdAt).format("YYYY-MM-DD")
                            : "N/A" // For user rows, show createdAt
                          : row.paymentDate
                          ? dayjs(row.paymentDate).format("YYYY-MM-DD")
                          : "N/A" // For payment rows, show paymentDate
                      }
                    </TableCell>
                    {/* Conditionally render Payments column */}
                    {filterReferenceBy === "individual" && (
                      <TableCell>
                        {/* {row.type === "user" ? paymentStatus : row.sellingPrice} */}
                        {paymentStatus}
                      </TableCell>
                    )}

                    <TableCell>
                      {row.type === "user"
                        ? `${row.paxName || "No Pax Name"}`
                        : row.remarks || "No Remarks"}
                    </TableCell>
                    <TableCell>
                      {row.type === "user" ? row.sector || "N/A" : "-"}
                    </TableCell>
                    <TableCell>
                      {row.type === "user"
                        ? row.departureDate
                          ? dayjs(row.departureDate).format("YYYY-MM-DD")
                          : "N/A"
                        : "-"}
                    </TableCell>
                    <TableCell>
                      {row.type === "user"
                        ? row.ticketNumber || "N/A"
                        : row.ticketNumber || "N/A"}
                    </TableCell>
                    <TableCell>
                      {row.type === "user" ? row.sellingPrice || 0 : "N/A"}
                    </TableCell>
                    <TableCell>
                      {row.type === "user"
                        ? row.receivedAmount
                        : row.receivedAmount}
                    </TableCell>
                    <TableCell>
                      {row.type === "user"
                        ? cumulativeBalance
                        : cumulativeBalance}
                    </TableCell>
                  </TableRow>
                  {/* Payment Rows (conditionally rendered) */}
                  {filterReferenceBy === "individual" &&
                    expandedTicket === row.ticketNumber &&
                    paymentData
                      .filter(
                        (payment) => payment.ticketNumber === row.ticketNumber
                      )
                      .map((payment, paymentIndex) => (
                        <TableRow
                          key={paymentIndex}
                          style={{ backgroundColor: "#d8f3dc" }}
                        >
                          <TableCell>-</TableCell>

                          <TableCell>
                            {dayjs(payment.paymentDate).format("YYYY-MM-DD")}
                          </TableCell>
                          {filterReferenceBy === "individual" && (
                            <TableCell>Payment</TableCell>
                          )}
                          <TableCell colSpan={3}>
                            {payment.remarks || "No Remarks"}
                          </TableCell>
                          <TableCell>{payment.ticketNumber}</TableCell>
                          <TableCell>-</TableCell>

                          <TableCell>{payment.receivedAmount}</TableCell>

                          <TableCell>-</TableCell>
                        </TableRow>
                      ))}
                </>
              );
            })}

            {/* Totals Row */}
            <TableRow style={{ backgroundColor: "#f1f3f4" }}>
              <TableCell colSpan={6} style={{ fontWeight: "bold" }}>
                Totals
              </TableCell>
              {/* Adjust colspan for totals row if Payments column is shown */}
              {filterReferenceBy === "individual" && <TableCell></TableCell>}
              <TableCell style={{ fontWeight: "bold" }}>
                {totals.totalSellingPrice}
              </TableCell>
              <TableCell style={{ fontWeight: "bold" }}>
                {totals.totalReceivedAmount}
              </TableCell>
              <TableCell style={{ fontWeight: "bold" }}>
                {totals.totalBalanceAmount}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Ledger;
