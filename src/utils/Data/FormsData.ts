import { FaRegUserCircle } from "react-icons/fa";
import { MdLockOutline, MdOutlineEmail } from "react-icons/md";
import { SignInField, SignUpField } from "../types/fieldTypes";
export const signinFields: SignInField[] = [
	{
		name: "email",
		placeholder: "enter your email address",
		label: "Email address",
		type: "text",
		rules: {
			required: true,
			pattern: {
				value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
				message: "please enter a valid email address",
			},
		},
		icon: MdOutlineEmail,
	},
	{
		name: "password",
		placeholder: "Enter password",
		label: "Password",
		type: "password",
		rules: {
			required: true,
			minLength: {
				value: 6,
				message: "please enter at least 6 characters",
			},
		},
		link: "/forgot-password",
		linkText: "forgot password",

		icon: MdLockOutline,
	},
];

export const signupFields: SignUpField[] = [
	{
		name: "name",
		label: "Name",
		placeholder: "enter your full name",
		type: "text",
		rules: {
			required: true,
			pattern: {
				value: /^[A-Za-z][A-Za-z\s]*$/,
				message: "please enter only letters",
			},
			minLength: {
				value: 3,
				message: "please enter at least 3 characters",
			},
		},
		icon: FaRegUserCircle,
	},
	{
		name: "email",
		placeholder: "enter your email address",
		label: "Email address",
		type: "text",
		rules: {
			required: true,
			pattern: {
				value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
				message: "please enter a valid email address",
			},
		},
		icon: MdOutlineEmail,
	},
	{
		name: "password",
		placeholder: "Enter password",
		label: "Password",
		type: "password",
		rules: {
			required: true,
			minLength: {
				value: 6,
				message: "please enter at least 6 characters",
			},
		},
		icon: MdLockOutline,
	},
	{
		name: "gender",
		label: "Gender",
		type: "radio",
		options: [
			{
				id: "MALE",
				label: "Male",
				value: "male",
				name: "gender",
			},
			{
				id: "FEMALE",
				label: "Female",
				value: "female",
				name: "gender",
			},
		],
	},
];
