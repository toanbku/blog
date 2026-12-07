---
title: The old way of selling software is done
date: 2026-12-07
summary: A paid app went free two months after launch. I don't think it's a one-off. I think it's where all of software pricing is heading.
---

On December 6, VMPal went free.

If you haven't heard of it: VMPal is a virtual machine app from the team behind TablePlus. You run macOS, Windows and Linux machines on your computer, and it has the pieces AI agents need, like sandboxes and MCP. It launched about two months earlier with the same model TablePlus has used for years: buy a license once, pay again if you want another year of updates.

By the team's own account, it worked. They say revenue passed $100,000 in the first two months. And then they made it free anyway.

The post explaining why is honest. Their costs are around $30,000 a month, for servers, tools and developers. Individuals, students, teachers and non-profits now pay nothing, even for commercial work. Companies pay $6 per device per month for a plan called Fleet, which manages every machine and its VMs from the cloud. People who already bought a license get five years of Fleet for as many computers as their license covers. They say they are seriously thinking about open source. One line stuck with me:

> "This is a long-term commitment, not a promotion."

Their post doesn't mention it, but around the same time another app with a very similar pitch was growing: virtual machines on your Mac, built for people and their AI agents. I'll leave its name out. This post isn't about either team. What matters is what happened to its pricing: it opened an invite-only beta in late October, went open source in early December, and on December 6, the same day VMPal went free, it changed its free plan to cover work use too, while still selling paid plans. Its own notes on that change say it plainly: free VM apps for the Mac now include work.

Two teams landing on the same idea at the same time isn't strange anymore. Everyone reads the same news about agents, everyone has the same tools, and the time from idea to working app is now weeks. When an idea is good and building is cheap, nobody gets it to themselves for long. That's what this post is really about. VMPal is just the clearest example I've seen up close.

```figure Two VM apps for AI agents, fall 2026. Public dates only.
 early Oct   VMPal launches
     │       paid license
     │
 late Oct    another VM app opens a beta
     │       invite only
     │
 early Dec   the other app goes open source
     │
 Dec 6       VMPal: free for people,
             paid for teams

             the other app: free plan now
             covers work use too
```

Look where both ended up. Same day, same shape: free for the person at the keyboard, and a paid tier for whoever wants more.

I read all of this in a group chat, and my first feeling was simple: things aren't like they used to be. Not for VMPal, not for anyone selling software. The traditional way of selling it just doesn't work the way it used to.

This post is me trying to say why.

## How we used to sell software

For most of my life, selling software meant selling copies.

You spent a year building something. You put it in a box, or later on a website, and you charged for it. When you had a big new version, you charged again for the upgrade. Photoshop, Office, Windows, most of the apps I grew up with: they all worked like this.

Then, around 2013, the industry moved to subscriptions. In May 2013 [Adobe announced](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite) there would be no new Creative Suite, and new versions of Photoshop and the rest would only come through a Creative Cloud subscription. In 2015 JetBrains moved its IDEs to subscriptions too, and after a lot of anger from users it [added a "perpetual fallback" license](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/): pay for a full year, and you can keep using the version from when that year started, even if you stop paying. In 2016 Sketch [switched to a $99 license that includes one year of updates](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), the same shape TablePlus and VMPal started with.

```figure Three ways of charging for the same app.
   1995 ─────────────── 2013 ─────────────── 2026 ──────>

   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
   │   LICENSE    │   │ SUBSCRIPTION │   │      ?       │
   │              │   │              │   │              │
   │  pay once    │   │  pay monthly │   │  free for    │
   │  pay again   │   │  for access  │   │  you, paid   │
   │  for v2, v3  │   │  + updates   │   │  for the     │
   │              │   │              │   │  company     │
   └──────────────┘   └──────────────┘   └──────────────┘
      "a product"       "a service"        "a relationship"
```

All of these models have one thing in common. They charge for **the code**. The code was hard to write, so the code was worth money. If you wanted the thing, you couldn't easily make it yourself, and you couldn't easily find someone who would give it to you for free.

That second part is what changed.

## Building got cheap

Building software used to be the expensive part. A small, polished Mac app was a year of work for two or three good people. Even if someone liked your idea, cloning it meant spending the same year. By the time they shipped, you were already on version 2.

That year was your moat. Not your patents, not your brand. Just the plain fact that doing the work takes time.

That time is shrinking fast, and this part isn't a feeling. There's data.

METR, a research group that tests AI models, measures how long a software task an AI agent can finish on its own, counted in how long the same task takes a skilled human. In 2019, GPT-2 could do tasks that take a person a few seconds. In 2023, GPT-4 got to about four minutes. By late 2025, Claude Opus 4.5 was at about five hours. Their 2025 paper found this number "has been doubling approximately every 7 months for the last 6 years." In their November 2026 update, on a set that adds new, harder tasks, it's doubling roughly every 3.6 months.

```figure How long a task (in human time) AI agents can finish alone, half of the time. Each ━ is one doubling. Data: METR. *METR says results above 16 hours aren't reliable on its current tasks.
 2019  GPT-2                                  3 sec
 2022  GPT-3.5                 ━━━            36 sec
 2023  GPT-4                   ━━━━━━         4 min
 2024  Claude 3.5 Sonnet (new) ━━━━━━━━━      21 min
 2025  Claude 3.7 Sonnet       ━━━━━━━━━━     1 hour
 2025  GPT-5                   ━━━━━━━━━━━━   3.4 hours
 2025  Claude Opus 4.5         ━━━━━━━━━━━━   4.9 hours
 2026  Claude Mythos Preview   ━━━━━━━━━━━━━━ ~17 hours*
```

Running these models got cheap too. Stanford's AI Index 2025 found that using a model as good as GPT-3.5 cost $20 per million tokens in November 2022 and $0.07 in October 2024. That's more than 280 times cheaper in under two years.

And it shows up in real work. In a 2022 experiment by researchers from Microsoft, GitHub and MIT, developers using Copilot built an HTTP server in JavaScript 55.8% faster than developers without it. Look at what the task was: a small, new, well-defined thing, built from scratch. That's exactly what making a new version of someone else's idea looks like.

Put together, a solo developer with a couple of AI agents can now get a working version of most apps in weeks. Not a perfect version. But a working one, good enough to post on GitHub and Product Hunt, good enough for a lot of people to say "why would I pay for the other one?"

When making something gets cheaper than what you charge for it, the price doesn't hold. Somebody will give it away, because giving it away is now cheap for them too. They want the stars, the followers, the portfolio piece, the job offer. Their reasons don't need to make sense to you. They only need to exist.

So a $99 license isn't competing with another $99 license anymore. It's competing with free, and free arrives in weeks, not years.

## Squeezed from three sides

It isn't only free alternatives. When I look at the whole market, a paid app gets squeezed from three directions at once.

```figure The paid app in the middle, and what's pushing on it.
                     ┌─────────────────────┐
                     │  the platform adds  │
                     │  your feature for   │
                     │  free (Apple, MS,   │
                     │  Google, Notion...) │
                     └──────────┬──────────┘
                                v
   ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
   │ AI agents do  │    │               │    │ free and open │
   │ the work, so  │───>│   YOUR PAID   │<───│ source apps   │
   │ "per seat"    │    │      APP      │    │ show up in    │
   │ stops making  │    │               │    │ weeks         │
   │ sense         │    └───────────────┘    └───────────────┘
   └───────────────┘
```

**From one side: free alternatives.** They're everywhere now. A good terminal, a good screenshot tool, a good menu bar app, a good note app: for nearly every paid one there is now a free one that's "basically the same". Users are not stupid. They notice.

**From above: the platform.** Mac developers have a word for when Apple builds your app into macOS: being "sherlocked". It's an old problem, but it got faster. The big companies have the same AI tools everyone else has, plus all the users. If your app is one feature, it's one keynote away from being a checkbox in Settings.

**From the other side: the agents.** A lot of software is sold per seat: one person, one license. But more and more of the work is done by agents, not people. If one person with five agents does the work of a team, do you charge for one seat or six? You can already see companies giving up on seats. Intercom charges for its AI support agent, Fin, per outcome, like a resolved conversation, not per seat. Only the humans on the team still need a seat. Charging for the person in the chair only works while there's a person in the chair.

## Everyone is tired of subscriptions

The obvious answer to "people won't pay once" was "make them pay every month". That worked for a decade. It's working less now.

Look at your own bank statement. A music app, a video app or three, cloud storage, a password manager, an AI chatbot, maybe two. Each one is "only" $5 or $10 or $20. Together they're real money, and every new app that asks for a subscription has to fight all the others for a spot on that list.

The ones that survive have a clear reason to charge every month: they cost money every month. Servers, storage, AI models. Cursor learned that the hard way. In June 2025 it switched its $20 Pro plan from 500 requests a month to $20 of included usage, because newer models can burn far more tokens on a single request. Users were hit with charges they didn't expect, and in July the company apologized and offered refunds for the surprise charges. People will pay for what something costs to run. They just hate not knowing what they'll pay.

A local app that runs entirely on my laptop is a harder sell. It doesn't cost you anything when I open it, so why is it costing me something every month? People ask that out loud now.

## So where did the money go?

The value didn't disappear. It moved. Almost every pricing model that still works charges for something other than the code itself:

```figure Real pricing models that don't charge for the code.
 WHAT YOU PAY FOR     EXAMPLE
 ───────────────────  ─────────────────────────────────
 the running service  Obsidian: the app is free,
                      Sync (from $4/mo) and
                      Publish (from $8/mo) are paid

 the company          Docker Desktop: free under 250
                      employees and $10M revenue,
                      paid above that

 the result           Intercom Fin: $0.99 per
                      outcome, like a resolved chat

 the team             no price tag (see next section)
```

- **The running service.** Obsidian is a free app, and you pay for Sync and Publish, the parts that need their servers. The app is the door, the service is the room.
- **The company, not the person.** Docker Desktop started charging in 2021, but only companies with 250 or more employees or $10M or more in revenue. Everyone else still uses it free. The research firm [Sacra estimates](https://sacra.com/research/docker-plg-pivot/) Docker's annual recurring revenue grew from about $11M in late 2020 to about $135M at the end of 2022, as it started charging businesses for Docker Desktop and Docker Hub. VMPal's Fleet is the same idea. A person might not pay for a VM app, but a company with 200 laptops will happily pay to manage them, with audit logs, security checks and recovery keys.
- **The result.** Pay per thing done, not per person who logs in. This is where agents are pushing everything.
- **The team.** This one doesn't show up on any pricing page, but I think it's the most important.

The clearest sign of this shift landed the same week VMPal went free, from the company that taught a lot of developers to subscribe in the first place. On November 30, 2026, JetBrains [announced that subscription prices go up](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/) on February 1, 2027, for its IDEs, .NET tools and the All Products Pack. Its reason, in its own words: "Our costs keep going up." For a company, [IntelliJ IDEA Ultimate](https://www.jetbrains.com/idea/buy/) goes from $719 to $785 per user per year, and the All Products Pack from $979 to $1,069. Right after, it [announced a voluntary departure program](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/) and a smaller team, saying AI is changing what customers need from them.

Then look at what it's building next. [JetBrains Air](https://www.jetbrains.com/air/) works with other companies' agents, like Claude Agent and Codex. You can bring your own AI subscription or API keys, or buy JetBrains AI credits billed at public API rates. What JetBrains sells is everything around the agents: shared cloud environments where a team's agents run (Air Teams, still in early access), and for companies, one place to decide who can use which models and agents, set spending limits, and see what it all costs (Air Governance, with a free basic plan and a [$20 per seat per month Business plan](https://www.jetbrains.com/help/air/plans-and-pricing.html)). The company that sold the editor is now selling the room the agents work in.

## Why I'd still pick VMPal

When a free, open source option showed up, my honest reaction was: I'd still use VMPal. Not because it's better on some feature list. Because the TablePlus team has a reputation. They've shipped a database client for years, it's fast, it doesn't break, they answer emails. I trust them more.

That's not a small thing. A virtual machine app touches everything on my computer. It holds whole operating systems, my files, the keys my agents use. When I pick one, I'm not picking code. I'm picking the people who will still be fixing it in three years, when macOS changes something and everything breaks the week before a deadline.

```figure Any new app can ship its features in weeks. Most of this can't be shipped.
   ┌────────────────────────────────────────────────────┐
   │  what a new app has on day one                     │
   │    + the features                                  │
   │    + a nice landing page                           │
   │    + a GitHub repo                                 │
   ├────────────────────────────────────────────────────┤
   │  what takes years                                  │
   │    · a track record of not breaking                │
   │    · people who answer when it does                │
   │    · a reason to believe it'll exist next year     │
   │    · a name people already know                    │
   └────────────────────────────────────────────────────┘
```

There's data for this side too, and it surprised me. In 2025, METR ran a randomized trial with 16 experienced open-source developers, working on real issues in large, mature projects they had worked on for years. With AI tools allowed, they took 19% longer. Before starting, they expected to be 24% faster. Afterwards, they still believed they had been 20% faster.

That's one study, on early-2025 tools, and METR is careful not to claim it applies to most developers. They ran it again with newer tools from August 2025, and in February 2026 [said the new data is too unreliable](https://metr.org/blog/2026-02-24-uplift-update/) to give a clear answer: more and more developers don't want to work without AI, so they skip the study or hold back tasks. METR thinks people are probably faster now than in early 2025. So I won't lean on the exact number. But put it next to the Copilot study and the shape is hard to miss. AI is great at the first version of something new. On years-old code that people depend on, it was a much less sure thing, and in that study it even slowed people down. The first version is what a new app has. The years-old code is what a trusted team has.

AI made writing code cheap. It didn't make keeping a promise cheap. Showing up every week for years, fixing the boring bugs, keeping a product alive after the launch tweet: that's still slow and still expensive, and that's what people end up paying for, even when the download is free.

So when VMPal went free, I don't read it as them losing. I read it as a team that understood, very early, that their license was the weakest thing they owned, and their name was the strongest.

## What I'd do if I were selling software now

I make things too, so I've been thinking about what this means in practice. This is where I've landed for now:

1. **Assume you'll be copied in weeks.** Not years. Plan the business for the day after the clone shows up, not for the world where it doesn't.
2. **Give away what spreads.** The part a single person uses, on their own machine, for their own work, should probably be free. That's your marketing now. Every free user is a person who might bring it to work.
3. **Charge for what's expensive to copy.** Running servers, syncing data, managing a fleet, compliance, support with real humans. Things that cost you money every month are things you can charge for every month without feeling like a scam.
4. **Charge companies, not people.** People are tired of subscriptions. Companies are used to paying for tools, and they pay for control: admin panels, audit logs, SSO, invoices.
5. **Build a name.** Ship in public, answer every email, don't break things. Reputation is the one moat a weekend clone can't fork.
6. **Move fast anyway.** Speed doesn't protect you forever, but being first and being good still buys you a few months. Use them to build the things above.

## What I'm still not sure about

I don't want to pretend this is all solved. A few things bug me.

Free plus a team plan is a bet. VMPal says its costs are about $30,000 a month. That's a lot of $6 devices. If companies don't show up, someone has to pay, and the usual fallback is ads, data, or shutting down. To their credit, the VMPal post says plainly how they plan to pay for it, instead of leaving people to guess. Most free things never say.

It's also harder for the small guy. A team with a known name can go free and live off trust. A solo developer with a great new app and no name yet? The old license model was actually kind to them: make a good thing, sell copies, done. I'm not sure what replaces that for someone starting from zero.

And maybe software is just going the way of music. Songs used to be things you bought. Now a stream is worth almost nothing, and artists make their money on tours, merch, and fans who care about them as people. Code becomes the song. The team becomes the band. You pay for the band.

I'm not sure that's bad. It might even be more honest. For a long time we pretended software was a thing you could own, like a book. It never really was. It was always a group of people, behind a website, promising to keep something working.

The license just made it easy to forget that. Now it's gone, and the people are all that's left to pay for.

---

### Sources

- Adobe on [MacRumors, May 2013](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite); JetBrains, [Final update on the JetBrains Toolbox announcement](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/), 2015; Sketch, [Versioning, Licensing, and Sketch 4.0](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), 2016.
- VMPal, [Why VMPal is free](https://vmpal.com/blog/why-vmpal-is-free) and [pricing](https://vmpal.com/pricing), December 2026.
- METR, [Measuring AI Ability to Complete Long Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/), March 2025, its [time horizon data](https://metr.org/time-horizons/), and the [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/).
- Stanford HAI, [The 2025 AI Index Report](https://hai.stanford.edu/ai-index/2025-ai-index-report).
- Peng, Kalliamvakou, Cihon, Demirer, [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590), 2023.
- METR, [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), July 2025, and [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/), February 2026.
- Docker, [pricing FAQ](https://www.docker.com/pricing/faq/), and Sacra, [How Docker 2.0 went from $11M to $135M in 2 years](https://sacra.com/research/docker-plg-pivot/) (Sacra's own revenue estimates).
- JetBrains, [JetBrains at 26: Our Priorities](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/), [subscription price increase](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/), [IntelliJ IDEA pricing](https://www.jetbrains.com/idea/buy/), [JetBrains Air](https://www.jetbrains.com/air/) and its [plans and pricing](https://www.jetbrains.com/help/air/plans-and-pricing.html).
- Intercom, [pricing](https://www.intercom.com/pricing) and [Fin AI Agent outcomes](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes).
- Cursor, [Clarifying our pricing](https://cursor.com/blog/june-2025-pricing), and TechCrunch, [Cursor apologizes for unclear pricing changes](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/).
- Obsidian, [pricing](https://obsidian.md/pricing) and [license](https://obsidian.md/license).
