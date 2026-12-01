import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const json = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
test("blog posts have unique slugs and required metadata", async () => { const data=await json("../src/data/blog.json"); const slugs=data.posts.map(p=>p.slug); assert.equal(new Set(slugs).size,slugs.length); for(const post of data.posts){assert.ok(post.title);assert.ok(post.date);assert.ok(post.cover);assert.ok(Array.isArray(post.tags));} });
test("project collection has unique slugs and cover assets", async () => { const data=await json("../src/data/projects.json"); const slugs=data.projects.map(p=>p.slug); assert.equal(new Set(slugs).size,slugs.length); for(const p of data.projects){assert.ok(p.title);assert.ok(p.cover.startsWith("/images/"));} });
test("CMS fixture declares bilingual collections and media paths", async () => { const config=await json("../cms.config.json"); assert.deepEqual(config.locales,["en","fa"]); assert.ok(config.collections.some(c=>c.type==="markdown")); assert.equal(config.media.fontDirectory,"public/fonts"); });
