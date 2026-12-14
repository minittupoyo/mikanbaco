import { defineMdastPlugin } from "satteri";
import { getOgp, type Ogp } from "./ogp";

const isHttp = (url: string) => /^https?:\/\//.test(url);

const esc = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const img = (src: string | undefined, cls: string) =>
	src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" decoding="async">` : "";

function linkCard(o: Ogp) {
	return (
		`<a class="link-card not-prose" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">` +
		img(o.image, "link-card-image") +
		`<span class="link-card-body">` +
		`<span class="link-card-site">${img(o.favicon, "link-card-favicon")}${esc(o.siteName)}</span>` +
		`<span class="link-card-title">${esc(o.title)}</span>` +
		(o.description ? `<span class="link-card-desc">${esc(o.description)}</span>` : "") +
		`</span></a>`
	);
}

function hoverCard(o: Ogp) {
	return (
		`<a class="hover-card not-prose" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1">` +
		img(o.image, "hover-card-image") +
		`<span class="hover-card-title">${esc(o.title)}</span>` +
		(o.description ? `<span class="hover-card-desc">${esc(o.description)}</span>` : "") +
		`<span class="hover-card-site">${img(o.favicon, "hover-card-favicon")}${esc(o.siteName)}</span>` +
		`</a>`
	);
}

/**
 * 単独行のURLはリンクカード、文中の外部リンクはホバーカードにする。
 * OGPを取得できなかったリンクはそのまま残す。
 */
export const linkCardPlugin = defineMdastPlugin({
	name: "link-card",

	async paragraph(node) {
		const [link] = node.children;
		if (node.children.length !== 1 || link.type !== "link" || !isHttp(link.url)) return;
		const [text] = link.children;
		if (link.children.length !== 1 || text.type !== "text" || text.value !== link.url) return;

		const ogp = await getOgp(link.url);
		if (!ogp) return;
		return { type: "html", value: linkCard(ogp) };
	},

	async link(node, ctx) {
		if (!isHttp(node.url)) return;
		const [text] = node.children;
		const bare = node.children.length === 1 && text.type === "text" && text.value === node.url;
		if (bare) return;

		const ogp = await getOgp(node.url);
		if (!ogp) return;
		ctx.replaceNode(node, [
			{ type: "html", value: '<span class="hover-card-root">' },
			node,
			{ type: "html", value: `${hoverCard(ogp)}</span>` },
		]);
	},
});
