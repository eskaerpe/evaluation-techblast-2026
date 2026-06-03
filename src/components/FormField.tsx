interface FormFieldProps {
	id: string;
	name: string;
	label: string;
	description?: string;
	notice?: string;
	variant?: "default" | "private";
	value: string;
	onChange: (value: string) => void;
}

export default function FormField({ id, name, label, description, notice, variant = "default", value, onChange }: FormFieldProps) {
	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<label
					htmlFor={id}
					className="text-xs font-semibold uppercase tracking-[0.35em] text-cloud/80">
					{label}
				</label>
				{description ? <p className="text-sm leading-relaxed text-frost/70 whitespace-pre-line">{description}</p> : null}
			</div>
			<textarea
				id={id}
				name={name}
				rows={6}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				className={`min-h-[180px] w-full resize-y rounded-2xl border px-4 py-4 text-base leading-relaxed text-frost shadow-[0_18px_40px_-30px_rgba(15,23,42,0.9)] outline-none transition duration-200 placeholder:text-frost/35 focus:ring-4 ${
					variant === "private" ? "border-glow/40 bg-white/5 focus:border-glow focus:ring-glow/30" : "border-white/10 bg-white/10 focus:border-bncc focus:ring-bncc/30"
				}`}></textarea>
			{notice ? <div className={`rounded-2xl border px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${variant === "private" ? "border-glow/50 bg-glow/10 text-cloud" : "border-white/10 bg-white/5 text-cloud/90"}`}>{notice}</div> : null}
		</div>
	);
}
