// src/services/apiServices.js
import axios from "axios";
import { serviceErrorHandler } from "../errorHandler";
import { SignInForm, SignUpForm } from "../types/formTypes";

const api = axios.create({
	baseURL: process.env.REACT_APP_API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

export const login = async (credentials: SignInForm) => {
	try {
		const res = await api.post("auth/login", credentials);
		return res.data;
	} catch (error: any) {
		throw serviceErrorHandler(error);
	}
};

export const signup = async (userData: SignUpForm) => {
	try {
		const response = await api.post("auth/signup", userData);
		return response?.data;
	} catch (error) {
		throw serviceErrorHandler(error);
	}
};

export const forgotPassword = async (email: string) => {
	try {
		const response = await api.post("auth/forgot-password", { email });
		return response?.data;
	} catch (error) {
		throw serviceErrorHandler(error);
	}
}

export const resetPassword = async (data: any) => {
	try {
		const response = await api.post("auth/reset-password", data);
		return response?.data;
	} catch (error) {
		throw serviceErrorHandler(error);
	}
};

// Add more API services as needed
