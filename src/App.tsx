import { BrowserRouter, Route, Routes } from "react-router-dom";
import ForgotPassword from "./Pages/Auth/ForgotPassword";
import ResetPassword from "./Pages/Auth/ResetPassword";
import SignIn from "./Pages/Auth/SignIn";
import SignUp from "./Pages/Auth/SignUp";
import Landing from "./Pages/Landing/Landing";
import Toaster from "./components/Toaster/Toaster";
import MainLayout from "./Pages/MainLayout/MainLayout";

function App() {
	return (
		<>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Landing />} />
					<Route path="/sign-in" element={<SignIn />} />
					<Route path="/sign-up" element={<SignUp />} />
					<Route path="/forgot-password" element={<ForgotPassword />} />
					<Route path="/reset-password" element={<ResetPassword />} />
					<Route path="/dashboard" element={<MainLayout />} />
				</Routes>
				<Toaster />
			</BrowserRouter>
		</>
	);
}

export default App;
