// Form.jsx
import { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Box,
  MenuItem,
  IconButton,
  Typography,
  Menu,
  Dialog,
  DialogTitle,
  DialogContent,
  Alert,
  Grid2,
  DialogActions,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import TableComponent from "./Table"; // Import the Table component
import axios from "axios";
import Search from "./Search";
import ReferenceForm from "./ReferenceForm";

const Form = () => {
  const [data, setData] = useState([]); // Full data from the database
  const [filteredData, setFilteredData] = useState([]); // Dynamically filtered data
  const [totalPriceSum, setTotalPriceSum] = useState(0);
  const [purchasePriceSum, setPurchasePriceSum] = useState(0);
  const [segmentSum, setSegmentSum] = useState(0);
  const [profitSum, setProfitSum] = useState(0);

  const [expanded, setExpanded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [backupData, setBackupData] = useState([]); // Original data
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [departureDate, setDepartureDate] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [category, setCategory] = useState(""); // For managing which category is selected
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [ticketNumber, setTicketNumber] = useState(Array(9).fill(""));
  const [popupError, setPopupError] = useState("");
  const [referenceOptions, setReferenceOptions] = useState({});
  const [formValues, setFormValues] = useState({
    age: "",
    flight: "",
    pnr: "",
    ticketNumber: "",
    airlines: "",
    paxName: "",
    phoneNumber: "",
    sector: "",
    departureDate: null,
    returnDate: null,
    sellingPrice: "",
    totalPrice: "",
    referenceBy: "",
    vendor: "",
    segment: "",
    baseFare: "",
    tax: "",
    discount: "",
    purchasePrice: "",
    profit: "",
    gds: "",
    gdsPnr: "",
    bookedBy: "",
  });

  const validateTicketNumbers = (value) => {
    const numbers = value.split(",");
    return (
      numbers.length > 0 &&
      numbers.length <= 9 &&
      numbers.every((num) => /^[A-Z0-9]+$/i.test(num)) // Case-insensitive alphanumeric check
    );
  };

  // Update your popup opening logic wherever it's triggered:
  const handleTicketNumberClick = () => {
    // Split existing ticket numbers into the 9-input grid
    const initialNumbers = formValues.ticketNumber
      ? formValues.ticketNumber.split(",").concat(Array(9).fill("")).slice(0, 9)
      : Array(9).fill("");

    setTicketNumber(initialNumbers);
    setIsPopupOpen(true);
  };

  const handleDropdownClick = (event) => {
    setAnchorEl(event.currentTarget);
    fetchReference();
  };

  const handleClose = () => {
    setAnchorEl(null);
    setCategory("");
  };

  const handleCategorySelect = (selectedCategory) => {
    setCategory(selectedCategory);
  };

  const handleReferenceSelect = (referenceValue) => {
    // Update only referenceBy in formValues
    setFormValues((prev) => ({
      ...prev,
      referenceBy: referenceValue,
    }));
    handleClose(); // Close the dropdown
  };

  const calculateTotalPrice = () => {
    // Split ticket numbers and count valid entries
    const tickets = formValues.ticketNumber
      .split(",")
      .map((num) => num.trim())
      .filter((num) => num !== ""); // Remove empty or invalid entries

    const sellingPrice = parseFloat(formValues.sellingPrice) || 0;
    // const purchasePrice = parseFloat(formValues.purchasePrice);
    const totalPrice = tickets.length * sellingPrice;
    // const totalPurchasePrice = tickets.length * purchasePrice;

    setFormValues((prevValues) => ({
      ...prevValues,
      totalPrice: totalPrice.toFixed(2), // Ensure 2 decimal places
    }));
  };

  // Recalculate total whenever ticketNumber or unitPrice changes
  useEffect(() => {
    calculateTotalPrice();
  }, [
    formValues.ticketNumber,
    formValues.sellingPrice,
    formValues.totalPurchasePrice,
  ]);

  const toggleExpand = () => setExpanded(!expanded);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };
  // Recalculate totals whenever the data is filtered or updated
  const calculateTotals = (dataToSum) => {
    const totalPriceSum = dataToSum.reduce(
      (sum, item) => sum + parseFloat(item.totalPrice || 0),
      0
    );
    const purchasePriceSum = dataToSum.reduce(
      (sum, item) => sum + parseFloat(item.purchasePrice || 0),
      0
    );
    const segmentSum = dataToSum.reduce(
      (sum, item) => sum + parseInt(item.segment || 0, 10),
      0
    );
    const profitSum = dataToSum.reduce(
      (sum, item) => sum + parseFloat(item.profit || 0),
      0
    );

    setTotalPriceSum(totalPriceSum);
    setPurchasePriceSum(purchasePriceSum);
    setSegmentSum(segmentSum);
    setProfitSum(profitSum);
  };

  const handleDateChange = (name, value) => {
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  // Fetch data from the API on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://api.tapobhumitechno.com/user/get-users"
        ); // Replace with your API URL
        const fetchedData = response.data.data;
        setData(fetchedData);
        setBackupData(fetchedData);
        setFilteredData(fetchedData);
        calculateTotals(fetchedData); // Calculate totals after fetching
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []); // Empty dependency array to run this only once on mount

  // Recalculate profit whenever sellingPrice or purchasePrice changes
  useEffect(() => {
    const sellingPrice = parseFloat(formValues.sellingPrice) || 0;
    // const purchasePrice = parseFloat(formValues.purchasePrice) || 0;
    const baseFare = parseFloat(formValues.baseFare) || 0;
    const tax = parseFloat(formValues.tax) || 0;
    const discount = parseFloat(formValues.discount) || 0;

    const tickets = formValues.ticketNumber
      .split(",")
      .map((num) => num.trim())
      .filter((num) => num !== ""); // Remove empty or invalid entries

    const ticketCount = tickets.length;

    // Calculate profit for multiple tickets
    // const profit = (sellingPrice - purchasePrice) * ticketCount;
    const profit = (sellingPrice - baseFare - tax + discount) * ticketCount;

    setFormValues((prevValues) => ({
      ...prevValues,
      profit: profit.toFixed(2), // Ensure 2 decimal places
    }));
  }, [
    formValues.sellingPrice,
    formValues.purchasePrice,
    formValues.ticketNumber,
  ]);

  // Recalculate purchasePrice whenever baseFare or tax changes
  useEffect(() => {
    const baseFare = parseFloat(formValues.baseFare) || 0;
    const tax = parseFloat(formValues.tax) || 0;
    const discount = parseFloat(formValues.discount) || 0;

    // const purchasePrice = baseFare + tax - discount;

    const tickets = formValues.ticketNumber
      .split(",")
      .map((num) => num.trim())
      .filter((num) => num !== "");

    const ticketCount = tickets.length;
    const purchasePrice = (baseFare + tax - discount) * ticketCount;

    setFormValues((prevValues) => ({
      ...prevValues,
      purchasePrice: purchasePrice.toFixed(2), // Ensure 2 decimal places
    }));
  }, [
    formValues.baseFare,
    formValues.tax,
    formValues.discount,
    formValues.tickets,
    formValues.purchasePrice,
    formValues.ticketNumber,
  ]);

  // Handle filtering based on startDate, endDate, and other search criteria

  useEffect(() => {
    const filterData = () => {
      const filteredData = backupData.filter((item) => {
        const departDate = new Date(item.departureDate);
        const departureDateCondition =
          !departureDate ||
          departDate.getTime() === new Date(departureDate).getTime();

        const createdAt = new Date(item.createdAt);
        const startDateCondition =
          !startDate || createdAt >= new Date(startDate);

        const endDateCondition =
          !endDate ||
          createdAt <= new Date(new Date(endDate).setHours(23, 59, 59));

        return startDateCondition && endDateCondition && departureDateCondition;
      });

      setFilteredData(filteredData);
      calculateTotals(filteredData); // Recalculate totals after filtering
    };

    filterData();
  }, [startDate, endDate, departureDate, backupData]); // Trigger filtering on date change

  const handleSearch = (searchCriteria) => {
    const {
      gdsPnr,
      gds,
      ticketNumber,
      paxName,
      departureDate,
      startDate,
      endDate,
      vendor,
      referenceBy,
      sector,
    } = searchCriteria;

    const filteredData = backupData.filter((item) => {
      const departDate = new Date(item.departureDate);
      const createdAt = new Date(item.createdAt);
      const endOfDay = endDate
        ? new Date(new Date(endDate).setHours(23, 59, 59, 999))
        : null;
      return (
        (!gdsPnr ||
          (item.gdsPnr &&
            item.gdsPnr
              .toString()
              .toLowerCase()
              .includes(gdsPnr.trim().toLowerCase()))) &&
        (!gds || item.gds === gds) &&
        (!vendor || item.vendor === vendor) &&
        (!referenceBy || item.referenceBy === referenceBy) &&
        (!ticketNumber ||
          (item.ticketNumber &&
            item.ticketNumber
              .toString()
              .toLowerCase()
              .includes(ticketNumber.trim().toLowerCase()))) &&
        (!paxName ||
          (item.paxName &&
            item.paxName
              .toString()
              .toLowerCase()
              .includes(paxName.trim().toLowerCase()))) &&
        (!departureDate ||
          departDate.getTime() === new Date(departureDate).getTime()) &&
        (!startDate || createdAt >= new Date(startDate)) &&
        (!endOfDay || createdAt <= endOfDay) &&
        (!sector ||
          (item.sector &&
            item.sector.toLowerCase().includes(sector.trim().toLowerCase())))
      );
    });

    // Update filtered data and recalculate totals
    setFilteredData(filteredData);
    calculateTotals(filteredData);
  };

  const handleClear = () => {
    setFilteredData(backupData); // Reset to original data
    calculateTotals(backupData); // Recalculate totals for the full dataset
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateTicketNumbers(formValues.ticketNumber)) {
      // Show error to user
      return;
    }

    const data = {
      age: formValues.age,
      flight: formValues.flight,
      pnr: formValues.pnr,
      ticketNumber: formValues.ticketNumber,
      airlines: formValues.airlines,
      paxName: formValues.paxName,
      phoneNumber: formValues.phoneNumber,
      sector: formValues.sector,
      departureDate: formValues.departureDate
        ? formValues.departureDate.toISOString()
        : null,
      returnDate: formValues.returnDate
        ? formValues.returnDate.toISOString()
        : null,
      sellingPrice: formValues.sellingPrice,
      totalPrice: formValues.totalPrice,
      referenceBy: formValues.referenceBy,
      vendor: formValues.vendor,
      segment: formValues.segment,
      baseFare: formValues.baseFare,
      tax: formValues.tax,
      discount: formValues.discount,
      purchasePrice: formValues.purchasePrice,
      profit: formValues.profit,
      gds: formValues.gds,
      gdsPnr: formValues.gdsPnr,
      bookedBy: formValues.bookedBy,
    };

    try {
      const response = await axios.post(
        "https://api.tapobhumitechno.com/user/add-user",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Update the data state with the new entry
      const updatedData = [...filteredData, data];
      setFilteredData(updatedData); // Update the filtered data
      setBackupData((prevData) => [...prevData, data]); // Update backup data

      calculateTotals(updatedData); // Recalculate totals for the updated dataset

      setFormValues({
        age: "",
        flight: "",
        pnr: "",
        ticketNumber: "",
        airlines: "",
        paxName: "",
        phoneNumber: "",
        sector: "",
        departureDate: null,
        returnDate: null,
        sellingPrice: "",
        totalPrice: "",
        referenceBy: "",
        vendor: "",
        segment: "",
        baseFare: "",
        tax: "",
        discount: "",
        purchasePrice: "",
        profit: "",
        gds: "",
        gdsPnr: "",
        bookedBy: "",
      });
      setFilteredData((prevData) => [...prevData, formValues]); // Add new data
      setErrorMessage(""); // Clear any previous error message on success
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      setErrorMessage(
        error.response?.data?.message || "An unexpected error occurred."
      );
    }
  };

  const fetchReference = async () => {
    try {
      const response = await axios({
        url: "https://api.tapobhumitechno.com/ref/get-ref",
        method: "GET",
      });

      setReferenceOptions(response.data.result);
    } catch (error) {
      console.log(error.message);
    }
  };
  useEffect(() => {
    fetchReference();
  }, []);

  const selectedReferenceLabel = formValues.referenceBy
    ? Object.values(referenceOptions)
        .flat()
        .find((option) => option.value === formValues.referenceBy)?.label || ""
    : "";

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          p: 2,
          boxShadow: 3,
          borderRadius: 2,
          margin: "auto",
          position: "relative",
          backgroundColor: "#edede9",
        }}
      >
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
          Form Section
        </Typography>

        {/* Conditionally Render the Form Fields */}
        {expanded && (
          <Box
            component="form"
            noValidate
            sx={{
              display: "grid",
              gridTemplateColumns: { md: "repeat(7, 1fr)" },
              gap: 2,
              p: 3,
              margin: "auto",
            }}
            onSubmit={handleSubmit}
          >
            {errorMessage && (
              <Box
                sx={{
                  gridColumn: "1 / -1",
                  color: "red",
                  backgroundColor: "#ffe6e6",
                  padding: 2,
                  borderRadius: 1,
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                {errorMessage}
              </Box>
            )}
            {/* Form Fields */}

            <TextField
              select
              label="Age"
              name="age"
              required
              value={formValues.age}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            >
              <MenuItem value="infant">Infant</MenuItem>
              <MenuItem value="child">Child</MenuItem>
              <MenuItem value="adult">Adult</MenuItem>
            </TextField>
            <TextField
              label="Flight"
              name="flight"
              required
              value={formValues.flight}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="PNR"
              name="pnr"
              value={formValues.pnr}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Ticket Number"
              name="ticketNumber"
              required
              value={formValues.ticketNumber}
              onClick={handleTicketNumberClick}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
              slotProps={{
                readOnly: true,
              }}
            />

            <Dialog open={isPopupOpen} onClose={() => setIsPopupOpen(false)}>
              <DialogTitle>Enter Ticket Numbers</DialogTitle>
              <DialogContent>
                {popupError && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {popupError}
                  </Alert>
                )}

                <Grid2 container spacing={2} sx={{ mt: 1 }}>
                  {ticketNumber.map((num, index) => (
                    <Grid2 item xs={12} key={index}>
                      <TextField
                        label={`Ticket ${index + 1}`}
                        value={num}
                        onChange={(e) => {
                          const newNumbers = [...ticketNumber];
                          newNumbers[index] = e.target.value.toUpperCase();
                          setTicketNumber(newNumbers);
                        }}
                        fullWidth
                        helperText="Alphanumeric only"
                      />
                    </Grid2>
                  ))}
                </Grid2>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setIsPopupOpen(false)}>Cancel</Button>
                <Button
                  onClick={() => {
                    const enteredTickets = ticketNumber
                      .map((num) => num.trim().toUpperCase())
                      .filter((num) => num !== "");

                    if (enteredTickets.length === 0) {
                      setPopupError("At least one ticket number is required");
                      return;
                    }

                    if (
                      enteredTickets.some((num) => !/^[A-Z0-9]+$/.test(num))
                    ) {
                      setPopupError("Invalid characters in ticket numbers");
                      return;
                    }

                    handleChange({
                      target: {
                        name: "ticketNumber",
                        value: enteredTickets.join(","),
                      },
                    });
                    setIsPopupOpen(false);
                    setPopupError("");
                  }}
                >
                  Save
                </Button>
              </DialogActions>
            </Dialog>

            <TextField
              label="Airlines"
              name="airlines"
              required
              value={formValues.airlines}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Passenger Name"
              name="paxName"
              required
              value={formValues.paxName}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Phone Number"
              name="phoneNumber"
              required
              value={formValues.phoneNumber}
              onChange={handleChange}
              type="number"
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Sector"
              name="sector"
              required
              value={formValues.sector}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <DatePicker
              label="Departure Date"
              value={formValues.departureDate}
              onChange={(newValue) =>
                handleDateChange("departureDate", newValue)
              }
              slotProps={{
                textField: {
                  required: true,
                },
              }}
              sx={{
                backgroundColor: "white",
              }}
            />
            <DatePicker
              label="Return Date"
              value={formValues.returnDate}
              onChange={(newValue) => handleDateChange("returnDate", newValue)}
              slotProps={{
                textField: {},
              }}
              sx={{
                backgroundColor: "white",
              }}
            />

            <TextField
              label="Selling Price"
              name="sellingPrice"
              required
              value={formValues.sellingPrice}
              onChange={handleChange}
              type="number"
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Total Price"
              name="totalPrice"
              type="number"
              value={formValues.totalPrice}
              required
              sx={{
                backgroundColor: "white",
              }}
              disabled
            />

            <TextField
              label="Reference By"
              name="referenceBy"
              value={selectedReferenceLabel}
              onClick={handleDropdownClick}
              fullWidth
              required
              sx={{ backgroundColor: "white" }}
            />

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              {!category ? (
                Object.keys(referenceOptions).map((cat) => (
                  <MenuItem key={cat} onClick={() => handleCategorySelect(cat)}>
                    {cat}
                  </MenuItem>
                ))
              ) : (
                <>
                  <MenuItem onClick={() => setCategory("")}>
                    🔙 Back to Categories
                  </MenuItem>
                  {referenceOptions[category]?.map((option) => (
                    <MenuItem
                      key={option.value}
                      onClick={() => handleReferenceSelect(option.value)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </>
              )}
            </Menu>

            <TextField
              select
              label="Vendor"
              name="vendor"
              required
              value={formValues.vendor}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            >
              <MenuItem value="sealink">SeaLink</MenuItem>
              <MenuItem value="osho">Osho</MenuItem>
              <MenuItem value="greenline">GreenLine</MenuItem>
            </TextField>
            <TextField
              label="Segment"
              name="segment"
              value={formValues.segment}
              onChange={handleChange}
              type="number"
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Base Fare"
              name="baseFare"
              value={formValues.baseFare}
              onChange={handleChange}
              type="number"
              required
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Tax"
              name="tax"
              value={formValues.tax}
              onChange={handleChange}
              type="number"
              required
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Discount/Commission"
              name="discount"
              value={formValues.discount}
              onChange={handleChange}
              type="number"
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              disabled
              label="Purchase Price"
              name="purchasePrice"
              value={formValues.purchasePrice}
              onChange={handleChange}
              type="number"
              required
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              disabled
              label="Profit"
              name="profit"
              value={formValues.profit}
              onChange={handleChange}
              type="number"
              required
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              select
              label="GDS"
              name="gds"
              value={formValues.gds}
              onChange={handleChange}
              required
              sx={{
                backgroundColor: "white",
              }}
            >
              <MenuItem value="sabre">Sabre</MenuItem>
              <MenuItem value="galileo">Galileo</MenuItem>
              <MenuItem value="amadeus">Amadeus</MenuItem>
            </TextField>
            <TextField
              label="GDS PNR"
              name="gdsPnr"
              value={formValues.gdsPnr}
              onChange={handleChange}
              required
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Booked By"
              name="bookedBy"
              value={formValues.bookedBy}
              onChange={handleChange}
              required
              sx={{
                backgroundColor: "white",
              }}
            />
            <Box sx={{ gridColumn: "1 / -1" }}>
              <Button type="submit" variant="contained" color="primary">
                Submit
              </Button>
            </Box>
          </Box>
        )}
      </Box>
      <Search onSearch={handleSearch} onClear={handleClear} />
      <ReferenceForm />

      <TableComponent
        data={filteredData}
        totalPriceSum={totalPriceSum}
        purchasePriceSum={purchasePriceSum}
        segmentSum={segmentSum}
        profitSum={profitSum}
      />
    </LocalizationProvider>
  );
};

export default Form;
