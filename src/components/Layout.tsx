import type { ReactNode } from "react";

interface LayoutProps {
	children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
	return (
		<div className="min-h-screen bg-midnight text-frost">
			<div className="pointer-events-none fixed inset-0 overflow-hidden">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.2),rgba(15,23,42,0.7)_55%,rgba(15,23,42,0.95))]" />
				<div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45),rgba(15,23,42,0))] blur-3xl" />
				<div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.35),rgba(15,23,42,0))] blur-3xl" />
				<div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(219,234,254,0.6)_1px,transparent_1px)] [background-size:18px_18px]" />
				<div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(15,23,42,0.15),rgba(15,23,42,0.7))]" />
			</div>
			<div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-14 sm:px-10">{children}</div>
		</div>
	);
}
