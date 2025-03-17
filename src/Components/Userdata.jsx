import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { IconButton } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { toWords } from "number-to-words";

const Userdata = () => {
  const [userData, setUserData] = useState(null);
  const { id } = useParams();
  const [currentInvoiceNumber, setCurrentInvoiceNumber] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          `https://api.tapobhumitechno.com/user/get-single-user/${id}`
        );
        setUserData(response.data.result);
        setCurrentInvoiceNumber(response.data.result.invoiceNumber);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, [id]);

  const generatePDFInvoice = () => {
    if (!userData) return;

    const doc = new jsPDF();
    const formattedInvoiceNumber = currentInvoiceNumber;
    const currentDate = new Date().toLocaleDateString();
    const formattedDepartureDate = userData.departureDate
      ? userData.departureDate.split("T")[0]
      : "N/A";

    // Set up PDF styling
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(25, 118, 210);

    // Centered Header
    doc.text("TapoBhumi Travel and Tours Pvt. Ltd.", 105, 15, {
      align: "center",
    });
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Lazimpat, Kathmandu", 105, 22, { align: "center" });
    doc.text("tapobhumitravel@gmail.com", 105, 28, { align: "center" });
    doc.text("+977 9851177086, +977 9851084347", 105, 34, {
      align: "center",
    });

    // Left Side (Buyer Info)
    let yPosition = 50;
    doc.setFont("helvetica", "bold");
    doc.text(`Buyer Name:`, 15, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text(`${userData.referenceBy || "N/A"}`, 50, yPosition);
    doc.setFont("helvetica", "bold");
    doc.text(`Phone:`, 15, yPosition + 7);
    doc.setFont("helvetica", "normal");
    doc.text(`${userData.phoneNumber || "N/A"}`, 50, yPosition + 7);

    // Right Side (Invoice Details)
    doc.setFont("helvetica", "bold");
    doc.text(`Invoice No:`, 140, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text(`${formattedInvoiceNumber}`, 170, yPosition);
    doc.setFont("helvetica", "bold");
    doc.text(`Date:`, 140, yPosition + 7);
    doc.setFont("helvetica", "normal");
    doc.text(`${currentDate}`, 170, yPosition + 7);
    doc.setFont("helvetica", "bold");
    doc.text(`Booked By:`, 140, yPosition + 14);
    doc.setFont("helvetica", "normal");
    doc.text(`${userData.referenceBy || "N/A"}`, 170, yPosition + 14);

    // Table Headers (Added Airlines Column)
    yPosition += 20;
    const tableColumn = [
      "Pax Name",
      "Ticket No.",
      "Sector",
      "Departure Date",
      "Airlines",
      "Rate",
      "Amount (NPR)",
    ];
    const tableRows = [
      [
        userData.paxName || "N/A",
        userData.ticketNumber || "N/A",
        userData.sector || "N/A",
        formattedDepartureDate,
        userData.airlines || "N/A",
        (userData.sellingPrice || 0).toLocaleString("en-US"),
        (userData.totalPrice || 0).toLocaleString("en-US"),
      ],
    ];

    // Draw Table
    doc.autoTable({
      startY: yPosition,
      head: [tableColumn],
      body: tableRows,
      theme: "grid",
      styles: { fontSize: 10, cellPadding: 3, halign: "center" },
      columnStyles: {
        0: { whiteSpace: "nowrap" },
        1: { cellWidth: 33 },
        2: { cellWidth: 23 },
        5: { whiteSpace: "nowrap" },
        6: { whiteSpace: "nowrap" },
      },
    });

    // Calculate the next Y position after the table
    yPosition = doc.lastAutoTable.finalY;

    // Helper function to capitalize the first letter of each word
    function capitalizeFirstLetterOfEachWord(str) {
      return str
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }

    // Grand Total inside table under user details
    const totalRow = [
      [
        {
          content: `Grand Total: NPR. ${(
            userData.totalPrice || 0
          ).toLocaleString("en-US")}/-`,

          colSpan: 6,
          styles: { halign: "left", fontStyle: "bold" },
        },
      ],
      [
        {
          content: `In Words: ${capitalizeFirstLetterOfEachWord(
            toWords(userData.totalPrice || 0)
          )} Rupees Only`,
          colSpan: 6,
          styles: { halign: "left" },
        },
      ],
    ];
    doc.autoTable({
      startY: yPosition,
      body: totalRow,
      theme: "grid",
      styles: { fontSize: 10, cellPadding: 3 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    yPosition += 15;
    doc.setFont("helvetica", "bold");
    doc.text("THIS IS NOT A VAT/TAX INVOICE", 105, yPosition, {
      align: "center",
    });

    // Bank Details
    yPosition += 15;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Bank Details", 15, yPosition);
    yPosition += 7;
    doc.text("Bank Name:", 15, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text("Nepal Investment Mega Bank", 50, yPosition);
    yPosition += 7;
    doc.setFont("helvetica", "bold");
    doc.text("Account No:", 15, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text("13201050041638", 50, yPosition);
    yPosition += 7;
    doc.setFont("helvetica", "bold");
    doc.text("Account Name:", 15, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text("Tapobhumi Travel and Tours Pvt. Ltd.", 50, yPosition);
    yPosition += 7;
    doc.setFont("helvetica", "bold");
    doc.text("Branch:", 15, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text("Thamel Branch", 50, yPosition);
    yPosition += 7;
    doc.setFont("helvetica", "bold");
    doc.text("Swift Code:", 15, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text("NIBLNPKT", 50, yPosition);

    // Footer
    yPosition += 15;
    doc.setFont("helvetica", "bold");
    doc.text("Thank you for your business!", 105, yPosition, {
      align: "center",
    });

    yPosition += 15;
    doc.setFont("helvetica", "bold");
    doc.text("FOR VAT/TAX INVOICE PLEASE INFORM US", 105, yPosition, {
      align: "center",
    });

    // Save PDF
    doc.save(`${formattedInvoiceNumber}.pdf`);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "8px",
          width: "100%",
          maxWidth: "600px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1
            style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}
          >
            User Data
          </h1>
          <IconButton
            onClick={generatePDFInvoice}
            color="primary"
            aria-label="download invoice"
            sx={{
              backgroundColor: "#1976d2",
              color: "white",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
          >
            <DownloadIcon />
            <span style={{ marginLeft: "8px" }}>Invoice</span>
          </IconButton>
        </div>
      </div>
    </div>
  );
};

export default Userdata;
