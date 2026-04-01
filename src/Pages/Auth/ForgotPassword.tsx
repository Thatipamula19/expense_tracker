import { Path, RegisterOptions, useForm } from "react-hook-form";
import { IconType } from "react-icons";
import { MdOutlineEmail } from "react-icons/md";
import DynamicInput from "../../components/DynamicInput/DynamicInput";
import classes from "./auth.module.css";
import AuthLayout from "./AuthLayout";
import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../../utils/services/user.services";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

type fieldTypes = {
	name: Path<ForgotPasswordTypes>;
	placeholder: string;
	label: string;
	type: "text" | "password" | "radio" | "email";
	rules: RegisterOptions<ForgotPasswordTypes>;
	icon: IconType;
};
type ForgotPasswordTypes = {
	email: string;
};

const field: fieldTypes = {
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
};

const ForgotPassword = () => {
	const {
		register,
		handleSubmit,
		watch,
		reset,
		formState: { errors, isValid },
	} = useForm<ForgotPasswordTypes>({ mode: "all" });

	const handleForgotPassword = (data: ForgotPasswordTypes) => {
		mutate(data);
	};

	const { mutate, isPending } = useMutation({
		mutationFn: (data: ForgotPasswordTypes) => forgotPassword(data?.email),
		onSuccess: (data) => {
			toast.success("Reset link sent to your email");
			reset();
		},
		onError: (error: any) => {
			toast.error(error.err_msg);
		},
	});

	const getIsValid = () => {
		const email = watch("email");
		if (email && isValid) return true;
		else return false;
	};

	return (
		<AuthLayout>
			<strong className={classes?.form_title}>Forgot Password</strong>
			<span className={classes?.form_caption}>to reset password</span>
			<form className={classes?.form} onSubmit={handleSubmit(handleForgotPassword)}>
				<DynamicInput
					label={field?.label}
					type={field?.type}
					icon={field?.icon}
					placeholder={field?.placeholder}
					name={field?.name}
					register={register}
					fieldRules={field?.rules}
					error={
						errors[field.name]
							? errors[field.name]?.message
								? errors[field.name]?.message
								: "please fill this field"
							: ""
					}
				/>
				<button className={classes?.sign_btn} disabled={!getIsValid() || isPending} type="submit">
					{isPending ? "Sending..." : "Get reset link"}
				</button>
			</form>
		</AuthLayout>
	);
};

export default ForgotPassword;
