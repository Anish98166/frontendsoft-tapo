import { useState } from "react";
import {
  Box,
  TextField,
  IconButton,
  Button,
  Typography,
  MenuItem,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const Search = ({ onSearch, onClear }) => {
  const [expanded, setExpanded] = useState(false);
  const [formValues, setFormValues] = useState({
    gdsPnr: "",
    gds: "",
    ticketNumber: "",
    paxName: "",
    departureDate: null,
    startDate: null,
    endDate: null,
    vendor: "",
    referenceBy: "",
    sector: "",
  });

  const toggleExpand = () => setExpanded(!expanded);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setFormValues({
      gdsPnr: "",
      gds: "",
      ticketNumber: "",
      paxName: "",
      departureDate: null,
      startDate: null,
      endDate: null,
      vendor: "",
      referenceBy: "",
      sector: "",
    });
    onClear(); // Clear table filters
  };

  const handleSearch = () => {
    onSearch(formValues); // Pass search criteria to parent
  };

  return (
    <Box
      sx={{
        p: 2,
        boxShadow: 3,
        borderRadius: 2,
        margin: "auto",
        position: "relative",
        backgroundColor: "#e9ecef",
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
        Search Section
      </Typography>

      {/* Form Inputs */}
      {expanded && (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          {/* Action Buttons */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { md: "repeat(7, 1fr)" },
              gap: 2,
              p: 3,
              // boxShadow: 3,
              // borderRadius: 2,
              // backgroundColor: "#f8f9fa",
              margin: "auto",
            }}
          >
            <TextField
              label="GDS PNR"
              name="gdsPnr"
              value={formValues.gdsPnr}
              onChange={handleChange}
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
              sx={{ backgroundColor: "white" }}
            >
              <MenuItem value="sabre">Sabre</MenuItem>
              <MenuItem value="galileo">Galileo</MenuItem>
              <MenuItem value="amadeus">Amadeus</MenuItem>
            </TextField>
            <TextField
              label="Ticket Number"
              name="ticketNumber"
              value={formValues.ticketNumber}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <TextField
              label="Pax Name"
              name="paxName"
              value={formValues.paxName}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />
            <DatePicker
              label="Departure Date"
              value={formValues.departureDate}
              onChange={(newDate) =>
                setFormValues((prev) => ({ ...prev, departureDate: newDate }))
              }
              slotProps={{
                textField: { sx: { backgroundColor: "white" } },
              }}
            />
            <DatePicker
              label="Start Date"
              value={formValues.startDate}
              onChange={(newDate) =>
                setFormValues((prev) => ({ ...prev, startDate: newDate }))
              }
              slotProps={{
                textField: { sx: { backgroundColor: "white" } },
              }}
            />
            <DatePicker
              label="End Date"
              value={formValues.endDate}
              onChange={(newDate) =>
                setFormValues((prev) => ({ ...prev, endDate: newDate }))
              }
              slotProps={{
                textField: { sx: { backgroundColor: "white" } },
              }}
            />
            <TextField
              select
              label="Vendor"
              name="vendor"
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
              select
              label="Reference By"
              name="referenceBy"
              value={formValues.referenceBy}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            >
              <MenuItem value="individual">Individual</MenuItem>
              <MenuItem value="nimesh">Nimesh Sitaula</MenuItem>
              <MenuItem value="bibek">Bibek Khadka</MenuItem>
              <MenuItem value="kripesh">Kripesh Ghimire</MenuItem>
            </TextField>

            <TextField
              label="Sector"
              name="sector"
              value={formValues.sector}
              onChange={handleChange}
              sx={{
                backgroundColor: "white",
              }}
            />

            <Box
              sx={{
                display: "flex", // Use flexbox layout
                justifyContent: "flex-start", // Align items to the left
                gridColumn: "1 / -1",
                gap: 3,
              }}
            >
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleClear}
              >
                Clear
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSearch}
              >
                Search
              </Button>
            </Box>
          </Box>
        </LocalizationProvider>
      )}
    </Box>
  );
};

export default Search;
