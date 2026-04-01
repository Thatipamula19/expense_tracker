import { RegisterOptions, useForm } from "react-hook-form";
import DynamicInput from "../../components/DynamicInput/DynamicInput";
import classes from "./auth.module.css";
import AuthLayout from "./AuthLayout";
import { IconType } from "react-icons";
import { MdLockOutline } from "react-icons/md";
import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../../utils/services/user.services";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";

type ResetPasswordFormTypes = {
	new_password: string;
	re_new_password: string;
};

type ResetPasswordField = {
	name: keyof ResetPasswordFormTypes;
	placeholder: string;
	label: string;
	type: "password" | "text";
	rules: RegisterOptions<ResetPasswordFormTypes>;
	icon: IconType;
};

const resetPasswordFields: ResetPasswordField[] = [
	{
		name: "new_password",
		placeholder: "New password",
		label: "New Password",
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
		name: "re_new_password",
		placeholder: "Re-enter new password",
		label: "Re-enter new password",
		type: "password",
		rules: {
			required: "Please re-enter your password",
			validate: (value, formValues) => value === formValues.new_password || "Passwords do not match",
		},

		icon: MdLockOutline,
	},
];

const ResetPassword = () => {
	const {
		register,
		watch,
		handleSubmit,
		reset,
		formState: { errors, isValid },
	} = useForm<ResetPasswordFormTypes>({ mode: "all" });
	const [ searchParams ] = useSearchParams();
	const token = searchParams.get("token");
	const navigate = useNavigate();

	const handleResetPassword = (data: ResetPasswordFormTypes) => {
		const payload: any = {
			password: data.new_password,
			token,
		};
		mutate(payload);
	};

	const { mutate, isPending } = useMutation({
		mutationFn: (data: ResetPasswordFormTypes) => resetPassword(data),
		onSuccess: (data) => {
			toast.success("Reset password success");
			reset();
			navigate("/sign-in");
		},
		onError: (error: any) => {
			toast.error(error.err_msg);
		},
	});

	const getIsValid = () => {
		const newPassword = watch("new_password");
		const reNewPassword = watch("re_new_password");

		if (newPassword && reNewPassword && isValid) return true;
		else return false;
	};

	return (
		<AuthLayout>
			<strong className={classes?.form_title}>Reset Password</strong>
			<span className={classes?.form_caption}>to continue using Expense Tracker</span>

			<form className={classes?.form} onSubmit={handleSubmit(handleResetPassword)}>
				{resetPasswordFields.map((field) => (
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
				))}
				<button type="submit" className={classes?.sign_btn} disabled={!getIsValid() || isPending}>
					{isPending ? "Resetting..." : "Reset Password"}
				</button>
			</form>
		</AuthLayout>
	);
};

export default ResetPassword;
