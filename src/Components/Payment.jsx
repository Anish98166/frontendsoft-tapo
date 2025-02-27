import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useParams } from "react-router";

const Payment = () => {
  const { ticketNumber } = useParams(); // Extract ticketNumber from URL params
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch payment data from the API
    const fetchPayments = async () => {
      try {
        const response = await fetch(
          `https://api.tapobhumitechno.com/payment/get-payments`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch payment data");
        }

        const data = await response.json();
        console.log("Fetched data:", data.data);

        if (Array.isArray(data.data)) {
          // If the response is an array, filter by ticketNumber
          const filteredPayments = data.data.filter(
            (payment) => payment.ticketNumber === ticketNumber
          );
          setPayments(filteredPayments); // Update the state with filtered payments
        } else {
          throw new Error("Response data is not an array");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [ticketNumber]); // Re-run the effect if the ticketNumber changes

  if (loading) {
    return <div>Loading payment data...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Payment Details for Ticket Number: {ticketNumber}</h2>
      {payments.length > 0 ? (
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>
                  Received Amount
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Remarks</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {payments.map((payment, index) => (
                <TableRow key={index}>
                  <TableCell>
                    {new Date(payment.paymentDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{payment.receivedAmount}</TableCell>
                  <TableCell>{payment.remarks}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <p>No payments found for this ticket.</p>
      )}
    </div>
  );
};

export default Payment;
