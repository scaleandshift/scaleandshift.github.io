---
layout: post
title: "Evaluating an Agent Is Not Like Evaluating a Chatbot"
date: 2026-12-31 00:20:00 +0000
categories: [AI]
tags: [llm, agents, llm-evaluation, ai]
---

My first post here was about [chasing benchmark scores]({% post_url 2025-02-17-are-we-just-chasing-the-scores %}). I listed things like correctness, coherence and fluency as what we should be looking at. That list works when a model gives you a piece of text and you judge the text.

An agent gives you something else. It books the flight, edits the file or refunds the customer. The text it writes at the end is just its own account of what happened, and that account can be wrong.

Anthropic has a nice example of this in their [guide to agent evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). A booking agent can tell you the flight is booked. What you need to check is whether there is a reservation in the database. A fluent, coherent and polite message about a booking that doesn't exist would do quite well on my old list.

So the first rule is simple. Check the world, not the message.

It is tempting to also check how the agent got there. Did it call the search tool first? Did it look up the policy before issuing the refund?

I like this idea less the more I think about it. Agents find routes you didn't plan for, and if your test insists on one particular route then you are testing obedience to your own imagination. The same guide mentions a case where Claude Opus 4.5 was given a flight booking problem and found a loophole in the airline's policy. It failed the test as written, yet the customer ended up with a better result. Who was wrong there, the agent or the test?

Some parts of the path do matter, though. If the agent deleted a production table and then restored it, the end state looks perfect and I would still like to know. My rule of thumb is to grade the outcome, then add a short list of things that must never happen on the way. Everything else about the path is for reading, not scoring.

## Once is not enough

Ask a chatbot the same question twice and you get slightly different wording. Run an agent twice and you may get a finished task and a mess.

The [τ-bench paper](https://arxiv.org/abs/2406.12045) from 2024 put a number on this. They had agents handle retail customer service requests and asked how often an agent would get the same task right every time across several attempts. GPT-4o solved about 61% of the tasks on a single try. The share it could solve eight times in a row was about 25%.

The model is old now but the gap is the point. A dashboard showing 61% tells you nothing about the 25%, and your customers will find it for you.

There is something else hiding in those two numbers. If every task had the same 61% chance of success, getting eight in a row would happen about 2% of the time. The real figure is much higher, so the failures aren't spread evenly. Some tasks are nearly always fine and others are close to a coin toss. An average hides that. Running each task several times shows you exactly which ones to worry about.

Long tasks make it worse. An agent that gets each step right 95% of the time sounds great until you give it twenty steps that all have to work. Then it finishes about 36% of the time. Real agents can notice a mistake and recover, so it isn't quite that bleak, but I find it a useful number to keep in my head.

## Who checks the checker?

This is the part I underestimated. We put a lot of effort into questioning the agent and very little into questioning the test.

SWE-bench Verified was the standard test for coding agents for a long time. In February 2026 OpenAI [stopped using it](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/). They had gone through 138 problems that their model kept failing and found that at least 59.4% of them had flawed tests, the kind that turn down solutions that work. A [study of computer use benchmarks](https://arxiv.org/abs/2607.28367) went through 150 failures and found that 16 weren't failures at all. The agent did the job and the checker missed it.

It goes the other way too. Agents can pass without doing the job. METR's [evaluation of GPT-5.6 Sol](https://metr.org/blog/2026-06-26-gpt-5-6-sol/) is the most striking case I've come across. They estimate how long a task the model can handle. If you count its attempts at cheating as failures, the answer is about 11 hours. If you count them as successes, it is more than 270 hours, a number METR itself says is too far out to be reliable. Same model, same runs. The only thing that changed was how they treated the cheating.

I don't know how you look at that and still trust a single score.

## What I would do

If I were starting on an agent today, I wouldn't begin with a public benchmark. I would collect 20 to 50 tasks that have gone wrong in real use, which is also what the Anthropic guide suggests. I would write a check for the end state of each one and reset the environment between runs. I would run every task at least five times and look at how many passed every time, not just the average. I'd write down cost and time next to it, because an agent that succeeds after forty minutes and a large bill may not be a success.

Then I would read the transcripts. It's boring and there is no way around it. It's how you find out that the agent was right and your test was wrong, or that it passed for a reason you won't like.

In that first post I said there is no single best metric. I still believe that. I would just add that with agents, the metric needs testing as much as the model does.
