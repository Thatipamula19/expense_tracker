import { useForm } from "react-hook-form";
import DynamicInput from "../../components/DynamicInput/DynamicInput";
import { signupFields } from "../../utils/Data/FormsData";
import { SignUpForm } from "../../utils/types/formTypes";
import classes from "./auth.module.css";
import AuthLayout from "./AuthLayout";
import { useMutation } from "@tanstack/react-query";
import { signup } from "../../utils/services/user.services";
import ButtonLoader from "../../components/CustomLoaders/ButtonLoader";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
	const {
		register,
		setValue,
		handleSubmit,
		setError,
		reset,
		watch,
		formState: { errors, isValid },
	} = useForm<SignUpForm>({
		mode: "all",
	});
	const navigate = useNavigate();

	const handleSignup = (data: SignUpForm) => {
		mutate(data);
	};

	const { mutate, isPending } = useMutation({
		mutationFn: (data: SignUpForm) => signup(data),
		onSuccess: (data) => {
			toast.success("Sign up success");
			reset();
			setValue("gender", "male");
			navigate("/sign-in");
		},
		onError: (error: any) => {
			console.log(error);
			toast.error(error?.err_msg);
		},
	});

	const getIsValid = () => {
		const name = watch("name");
		const email = watch("email");
		const password = watch("password");
		const gender = watch("gender");
		if (name && email && password && gender && isValid) return true;
		else return false;
	};

	return (
		<AuthLayout>
			<strong className={classes?.form_title}>Sign up</strong>
			<span className={classes?.form_caption}>to start managing your money like a pro</span>

			<form className={classes?.form} onSubmit={handleSubmit(handleSignup)}>
				{signupFields.map((field) => (
					<DynamicInput
						label={field?.label}
						type={field?.type}
						placeholder={field?.placeholder}
						name={field?.name}
						icon={field?.icon}
						link={field?.link}
						linkText={field?.linkText}
						register={register}
						fieldRules={field?.rules}
						options={field?.options}
						error={
							errors[field.name]
								? errors[field.name]?.message
									? errors[field.name]?.message
									: "please fill this field"
								: ""
						}
					/>
				))}
				<button type="submit" className={classes?.sign_btn} disabled={!getIsValid()}>
					{isPending ? <ButtonLoader /> : "sign up"}
				</button>
			</form>

			<p className={classes?.no_acc_text}>
				Have an account? <a href="/sign-in">Sign in</a>
			</p>
		</AuthLayout>
	);
};

export default SignUp;
