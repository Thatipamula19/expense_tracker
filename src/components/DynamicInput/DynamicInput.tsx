import { FieldValues, Path, RegisterOptions, UseFormRegister } from "react-hook-form";
import classes from "./dynamicInput.module.css";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useState } from "react";

export interface dynamicInputTypes<T extends FieldValues> {
	label: string;
	type: String | "text";
	icon?: any;
	placeholder?: string;
	name: Path<T>;
	link?: string;
	linkText?: string;
	options?: { value: string; label: string; name: Path<T>; id: string }[];
	register?: UseFormRegister<T>;
	fieldRules?: RegisterOptions<T>;
	error?: string | undefined;
	showPassword?: boolean;
	setShowPassword?: () => void;
	wrapperClasses?: string;
}

const DynamicInput = <T extends FieldValues>({
	label,
	type,
	icon,
	placeholder,
	name,
	options,
	link,
	linkText,
	register,
	fieldRules,
	error,
	wrapperClasses,
}: dynamicInputTypes<T>) => {
	const [show, setShow] = useState(false);
	const Icon = icon;
	const EyeIcon: any = type === "password" ? (show ? IoMdEye : IoMdEyeOff) : null;
	return type === "radio" ? (
		<div
			className={`${classes?.form_item} ${classes?.row} ${classes?.[wrapperClasses ? wrapperClasses : ""]}`}
			key={`field_item_${name}`}>
			<label>{label}</label>
			<div className={classes?.row}>
				{options?.map((opt) => (
					<div>
						<input
							type={type as string}
							value={opt.value}
							id={opt.id}
							{...(register ? register(opt?.name, fieldRules) : {})}
						/>{" "}
						<label htmlFor={opt?.id}>{opt.label}</label>{" "}
					</div>
				))}
			</div>
		</div>
	) : (
		<div className={classes?.form_item} key={`field_item_${name}`}>
			<label>{label}</label>
			<div className={classes?.input_box}>
				{icon && <Icon className={classes?.icon} />}
				<input
					type={type === "password" ? (show ? "text" : "password") : (type as string)}
					placeholder={placeholder}
					{...(register ? register(name, fieldRules) : {})}
				/>
				{type === "password" && (
					<EyeIcon onClick={() => setShow((prev) => !prev)} className={classes?.eye_icon} />
				)}
			</div>
			{error && <p className={classes?.error_msg}>{error}</p>}
			{link && <a href={link}>{linkText}</a>}
		</div>
	);
};

export default DynamicInput;
