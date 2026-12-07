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

One thing up front: I mostly buy and build tools for developers, so that's the world this post knows best. After it went up, readers pushed back on a few points: apps for people who don't code, companies that dodge licenses, agents that skip the screen, and whether trust still works when people ask an AI what to use. They were fair, so I looked into each one. They're near the end.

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

METR, a research group that tests AI models, measures how long a task an AI agent can finish on its own, counted in how long the same task takes a skilled human. In their [November 2026 update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), that length is doubling roughly every 3.6 months. The latest point on their chart is past a full workday.

```figure How long a task (in human time) AI agents can finish alone, half of the time. Each ━ is one doubling from 3 seconds (GPT-2, 2019). Data: METR. *METR says results above 16 hours aren't reliable on its current tasks.
 2023  GPT-4                   ━━━━━━         4 min
 2024  Claude 3.5 Sonnet (new) ━━━━━━━━━      21 min
 2025  Claude 3.7 Sonnet       ━━━━━━━━━━     1 hour
 2025  GPT-5                   ━━━━━━━━━━━━   3.4 hours
 2025  Claude Opus 4.5         ━━━━━━━━━━━━   4.9 hours
 2026  Claude Mythos Preview   ━━━━━━━━━━━━━━ ~17 hours*
```

And it's not only developers building now. Lovable, a tool that builds apps from a chat, [says its users start one million new projects a week](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/). In the first half of 2026, the App Store got [about 560,000 new apps](https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025), double the year before, while downloads grew 2%, according to Sensor Tower.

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

The clearest sign of this shift landed the same week VMPal went free, from the company that taught a lot of developers to subscribe in the first place. On November 30, 2026, JetBrains [announced that subscription prices go up](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/) on February 1, 2027, for its IDEs, .NET tools and the All Products Pack. Its reason, in its own words: "Our costs keep going up." Right after, it [announced a voluntary departure program](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/) and a smaller team, saying AI is changing what customers need from them.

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

I should be honest about my bias here. I know this team. Most people don't know any team. They ask an AI. In a [March 2026 G2 survey](https://learn.g2.com/g2-2026-ai-search-insight-report) of software buyers, half said they now start their research with an AI chatbot more often than with Google.

But the AI doesn't pick out of thin air. It reads what people wrote: reviews, docs, forum threads, news. [Ahrefs looked at 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) and found that how often a brand gets mentioned across the web lined up with showing up in Google's AI Overviews far better than links did. A [study of coding AIs](https://arxiv.org/abs/2503.17181) found they "prioritise familiarity and popularity over suitability." So reputation still matters. It just has a new reader. Years of not breaking things turn into the reviews and posts the AI reads before it answers. A weekend clone doesn't have those yet.

AI made writing code cheap. It didn't make keeping a promise cheap. Showing up every week for years, fixing the boring bugs, keeping a product alive after the launch tweet: that's still slow and still expensive, and that's what people end up paying for, even when the download is free.

So when VMPal went free, I don't read it as them losing. I read it as a team that understood, very early, that their license was the weakest thing they owned, and their name was the strongest.

## When the user is an agent

There's another kind of user now. Some people say the screen doesn't matter anymore, because agents will use apps through MCP instead. MCP is a standard way for an AI to plug into an app, and it's big: by the time it moved to a neutral foundation under the Linux Foundation in December 2025, it was [used by ChatGPT, Gemini, Copilot, Claude and others](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), with more than 10,000 published servers. Salesforce now sells a version of its platform for agents that, in its words, ["don't go to a browser or click through UIs"](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/), and it [charges $0.10 per agent action](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/).

But I don't think the screen is dead. It's just not the only door anymore. Even MCP [added a way for apps to show a UI](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/) inside the chat, because with text alone "every interaction requires another prompt." And people still want the last word: in an [Accenture survey of 25,590 people](https://www.accenture.com/us-en/insights/consulting/talk-my-ai-agent), only 9% would let an agent buy things on its own.

So build two doors: one for the agent doing the work, and one for the person checking it.

## Where I might be wrong

I don't want to pretend this is all solved. Here's what still bugs me, and what readers pushed back on.

Free plus a team plan is a bet. VMPal says its costs are about $30,000 a month. That's a lot of $6 devices. If companies don't show up, someone has to pay, and the usual fallback is ads, data, or shutting down. To their credit, the VMPal post says plainly how they plan to pay for it, instead of leaving people to guess. Most free things never say.

It's also harder for the small guy. A team with a known name can go free and live off trust. A solo developer with a great new app and no name yet? The old license model was actually kind to them: make a good thing, sell copies, done. And if AI recommends what's already familiar, starting from zero just got harder. I'm not sure what replaces that for someone new.

### Apps for people who don't code

Most people can't vibe-code a budget app. True, but they don't have to: someone else already did. [RevenueCat counted](https://www.revenuecat.com/state-of-subscription-apps-2026/) about 2,000 new subscription apps a month in January 2022, and more than 14,700 by January 2026.

Here's the twist. The new apps aren't getting the money. Apps launched in 2025 or later make 3% of subscription revenue. Apps from before 2020 still make 69%. And people are still paying: [Sensor Tower says](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time) they spent $167 billion inside apps in 2025, up 10%. So for these apps the code still sells, as long as it comes with a name people already know. The bigger threat isn't a clone. It's the chat box. In May 2025, Chegg, a homework help app, said its subscribers [fell 31%, to 3.2 million](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry), as students moved to AI tools like ChatGPT.

### "Just price it at half the token cost"

Then it hit me: what if you priced an app at about half of what the AI tokens to clone it would cost? Developers could copy it anyway, so buying would just be the cheaper choice. I ran the numbers. Anthropic says Claude Code costs [about $13 per developer per active day](https://code.claude.com/docs/en/costs). One developer [published their bill](https://drewhoover.com/blog/building-a-website-with-claude-code-token-cost/) for eleven days of building a website: $986 at API rates. So the tokens for a clone might cost a few hundred dollars, maybe a couple of thousand.

That's a fair ceiling for a simple tool sold to developers, and it keeps falling. But tokens are the cheap part. The weeks of someone's own time cost more, and the app still needs fixing for years after. The token bill is the most anyone should charge for the code, which is my point: charge for something else.

### Companies that dodge the license

Two fair pushbacks here. Companies can switch to a free fork. And outside the US and Europe, licenses are often not enforced at all.

Some companies do switch. After Terraform changed its license, Fidelity moved to the open source fork OpenTofu, across [over 2,000 applications](https://opentofu.org/blog/fidelity-investment-migration/). But the money didn't vanish. Elastic changed its license in early 2021. It made [$608.5 million that fiscal year](https://www.sec.gov/Archives/edgar/data/1707753/000170775321000018/estc_21q4erex991.htm) and [$1.483 billion](https://www.sec.gov/Archives/edgar/data/1707753/000170775325000015/a25q4erex991.htm) four years later.

Enforcement is changing too. In 2026 the US named Vietnam a ["Priority Foreign Country"](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/april/ustr-releases-2026-special-301-report-intellectual-property-protection-and-enforcement) for intellectual property, and Vietnam [opened its first criminal case](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/11/vietnam-launches-first-criminal-case-over-pirated-windows-office-software) over pirated Windows and Office. Still, a small app maker won't sue anyone. So the fix isn't a stronger license. It's selling something that can't be cracked. A license key can be copied. A cloud dashboard can't.

## What I'd do if I were selling software now

I make things too, so I've been thinking about what this means in practice. This is where I've landed for now:

1. **Assume you'll be copied in weeks.** Not years. Plan the business for the day after the clone shows up, not for the world where it doesn't.
2. **Give away what spreads.** The part a single person uses, on their own machine, for their own work, should probably be free. That's your marketing now. Every free user is a person who might bring it to work.
3. **Charge for what's expensive to copy.** Running servers, syncing data, managing a fleet, compliance, support with real humans. Things that cost you money every month are things you can charge for every month without feeling like a scam.
4. **Charge companies for a service, not a license.** People are tired of subscriptions. Companies are used to paying for tools, and they pay for control: admin panels, audit logs, SSO, invoices. Make it something that runs on your side. A license key can be cracked. A cloud dashboard can't.
5. **Build a name, for people and for their AI.** Ship in public, answer every email, don't break things, write good docs. Reputation is the one moat a weekend clone can't fork, and it's what the AI reads before it recommends you.
6. **Build two doors.** One for the agent, like an API or an MCP server, and one for the person checking its work.
7. **Move fast anyway.** Speed doesn't protect you forever, but being first and being good still buys you a few months. Use them to build the things above.

Zoom out, and maybe software is just going the way of music. Songs used to be things you bought. Now a stream is worth almost nothing, and artists make their money on tours, merch, and fans who care about them as people. Code becomes the song. The team becomes the band. You pay for the band.

I'm not sure that's bad. It might even be more honest. For a long time we pretended software was a thing you could own, like a book. It never really was. It was always a group of people, behind a website, promising to keep something working.

The license just made it easy to forget that. Now it's gone, and the people are all that's left to pay for.

---

### Sources

- Adobe on [MacRumors, May 2013](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite); JetBrains, [Final update on the JetBrains Toolbox announcement](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/), 2015; Sketch, [Versioning, Licensing, and Sketch 4.0](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), 2016.
- VMPal, [Why VMPal is free](https://vmpal.com/blog/why-vmpal-is-free) and [pricing](https://vmpal.com/pricing), December 2026.
- METR, [time horizon data](https://metr.org/time-horizons/) and the [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/).
- TechCrunch, [Lovable hits $500M in annualized revenue](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/), June 2026; 9to5Mac on [Sensor Tower's App Store data](https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025), July 2026.
- Docker, [pricing FAQ](https://www.docker.com/pricing/faq/), and Sacra, [How Docker 2.0 went from $11M to $135M in 2 years](https://sacra.com/research/docker-plg-pivot/) (Sacra's own revenue estimates).
- JetBrains, [JetBrains at 26: Our Priorities](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/), [subscription price increase](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/), [JetBrains Air](https://www.jetbrains.com/air/) and its [plans and pricing](https://www.jetbrains.com/help/air/plans-and-pricing.html).
- Intercom, [pricing](https://www.intercom.com/pricing) and [Fin AI Agent outcomes](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes).
- Cursor, [Clarifying our pricing](https://cursor.com/blog/june-2025-pricing), and TechCrunch, [Cursor apologizes for unclear pricing changes](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/).
- Obsidian, [pricing](https://obsidian.md/pricing) and [license](https://obsidian.md/license).
- G2, [2026 AI Search Insight Report](https://learn.g2.com/g2-2026-ai-search-insight-report); Ahrefs, [AI Overview brand visibility factors](https://ahrefs.com/blog/ai-overview-brand-correlation/); [LLMs Love Python: A Study of LLMs' Bias for Programming Languages and Libraries](https://arxiv.org/abs/2503.17181).
- Linux Foundation, [Agentic AI Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation); MCP, [MCP Apps](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/); Salesforce, [Headless 360](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/) and [Agentforce pricing](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/); Accenture, [Talk to my AI agent](https://www.accenture.com/us-en/insights/consulting/talk-my-ai-agent).
- RevenueCat, [State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/); Sensor Tower, [consumer app spending 2025](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time); Reuters via The Star, [Chegg layoffs](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry).
- Anthropic, [Claude Code costs](https://code.claude.com/docs/en/costs); a developer's [published token bill](https://drewhoover.com/blog/building-a-website-with-claude-code-token-cost/).
- OpenTofu, [Fidelity's migration](https://opentofu.org/blog/fidelity-investment-migration/); Elastic, results for [fiscal 2021](https://www.sec.gov/Archives/edgar/data/1707753/000170775321000018/estc_21q4erex991.htm) and [fiscal 2025](https://www.sec.gov/Archives/edgar/data/1707753/000170775325000015/a25q4erex991.htm); USTR, [2026 Special 301 Report](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/april/ustr-releases-2026-special-301-report-intellectual-property-protection-and-enforcement); The Star, [Vietnam's first criminal case over pirated software](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/11/vietnam-launches-first-criminal-case-over-pirated-windows-office-software).
