import type { ReactNode } from "react";

interface FormCardProps {
	children: ReactNode;
}

export default function FormCard({ children }: FormCardProps) {
	return <div className="w-full max-w-[720px] rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-8 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:p-10">{children}</div>;
}
