import { config, fields, collection } from "@keystatic/core";

export default config({
    storage: {
        kind: "local"
    },
    collections: {
        blog: collection({
            label: "ブログ",
            slugField: "title",
            path: "content/blog/**/",
            format: { contentField: "content" },
            entryLayout: "content",
            columns: ["title", "date"],
            schema: {
                title: fields.slug({ name: { label: "タイトル" } }),
                description: fields.text({ label: "説明", multiline: false }),
                date: fields.date({ label: "公開日", defaultValue: { kind: "today" } }),
                tags: fields.array(fields.text({ label: "タグ" }), {
                    label: "タグ一覧",
                    itemLabel: (props) => props.value
                }),
                emoji: fields.text({ label: "絵文字", defaultValue: "😘" }),
                draft: fields.checkbox({ label: "下書き", defaultValue: false }),
                content: fields.mdx({
                    label: "本文",
                    extension: "md",
                    options: {
                        image: {
                            directory: "content/assets/images/blog",
                            publicPath: "../../assets/images/blog/",
                            transformFilename(originalFilename) {
                                return `${Math.random().toString(16).substring(2,7)}_${originalFilename}`
                            }
                        }
                    }
                })
            }
        })
    }
})
