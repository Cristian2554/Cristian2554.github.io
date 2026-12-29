---
name: publish-post
description: Publish a blog post end to end - push it to main, confirm it is live, then announce it on LinkedIn and X. Use when the owner asks to publish, release or announce a post from src/content/blog.
---

# Publish a post

A post is published when all three stages are done: pushed, reachable, announced. Report each stage separately, and never call it published while one is missing.

## 1. Push to main

1. Identify the post. If more than one draft could be meant, ask.
2. Check the frontmatter: real title and summary (no template text), a valid `tag`, and `date` set to today. The file name is the address, so it must be lowercase-with-hyphens.
3. Do not touch the body. Correct spelling or sentence structure only if the owner asks. Report anything that looks unfinished, such as notes to self or single line breaks that merge paragraphs.
4. Set `draft: false` and run `npm run build`. Confirm `dist/blog/<slug>/index.html` exists.
5. Check that `git config --local user.email` is the `noreply` address. Stage files by name, never `.obsidian/` or other drafts, then commit and push to `main`.

Being asked to publish covers this push. It does not cover unrelated changes in the working tree: ask about those.

## 2. Confirm it is live

Poll `https://cristian2554.github.io/blog/<slug>/` every 10 seconds, for up to 4 minutes, until it returns 200. Then check that:

- the page has the right title
- `/blog/` and `/rss.xml` list the post

If it does not appear, look at `gh run list --limit 1` and fix or report the failure. Do not announce a post that is not live.

## 3. Announce it on LinkedIn and X

1. Draft one announcement per network, following the tone below. Add no claims, numbers or opinions that are not in the post.
   - **LinkedIn:** two or three short paragraphs, then the link.
   - **X:** at most 280 characters. A link counts as 23.
2. Show both exact texts and ask for approval. Being asked to publish is not approval of the text.
3. Once approved, post through Claude in Chrome with the owner's signed-in accounts. Check that the account is the right one and that the text and link are intact before submitting. If it is signed out or the browser is unavailable, hand over the text to paste. Never ask for a password.
4. Submit once. If the result is unclear, look at the profile before trying again, to avoid a double post.
5. Report the URL of each social post.

Profile addresses are in `src/data/site.ts`. If a network is missing there, ask for the address.

### Tone

Short, plain and casual, never pretentious. Say what the post is and what it covers, as if telling a colleague. No big questions, no lofty statements about the industry, no hashtags or calls to engage. A bit of self-deprecation is fine if the post has it. Do not paste the post's more solemn sentences.

Approved examples, for tone and length only:

LinkedIn:

> I've been using AI for game development for a couple of months, so I wrote down what I think about it so far.
>
> It covers moving from Unreal to a Godot project, how I work with agents, and where I think the industry is going (I have no idea, really).
>
> Feel free to reach out if you want to talk about it.

X:

> I've been using AI for game development for a couple of months, so I wrote down what I think about it so far. Including where the industry is going (I have no idea, really).
