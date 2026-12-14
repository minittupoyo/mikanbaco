import { getCollection } from "astro:content";

export async function getPosts() {
	return (await getCollection("blog", ({ data }) => !data.draft)).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf()
	);
}

const dateFormat = new Intl.DateTimeFormat("ja-JP", {
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

export const formatDate = (d: Date) => dateFormat.format(d);
