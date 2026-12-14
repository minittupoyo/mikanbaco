import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import ogs from "open-graph-scraper";

export interface Ogp {
	url: string;
	title: string;
	description?: string;
	image?: string;
	favicon?: string;
	siteName: string;
}

const CACHE_DIR = join(process.cwd(), "node_modules/.cache/ogp");
const memo = new Map<string, Promise<Ogp | null>>();

const abs = (value: string | undefined, base: string) => {
	if (!value) return undefined;
	try {
		return new URL(value, base).href;
	} catch {
		return undefined;
	}
};

async function scrape(url: string): Promise<Ogp | null> {
	try {
		const { result } = await ogs({ url, timeout: 8 });
		const title = result.ogTitle ?? result.twitterTitle ?? result.dcTitle;
		if (!title) return null;
		const host = new URL(url).hostname;
		return {
			url,
			title,
			description: result.ogDescription ?? result.twitterDescription,
			image: abs(result.ogImage?.[0]?.url ?? result.twitterImage?.[0]?.url, url),
			favicon: abs(result.favicon ?? "/favicon.ico", url),
			siteName: result.ogSiteName ?? host,
		};
	} catch {
		return null;
	}
}

async function load(url: string): Promise<Ogp | null> {
	const file = join(CACHE_DIR, `${createHash("sha1").update(url).digest("hex")}.json`);
	try {
		return JSON.parse(await readFile(file, "utf8"));
	} catch {}

	const data = await scrape(url);
	if (data) {
		await mkdir(CACHE_DIR, { recursive: true });
		await writeFile(file, JSON.stringify(data));
	}
	return data;
}

/** ビルド中は同一URLを1回だけ取得し、成功分はディスクにもキャッシュする */
export function getOgp(url: string) {
	let p = memo.get(url);
	if (!p) memo.set(url, (p = load(url)));
	return p;
}
