import { Route, Routes } from "react-router";
import Form from "./Components/Form";
import Login from "./Components/Login";
import Userdata from "./Components/Userdata";
import Ledger from "./Components/Ledger";
import Payment from "./Components/Payment";
import ProtectedRoute from "./ProtectedRoutes";

function App() {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/create" element={<Form />} />
        <Route path="/getuser/:id" element={<Userdata />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/payment/:ticketNumber" element={<Payment />} />
      </Route>
    </Routes>
  );
}

export default App;
