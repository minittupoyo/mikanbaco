import { render } from "takumi-js";
import { container, text } from "takumi-js/helpers";

const fontModules = import.meta.glob<string>(
	"/node_modules/@fontsource-variable/noto-sans-jp/files/*-wght-normal.woff2",
	{ query: "?inline", import: "default" },
);

let fonts: Promise<{ name: string; data: ArrayBuffer }[]> | undefined;
const loadFonts = () =>
	(fonts ??= Promise.all(
		Object.values(fontModules).map(async (load) => ({
			name: "Noto Sans JP",
			data: await (await fetch(await load())).arrayBuffer(),
		})),
	));

export async function renderOgImage({ title }: { title: string }) {
	const node = container({
		style: {
			width: "100%",
			height: "100%",
			display: "flex",
			flexDirection: "column",
			justifyContent: "space-between",
			padding: 72,
			backgroundColor: "#fff7ed",
			borderTop: "16px solid #f97316",
			fontFamily: "Noto Sans JP",
			color: "#18181b",
		},
		children: [
			container({
				style: { display: "flex", flex: 1, alignItems: "center" },
				children: [
					text(title, {
						fontSize: 64,
						fontWeight: 700,
						lineHeight: 1.3,
						lineClamp: 3,
					}),
				],
			}),
			container({
				style: { display: "flex", justifyContent: "space-between", alignItems: "center" },
				children: [
					text("みかんばこ", { fontSize: 36, fontWeight: 700, color: "#ea580c" }),
					text("mikanba.com", { fontSize: 28, color: "#71717a" }),
				],
			}),
		],
	});

	return render(node, { width: 1200, height: 630, fonts: await loadFonts() });
}
