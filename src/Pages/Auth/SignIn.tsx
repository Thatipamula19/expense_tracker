import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import ButtonLoader from "../../components/CustomLoaders/ButtonLoader";
import DynamicInput from "../../components/DynamicInput/DynamicInput";
import { signinFields } from "../../utils/Data/FormsData";
import { login } from "../../utils/services/user.services";
import { SignInForm } from "../../utils/types/formTypes";
import classes from "./auth.module.css";
import AuthLayout from "./AuthLayout";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
	const {
		register,
		setValue,
		handleSubmit,
		watch,
		setError,
		reset,
		formState: { errors, isValid },
	} = useForm<SignInForm>({
		mode: "all",
	});

	const navigate = useNavigate();

	const handleSignin = (data: SignInForm) => {
		mutate(data);
	};

	const { mutate, isPending } = useMutation({
		mutationFn: (credentials: SignInForm) => login(credentials),
		onSuccess: (data) => {
			toast.success("Sign in success");
			reset();
			navigate("/");
		},
		onError: (error: any) => {
			toast.error(error.err_msg);
		},
	});

	const getIsValid = () => {
		const email = watch("email");
		const password = watch("password");
		if (email && password && isValid) return true;
		else return false;
	};

	return (
		<AuthLayout>
			<strong className={classes?.form_title}>Sign in</strong>
			<span className={classes?.form_caption}>to continue to Expense Tracker</span>
			<form className={classes?.form} onSubmit={handleSubmit(handleSignin)}>
				{signinFields?.map((field) => (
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
						wrapperClasses={watch(field.name) ? "filled" : ""}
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
					{isPending ? <ButtonLoader /> : "signin"}
				</button>
			</form>

			<p className={classes?.no_acc_text}>
				No account? <a href="/sign-up">Sign up</a>
			</p>
		</AuthLayout>
	);
};

export default SignIn;
