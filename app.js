
const express = require("express");
const cors = require("cors");

const app = express();

const authRoutes = require("./routes/authRoute");
const customerRoutes = require("./routes/customerRoute");
const bookRoutes = require("./routes/bookRoute");
const borrowRoutes = require("./routes/borrowRoute");
const fineRoutes = require("./routes/fineRoute");
const dashboardRoutes = require("./routes/dashboardRoute");
const reservationRoutes = require("./routes/reservationRoute");

app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.CLIENT_URL
    ].filter(Boolean)
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to BookNest API");
});

app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/borrows", borrowRoutes);
app.use("/api/fines", fineRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reservations", reservationRoutes);

module.exports = app;
