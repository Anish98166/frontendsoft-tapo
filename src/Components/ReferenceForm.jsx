import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useState } from "react";

const ReferenceForm = () => {
  const [expanded, setExpanded] = useState(false);
  const [formValues, setFormValues] = useState({
    category: "",
    value: "",
    label: "",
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
      category: "",
      label: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let response = await axios.post(
        "https://api.tapobhumitechno.com/ref/create-ref",
        formValues
      );
      console.log("Reference created:", response.data);
      alert("Reference added successfully!");
      handleClear();
    } catch (error) {
      console.error("Error creating reference:", error);
      alert("Failed to add reference.");
    }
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
        Add New Reference
      </Typography>

      {/* Form Inputs */}
      {expanded && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { md: "repeat(4, 1fr)" },
            gap: 2,
            p: 3,
            margin: "auto",
          }}
        >
          <TextField
            label="Category"
            name="category"
            value={formValues.category}
            onChange={handleChange}
            required
            sx={{ backgroundColor: "white" }}
          />
          <TextField
            label="Label"
            name="label"
            value={formValues.label}
            onChange={handleChange}
            required
            sx={{ backgroundColor: "white" }}
          />

          {/* Action Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              gridColumn: "1 / -1",
              gap: 3,
            }}
          >
            <Button variant="contained" color="primary" onClick={handleSubmit}>
              Submit
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ReferenceForm;
