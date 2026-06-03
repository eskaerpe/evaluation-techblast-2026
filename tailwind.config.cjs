/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				display: ["Bricolage Grotesque", "sans-serif"],
				body: ["IBM Plex Sans", "system-ui", "sans-serif"],
			},
			colors: {
				midnight: "#0F172A",
				navy: "#1E293B",
				bncc: "#2563EB",
				glow: "#60A5FA",
				cloud: "#DBEAFE",
				frost: "#F8FAFC",
			},
			boxShadow: {
				soft: "0 24px 60px -40px rgba(15, 23, 42, 0.7)",
				glow: "0 24px 70px -40px rgba(37, 99, 235, 0.65)",
			},
		},
	},
	plugins: [],
};
