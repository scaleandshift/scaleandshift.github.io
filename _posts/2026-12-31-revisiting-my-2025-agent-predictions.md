---
layout: post
title: "Revisiting My 2025 Thoughts on AI Agents"
date: 2026-12-31 00:30:00 +0000
categories: [AI]
tags: [llm, agents, llm-reasoning, ai]
---

In March 2025 I wrote down [some thoughts on agents and reasoning]({% post_url 2025-03-10-agents-and-reasoning %}). Then I went quiet for almost two years, which in AI is long enough for most opinions to go bad.

So before writing anything new, I went back and read that post properly. Some of it held up. Some of it makes me wince a little.

## What held up

I said coding agents would expand because there is plenty of data and because you can run the code and look at the result. That second reason turned out to be the important one. A coding agent can try something, watch it fail and try again without a human in the loop. Very few other jobs give you that kind of feedback for free. I have more to say about this in [a separate post on verifiable rewards]({% post_url 2026-12-31-why-math-and-code-moved-first %}).

I also said that search and browsing data was locked up inside a few big companies and that simulated environments could be a way around it. This one aged well. Alibaba's [WebSailor-V2](https://arxiv.org/abs/2509.13305) trained a web research agent on synthetic questions, using a simulator for quick iteration and a real web environment for the final training. The authors even report that training directly on the benchmark's own test questions gave worse results than training on their synthetic ones. I would not have guessed that.

## What I got wrong

My biggest miss is one word. I said progress would be "steady".

METR measures how long a task can be, in terms of the time a human expert would need, before an AI agent's success rate drops to 50%. When I wrote my post, the best model they had tested was at [around an hour](https://arxiv.org/abs/2503.14499). Their [November 2026 update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) puts public models at up to 27 hours. The two numbers come from different sets of tasks and METR is open about how hard it has become to measure anything at this length, so I wouldn't draw a straight line between them. Still, nobody would call that steady.

Then there is computer use. I wrote that agents would blend into our systems so well that we would stop noticing them. On paper we are getting there. On OSWorld, a popular test of everyday desktop tasks, humans scored about 72%. The best agents are now [reported to be above 85%](https://arxiv.org/abs/2607.26041) on the cleaned up version of it.

But look at what happens when the tasks get longer. [OSWorld 2.0](https://arxiv.org/abs/2606.29537) came out in June with 108 workflows that typically take a person more than an hour and a half. The best agent in the paper finished 20.6% of them. If something fails four times out of five on real work, you are going to notice it.

What I missed is that clicking the right button was never the hard part for long. Staying on track for three hundred steps is.

I was also too quick to say that o1-style models "aren't special". I took one finding, that they were no better at spotting errors in a chain of reasoning, and stretched it into a verdict on the whole approach. The finding was fine. The stretching was mine. Training models with reinforcement learning on problems with checkable answers became one of the main stories of the period and I had filed it under small upgrades.

## Still not sure

I called the context window "the key for reasoning". I would put it differently today. A bigger window helps, but the agents I find convincing don't just hold more. They summarise their own history when it gets long, they write notes to files and they go and look things up again when they need them. That looks less like a bigger memory and more like someone keeping a decent notebook. Whether that is the real answer or a workaround until something better arrives, I don't know.

The other open question is whether any of this makes us faster. In 2025 METR ran a proper trial with 16 experienced open source developers and found that AI tools [made them 19% slower](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), while the developers themselves believed they were 20% faster. METR has since marked that result as out of date. They tried again and ran into a funny problem: many developers didn't want to take part if it meant working without AI, which made the new data hard to trust. METR thinks people probably are faster now. I think so too, but then so did those 16 developers.

If there is a lesson here for me, it is about where I went wrong. I was mostly right about direction and mostly wrong about size. I'll try to remember that the next time I write "incremental".

The next post is about something I skipped entirely in 2025: [how you tell whether an agent is any good]({% post_url 2026-12-31-evaluating-agents %}).
