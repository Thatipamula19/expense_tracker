import { Path, RegisterOptions } from "react-hook-form";
import { IconType } from "react-icons";
import { SignInForm, SignUpForm } from "./formTypes";

export type SignInField = {
	name: Path<SignInForm>;
	placeholder: string;
	label: string;
	type: "text" | "email" | "password";
	rules?: RegisterOptions<SignInForm>;
	link?: string;
	linkText?: string;
	icon: IconType;
};

export type SignUpField = {
	name: Path<SignUpForm>;
	placeholder?: string;
	label: string;
	type: "text" | "email" | "password" | "radio";
	rules?: RegisterOptions<SignUpForm>;
	link?: string;
	linkText?: string;
	options?: {
		id: string;
		label: string;
		value: string;
		name: Path<SignUpForm>;
	}[];
	icon?: IconType;
};

export type ForgotPasswordTypes = {
	email: string;
};

export type ResetPasswordFormTypes = {
	new_password: string;
	re_new_password: string;
};