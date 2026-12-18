import type { APIRoute, GetStaticPaths } from "astro";
import { getPosts } from "@/lib/posts";
import { renderOgImage } from "@/lib/og";

export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return posts.map((post) => ({
		params: { id: post.id },
		props: { title: post.data.title },
	}));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const png = await renderOgImage({ title: props.title });
	return new Response(png, { headers: { "Content-Type": "image/png" } });
};
