import express from "express"
import cors from 'cors'
import cookieParser from "cookie-parser"
import customersRoute from "./src/routes/customers.js"
import RegistercustomersRoute from "./src/routes/registerCustomer.js"
import loginCustomerRoute from "./src/routes/loginCustomer.js"

const app = express();

//Instalar la libreria npm i cors
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}))

//Para que la cookie maneje cookies
app.use(cookieParser());

app.use(express.json());

app.use("/api/customers",customersRoute)
app.use("/api/registerCustomer", RegistercustomersRoute)
app.use("/api/loginCustomer", loginCustomerRoute)

export default app;