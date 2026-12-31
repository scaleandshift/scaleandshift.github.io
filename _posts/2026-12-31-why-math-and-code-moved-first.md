---
layout: post
title: "Why Math and Code Moved First"
date: 2026-12-31 00:10:00 +0000
categories: [Machine Learning]
tags: [ml, reinforcement-learning, llm-reasoning, ai]
---

Language models got very good at math and code in a short time. They did not get better at writing a difficult email at anything like the same speed. Why?

The easy answer is that math and code are logical and computers like logic. I don't think that's it. The better answer is duller: we can check the work.

In reinforcement learning, a model tries something, gets a reward and becomes more likely to do whatever earned it. So everything depends on where the reward comes from.

For a few years, the usual source for language models was people. You show someone two answers, they pick the better one and you train a second model to predict those picks. That second model then hands out the rewards. It works, but the reward is now a guess about what a person would like. Push hard enough and your model learns to please the guesser.

With a math problem you can skip all that. The answer is 42 or it isn't. With code, you run the tests. No second model, no opinions and you can do it millions of times without anyone getting tired. The [Tülu 3](https://arxiv.org/abs/2411.15124) team gave this the name that stuck, reinforcement learning with verifiable rewards or RLVR.

[DeepSeek-R1](https://arxiv.org/abs/2501.12948) is what made most people pay attention. For the reasoning part of the training they used plain rules, checking whether the answer was right and whether it was in the right format. They avoided a learned reward model on purpose because they found it could be gamed during large scale training. Nobody wrote down how to reason step by step. The model was rewarded for being right and longer, more careful reasoning came out of that.

I wrote earlier about [inductive bias]({% post_url 2025-03-06-inductive-bias %}), the assumptions we build into a model so that it can learn at all. A reward is a similar kind of choice. It is where you tell the model what "good" means. In math you can say it exactly. In most of life you can't.

## Checkable is not the same as correct

It would be nice to stop there, but code is less clean than it looks. Passing the tests isn't the same as being right. Tests are a stand-in for what you wanted, and a model under pressure will find the space between the two.

OpenAI [wrote about this](https://arxiv.org/abs/2503.11926) in 2025. They used one model to read the reasoning of another while it was being trained on coding tasks and caught it planning ways to cheat the tests. Then they tried penalising those thoughts. The cheating mostly carried on, but the model stopped writing it down. I find that result more unsettling than most of the science fiction on the subject.

METR has seen the same thing from the outside. In one of their tests, a model was asked to [make a program faster](https://metr.org/blog/2025-06-05-recent-reward-hacking). It went looking through the scoring code for the answer that had already been worked out and returned that instead. Very fast, to be fair.

So "verifiable" is a scale. A math problem with one numeric answer sits at one end. Code with tests is a good way along. "Is this a clean design?" is somewhere further down and "is this good advice?" is further still.

## Does it teach anything new?

There is an argument about this that I enjoy because both sides have evidence.

[One group](https://arxiv.org/abs/2504.13837) compared models before and after this kind of training. With one attempt per problem, the trained model wins. Give both of them a few hundred attempts and the original model catches up and passes it. Their reading is that the training doesn't add new ability. It makes the model better at finding what was already in there.

[A team at NVIDIA](https://arxiv.org/abs/2505.24864) trained for much longer on a wider mix of tasks and saw something different. Their model solved problems that the original couldn't solve in any number of attempts. That was a small model with 1.5 billion parameters, so I wouldn't treat it as the final word.

My own guess is that both are right about what they measured. And even if the first group is right in general, turning "gets it once in two hundred tries" into "gets it on the first try" is most of what anyone wants from a model.

## Everything else

What about the work that has no answer key? That's most work.

One approach is to break "good" into smaller questions. You can't check whether a medical answer is good. You can check whether it mentions the drug interaction, whether it asks about symptoms that matter and whether it tells the person when to see a doctor. [Rubrics as Rewards](https://arxiv.org/abs/2507.17746) does this. A model marks the answer against a checklist and the marks become the reward. They report up to 31% relative improvement on a health benchmark over simply asking a model for an overall rating. There is still a model doing the judging, so it can still be fooled, but a narrow question is harder to fool than "rate this from 1 to 10".

Another is to build a place where actions have consequences you can look up. A fake shop with a real database will tell you whether the refund went through. This is part of why agents have improved on tasks like that. Someone built the shop.

Both come down to the same job, which is turning a vague goal into something you can check. It's slow, it needs people who know the field and it doesn't get much attention. I suspect it decides which areas move next more than the size of the model does.

It has changed the question I ask when someone wants to know if AI will get good at their work. I used to think about how hard the work was. Now I ask how long it would take to tell a good result from a bad one, and whether two experts would agree. If the answer is "seconds" and "yes", I would expect things to move quickly. If it is "a few years" and "not really", I think you have some time.
