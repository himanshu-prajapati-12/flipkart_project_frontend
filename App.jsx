import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Navbar from "./navbar/navbar";
import Footer from "./footer/footer";
import Homepage from "./homepage";
import Cart from "./cart-sign/cart";
import Sign from "./cart-sign/sign";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function App() {
	return (
		<>
			<Router>
        <Navbar/>
				<Routes>
					<Route path="/" element={<Homepage />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/sign" element={<Sign />} />
				</Routes>
        <Footer/>
			</Router>
		</>
	);
}

export default App;
