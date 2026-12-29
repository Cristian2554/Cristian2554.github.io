---
# TEMPLATE: copy this file, rename it (lowercase-with-hyphens.md) and edit.
# The file name becomes the address: my-first-post.md -> /blog/my-first-post/
title: 'My initial thoughts on AI for Game Development'
date: 2026-12-29            # YYYY-MM-DD, newest posts are listed first
summary: 'After a couple of months of incorporating AI into my life, I put my thoughts on "paper" on what it means for Game Development.'
tag: gamedev                # gamedev, piano or life
draft: false                # true = only in your local preview. Set to false to publish.
---

After a couple of months of incorporating AI into my life, I decided that it was a good idea to put my thoughts on "paper" on what it means for Game Development. For whoever is reading this: first, hi, second, my goal is not to motivate you or persuade you to use or not use AI for Game Development. This is just my own process of organizing my thoughts and putting them out there. Who knows, they might be useful for someone else. 

## Who am I?
I'm a Systems Engineer and have been in the Game Development Industry for around 10 years, mostly as a Programmer or a lead programmer. Unreal Engine has been my main tool for years, starting in the late versions of Unreal Engine 3 but mostly with the whole 4 family, but I have used other engines for side projects like Unity or Game Maker. I really liked Unreal from the beginning, to the point of recommending it to everyone that wanted to get into Game Development, since you would be learning a state-of-the-art engine while also learning C++, which was easily transferable to other proprietary engines. 

I was one of those mad when I heard that Unreal Engine was moving away from Blueprints and even C++ in the next major version. One of the things that I liked about it was that much of the work was adoptable by other non technical profiles using blueprints and many other tools that programmers would have to build or adapt otherwise. At that time, AI wasn't any more than a chat bot or a fancy auto complete tool I used in Rider, so it didn't make sense to lose that flexibility. 

Then coding agents became better, and I decided to give one of them a go. So I got a Claude subscription and checked what all the fuss was about. 

## Unreal Engine and AI
I make games as a hobby while out of work (Yeah, I'm one of those guys), so a side project I had in Unreal Engine was a natural fit for my experiments. At the time, Unreal's MCP wasn't that useful (Or I wasn't smart enough to make it work well enough), so I decided to work only on the code. 

At the beginning I used it basically as another chatbot but with access to my code base, asking questions about it or to give me its opinion on the code I had just written. It didn't take long to see that I was just holding it back, so I started to give more context and responsibilities and saw that it was making features faster than I ever expected. There was a major blocker though, Blueprints and the Engine itself. Claude would constantly stop to ask me to compile or would interrupt my work with a side issue it was looking at and any changes to Blueprints had to be done by myself. So it was a speed-up, but nothing groundbreaking. 

Then I was able to make the MCP work better and things got weirder. It could do basically anything I wanted it to do. While there was still some awkwardness with the compiling process and handling binaries, things like Editor tools, and even entire features became trivial. We even reached a point where we had basically no work left for us to do and needed to do more iterations of the game before it made sense to continue coding. 

This idle time made me think about the whole process. There was a clear line in my mind where code ends and Blueprints begin, as well as a clear distinction between every role in Game Development. So I asked myself some questions: What is the workflow of Game Development in the AI era? Can I make a game in an engine I had never worked on before? Where are humans giving value with these tools at our side?

Well, there was just one way to find out. 

## Godot Project
I picked Godot because of its open source nature and the simple fact that I had wanted to try it for a while but just didn't have time for it. So I decided to start a new project where you combine a third person action RPG with extraction shooter mechanics. Besides making the game itself, the goal was also to learn how to combine AI and Game development in an engine I was not familiar with.  

Since I had mentioned at some point to Claude that I wanted to learn game programming with Godot, it kept on acting as a teacher. Despite my firm belief that AI will be an important part of learning in the future, it was simply too slow to prove the flow of real Game Development. So, naturally, I gave Claude totally different instructions by telling it to just do all the work and show me later. It was definitely faster then, but I started to notice clear code smells that were ok for it in the current context but would not be allowed at any Game Studio today. 

After some research on good practices that other people use while working with AI on software, I started to divide and conquer:

1. Divide the Project in Big Milestones. These are seen as release patches if the game were to be live. 
2. Divide these Milestones into Specs following Spec Driven Development.
3. Divide these specs into tickets and define dependencies between them. 

This flow made it extremely easy to work with AI. It is based on Matt Pocock's workflow with some modifications due to the nature of Game Development. 

Games are not just software, so they can work but still not be fun enough, and while I'm not an expert in Godot, I understand game architecture and can differentiate something that works versus something that will keep on breaking. During the spec definition I told Claude where I need to be involved to check that we didn't miss anything and that the gameplay doesn't feel bad. Then we reserve time at the end for architecture verification. Both me and an agent verify the code structure by looking at diagrams, modules and patterns. Finally I do a final code review, focusing only on core classes and flows, always assuming that Claude is a better Godot programmer than I am. This combined with rigorous Test Driven Development makes me more confident that we are building something that can last and grow. 

I also found that Godot's architecture and structure make it very easy to work with AI, allowing me to create new branches, worktrees and changes with no effort. Since projects are very light, I can have basically as many as I want on different worktrees, each running a different task with an agent and making sure they don't collide with each other. The direction Unreal Engine is going makes much more sense now, and I'm interested to see what the next major version looks like. 

## Agentic Game Development
These days you can always find someone that either tells you that you are using too much or not enough AI. I consider my current flow a light usage of it, since things are fairly linear and depend on me to move them forward. However, as the project evolves, there are more and more things that can be parallelized. I created base guidelines for every feature to ensure that there is proper documentation, testing tools and tests, which gives me confidence that if something breaks due to many things moving at the same time, we'll be able to catch it. 

You could also say that I could remove myself from many parts of the workflow to speed things up. And while this is true, I think you will start losing control of the product you are making and start to make what the AI wants, which is basically anything it was trained on. With all its benefits, AI is still quite short sighted and has no concept of taste, so we still have some place there. 

I've been briefly exploring asset generation as well. All 3D models, animations and sound effects have been done with Claude and the respective MCP. I have only been making placeholder assets, which will be really useful when we need to create a list of all the final things we need in order to have a proper game. However, I'm interested in exploring things like Tripo or Meshy to have these made with agents as well, but I do think that that is where I'll start to see a lack of Artistic Cohesion. I'm not an artist, so I can't help with that. 

I will be talking about it here, though, regardless of the result. 

## Where are we going?
The only thing I know for sure is that I have no idea what the industry will look like a year from now, and anyone that claims they do probably wants to sell you something. However, I do think that Game Studios will steer towards smaller teams with experts on each field, be it Software Engineering, Game Design or Art. Each will own the pipeline of at least two games at the same time while being supported by their respective AI Agents. What we know now as AA quality will be served by teams of this size with shorter development cycles. 

I believe also that quality will be mandatory. I don't see Game Dev studios that are fully integrated with AI shipping games that they think are not fun just because they've been working on them for too long and they have to ship something. If we reach that point, we can quickly recover or steer the project. I don't think that quality game studios will reduce the number of iterations and polish; they will just happen faster. 

Seeing many non-devs making games with AI has shown me that you can create a small gameplay experience, but making a game that sticks and lasts still requires an iteration cycle that can be soul crushing for many. The market for fast fashion-like games will emerge, but I think people will still crave quality games. Some of those new devs will survive the cycle, learn and ship actual great games, the same way many of us started many years ago. So to those, I salute you, welcome to Game Development. 

However, there will be many more of us, releasing many more games than ever before. Saturation is definitely an issue, and it's only going to get worse, so making your game stand out will be an even steeper mountain to climb. My guess is that we will rely more on word-of-mouth marketing and that we will have to reduce our costs to minimums. But this is something only time will tell. 

As I said in the beginning, these are just my thoughts. I find it useful (And kind of cathartic) to write my thoughts as I explore this new technology. The more we talk about it the easier it'll get, so feel free to reach out. 

Next I'll go deeper into my development cycle and how a new feature is built, as well as the tools and skills I have made along the way. 

Cheers!
