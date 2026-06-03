import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import FormCard from "../components/FormCard";
import FormField from "../components/FormField";
import Layout from "../components/Layout";

const stepVariants = {
	active: (direction: number) => ({
		opacity: 1,
		x: 0,
		filter: "blur(0px)",
		transition: { duration: 0.35, ease: "easeOut" },
	}),
	inactive: (direction: number) => ({
		opacity: 0,
		x: direction > 0 ? -24 : 24,
		filter: "blur(2px)",
		transition: { duration: 0.2, ease: "easeIn" },
	}),
};

const formAction = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfF9GckJzh4rU2qDhgZHfV0NFWvEromo0BEppTBgF_cuhaRfg/formResponse";

const steps = [
	{
		id: "pengakuan-dosa",
		name: "entry.1649535922",
		label: "Pengakuan Dosa",
		description:
			"Kamu boleh mengaku dosa atau kesalahan apa pun yang pernah kamu lakukan selama menjadi panitia Techblast 2026.\n\nTenang saja, ini bukan tempat untuk menghakimi siapa pun.\n\nTujuan bagian ini adalah melatih kejujuran terhadap diri sendiri dan membantu kita belajar dari kesalahan yang pernah dilakukan.",
		notice: "WARNING: Bagian ini termasuk evaluasi publik dan dapat dibahas pada sesi evaluasi bersama.",
		variant: "default" as const,
	},
	{
		id: "eval-public",
		name: "entry.1236710250",
		label: "Evaluasi Public",
		description: "Tuliskan evaluasi kamu terhadap Techblast 2026 secara umum.\n\nKamu bisa membahas:\n- pembagian tugas\n- koordinasi antar divisi\n- teknis acara\n- timeline\n- komunikasi\n- workflow kepanitiaan\n\nTidak perlu menahan pendapat selama disampaikan secara konstruktif.",
		notice: "WARNING: Bagian ini termasuk evaluasi publik dan dapat ditampilkan atau dibahas pada sesi evaluasi bersama.",
		variant: "default" as const,
	},
	{
		id: "eval-dpi-mentor",
		name: "entry.2077826251",
		label: "Evaluasi DPI & Mentor",
		description: "Tuliskan evaluasi kamu terhadap:\n\nEvent DPI:\n- Rei\n- Adin\n\nBNCC DPI:\n- Keith\n- Melisa\n\nMentor:\n- Matthew\n- Beatrice\n- Kevin\n\nFokuskan pada bagaimana mereka mendampingi, memimpin, memberikan arahan, dan membantu kamu selama acara berlangsung.",
		notice: "WARNING: Bagian ini termasuk evaluasi publik dan dapat dibahas pada sesi evaluasi bersama.",
		variant: "default" as const,
	},
	{
		id: "apresiasi",
		name: "entry.908389900",
		label: "Apresiasi",
		description: "Kamu boleh memberikan apresiasi kepada siapa pun.\n\nContohnya:\n- teman satu divisi\n- ketua divisi\n- DPI event\n- DPI BNCC\n- mentor\n- panitia lain\n\nApresiasi dapat berupa ucapan terima kasih, pengakuan kontribusi, atau hal positif lain yang layak dihargai.",
		notice: "NOTE: Bagian ini termasuk evaluasi publik dan dapat ditampilkan saat sesi evaluasi bersama.",
		variant: "default" as const,
	},
	{
		id: "eval-private",
		name: "entry.2065718647",
		label: "Evaluasi Private",
		description: "Pada bagian ini kamu bebas memberikan evaluasi terhadap siapa pun secara personal.\n\nKamu boleh menyampaikan kritik, masukan, observasi, maupun feedback yang mungkin tidak nyaman untuk disampaikan secara terbuka.",
		notice: "PRIVATE: Bagian ini bersifat rahasia.\n\nJawaban pada bagian ini:\n- tidak akan dipublikasikan\n- tidak akan ditampilkan saat sesi evaluasi\n- tidak akan dibahas secara umum\n\nFeedback hanya akan diteruskan kepada pihak yang relevan sebagai bahan evaluasi personal.",
		variant: "private" as const,
	},
];

const totalSteps = steps.length;

export default function EvaluationPage() {
	const [currentStep, setCurrentStep] = useState(0);
	const [direction, setDirection] = useState(1);
	const [values, setValues] = useState<Record<string, string>>({
		"pengakuan-dosa": "",
		"eval-public": "",
		"eval-dpi-mentor": "",
		apresiasi: "",
		"eval-private": "",
	});

	const progressStep = useMemo(() => {
		if (currentStep <= 0) {
			return 0;
		}
		if (currentStep > totalSteps) {
			return totalSteps;
		}
		return currentStep;
	}, [currentStep]);

	const progressPercent = Math.round((progressStep / totalSteps) * 100);
	const showProgress = currentStep > 0;
	const isSubmitStep = currentStep === totalSteps + 1;

	const goToStep = (nextStep: number) => {
		setDirection(nextStep > currentStep ? 1 : -1);
		setCurrentStep(nextStep);
	};

	const handleNext = () => {
		if (currentStep < totalSteps + 1) {
			goToStep(currentStep + 1);
		}
	};

	const handleBack = () => {
		if (currentStep > 0) {
			goToStep(currentStep - 1);
		}
	};

	return (
		<Layout>
			<div className="mb-10 flex flex-col gap-6">
				<div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-cloud/70">
					<span>BNCC Techblast 2026</span>
					<span className="rounded-full border border-white/10 px-3 py-1">Evaluation Flow</span>
				</div>
				<h1 className="font-display text-4xl font-semibold text-frost sm:text-5xl">Techblast 2026 Evaluation</h1>
				<p className="max-w-2xl text-base text-cloud/80 sm:text-lg">Berikan evaluasi dan masukan secara jujur dan konstruktif.</p>
			</div>

			<div className="flex flex-1 items-start justify-center">
				<FormCard>
					<form
						action={formAction}
						method="POST"
						className="space-y-8">
						{showProgress ? (
							<div className="space-y-3">
								<div className="flex items-center justify-between text-xs text-cloud/70">
									<span>{`Step ${progressStep} of ${totalSteps}`}</span>
									<span>{`${progressPercent}% Complete`}</span>
								</div>
								<div className="h-2 rounded-full bg-white/10">
									<motion.div
										className="h-2 rounded-full bg-gradient-to-r from-bncc via-glow to-cloud"
										initial={{ width: 0 }}
										animate={{ width: `${progressPercent}%` }}
										transition={{ duration: 0.35 }}
									/>
								</div>
							</div>
						) : null}

						<div className="relative min-h-[700px] pb-10 sm:min-h-[840px]">
							<motion.section
								custom={direction}
								variants={stepVariants}
								initial={false}
								animate={currentStep === 0 ? "active" : "inactive"}
								aria-hidden={currentStep !== 0}
								className={`absolute inset-0 flex flex-col justify-center gap-6 ${currentStep === 0 ? "pointer-events-auto" : "pointer-events-none invisible"}`}>
								<div className="space-y-4">
									<p className="text-xs font-semibold uppercase tracking-[0.4em] text-cloud/70">Welcome</p>
									<h2 className="font-display text-3xl text-frost">Techblast 2026 Evaluation</h2>
									<p className="text-sm leading-relaxed text-cloud/80 whitespace-pre-line">
										Terima kasih telah menjadi bagian dari Techblast 2026.
										{`\n\n`}Form ini dibuat untuk membantu kita belajar, berkembang, dan menjadi lebih baik bersama.
										{`\n\n`}Tidak ada jawaban yang benar atau salah. Tuliskan apa yang benar-benar kamu rasakan.
									</p>
								</div>
							</motion.section>

							{steps.map((step, index) => {
								const stepNumber = index + 1;
								const isActive = currentStep === stepNumber;
								return (
									<motion.section
										key={step.id}
										custom={direction}
										variants={stepVariants}
										initial={false}
										animate={isActive ? "active" : "inactive"}
										aria-hidden={!isActive}
										className={`absolute inset-0 flex flex-col gap-6 ${isActive ? "pointer-events-auto" : "pointer-events-none invisible"}`}>
										{step.variant === "private" ? (
											<div className="rounded-3xl border border-glow/40 bg-navy/70 p-6 shadow-[0_30px_70px_-45px_rgba(37,99,235,0.9)]">
												<div className="mb-4 flex items-center gap-3">
													<span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-glow/15 text-glow">
														<span className="text-lg">L</span>
													</span>
													<div>
														<p className="text-xs uppercase tracking-[0.4em] text-cloud/70">Private</p>
														<p className="text-sm font-semibold text-frost">Confidential Section</p>
													</div>
												</div>
												<FormField
													id={step.id}
													name={step.name}
													label={step.label}
													description={step.description}
													notice={step.notice}
													variant="private"
													value={values[step.id]}
													onChange={(nextValue) => setValues((prev) => ({ ...prev, [step.id]: nextValue }))}
												/>
											</div>
										) : (
											<FormField
												id={step.id}
												name={step.name}
												label={step.label}
												description={step.description}
												notice={step.notice}
												value={values[step.id]}
												onChange={(nextValue) => setValues((prev) => ({ ...prev, [step.id]: nextValue }))}
											/>
										)}
									</motion.section>
								);
							})}

							<motion.section
								custom={direction}
								variants={stepVariants}
								initial={false}
								animate={isSubmitStep ? "active" : "inactive"}
								aria-hidden={!isSubmitStep}
								className={`absolute inset-0 flex flex-col justify-center gap-6 ${isSubmitStep ? "pointer-events-auto" : "pointer-events-none invisible"}`}>
								<div className="space-y-4">
									<p className="text-xs font-semibold uppercase tracking-[0.4em] text-cloud/70">Final Review</p>
									<h2 className="font-display text-3xl text-frost">Kirim Evaluasi</h2>
									<p className="text-sm leading-relaxed text-cloud/80">Terima kasih telah meluangkan waktu untuk memberikan evaluasi. Masukan yang jujur dan konstruktif akan membantu Techblast menjadi lebih baik di masa depan.</p>
								</div>
								<div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-xs text-cloud/70">Periksa kembali jawaban kamu. Jika sudah siap, klik tombol kirim di bawah.</div>
							</motion.section>
						</div>

						<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
							<button
								type="button"
								onClick={handleBack}
								className={`rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-cloud/80 transition hover:border-white/30 hover:text-frost ${currentStep === 0 ? "pointer-events-none opacity-0" : ""}`}>
								Kembali
							</button>

							{currentStep === 0 ? (
								<button
									type="button"
									onClick={handleNext}
									className="rounded-full bg-bncc px-6 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-frost shadow-glow transition hover:-translate-y-0.5 hover:bg-glow">
									Mulai Evaluasi
								</button>
							) : isSubmitStep ? (
								<input
									type="submit"
									value="kirim"
									className="rounded-full bg-bncc px-6 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-frost shadow-glow transition hover:-translate-y-0.5 hover:bg-glow"
								/>
							) : (
								<button
									type="button"
									onClick={handleNext}
									className="rounded-full bg-bncc px-6 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-frost shadow-glow transition hover:-translate-y-0.5 hover:bg-glow">
									{currentStep === totalSteps ? "Review" : "Lanjut"}
								</button>
							)}
						</div>
					</form>
				</FormCard>
			</div>
		</Layout>
	);
}
