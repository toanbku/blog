---
title: The old way of selling software is done
date: 2026-12-07
summary: When AI agents can clone almost any app in a few weeks, the license stops being what earns developers their money. The money is moving somewhere else.
---

**A new virtual machine app made over $100,000, then two months later announced it was free for individuals. What's behind that change?**

On December 6, VMPal officially went free.

VMPal is a virtual machine app from the team behind TablePlus, the database client a lot of Mac developers use. It runs macOS, Windows and Linux right on your machine, and it comes with the things AI agents need, like sandboxes and MCP. When it launched about two months earlier, VMPal used the same pricing model as TablePlus: sell a license.

That model worked. According to the TablePlus team, revenue passed $100,000 in the first two months.

But in the end, they decided to make it free.

In their post explaining why, the team said their costs are about $30,000 a month, for servers, tools and developers. Individuals, students, teachers and non-profits now pay nothing, even for paid work. Companies pay $6 per device per month for a plan called Fleet, which manages every machine and its VMs from the cloud. People who already bought a license get five years of Fleet for as many devices as their license covers. The team also said they're seriously considering open source, and in the post they wrote:

> "This is a long-term commitment, not a promotion."

In other words, they see this as the long-term direction, not a short-term deal.

## Not just VMPal

Around the same time, another VM app for the Mac was doing almost the same thing: running VMs for both people and their AI agents. I'll leave its name out, because this post isn't about which one is better.

What's interesting is how it charges. In late October it opened an invite-only beta. In early December its source code went public. And on December 6, the same day VMPal went free, it let people use its free plan at work, while keeping its paid plans.

```figure Two VM apps for AI agents, fall 2026. Public dates only.
 early Oct   VMPal launches
     │       paid license
     │
 late Oct    another VM app opens a beta
     │       invite only
     │
 early Dec   the other app goes open source
     │
   Dec 6     VMPal: free for individuals,
             paid for teams

             the other app: free plan
             now covers work use too
```

Two teams, same day, same model: free for individual users, and a paid plan for teams and companies that need more.

Two teams having the same idea isn't new. It's just that with AI helping, going from idea to working app is much faster than before. Two teams can know nothing about each other and still ship nearly the same product days apart.

I don't think this is just VMPal's story anymore. The way software is sold is changing, and anyone building a product should pay attention.

## Back then, you bought software outright

For decades, the formula barely changed.

A team spent a year building a product, put it on a CD to sell, and later let people download it from a website. Every new major version (v2, v3...) meant paying again to upgrade. Photoshop, Office, Windows, most of the software I used growing up worked like this.

That changed around 2013, when the industry moved to subscriptions. In May 2013, [Adobe announced](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite) there would be no new Creative Suite, and new versions of Photoshop and the other apps would only come through a Creative Cloud subscription. In 2015 JetBrains moved its IDEs to subscriptions too. After strong pushback from developers, it [added a "perpetual fallback" license](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/): pay for a full year, and you can keep using the version from the start of that year forever, even if you stop paying. In 2016, Sketch [switched to a $99 license with one year of updates](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), the same model TablePlus and VMPal started with.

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

All of these models have one thing in common: they charge for **the code**. Code was hard to write, so code was worth money. If you wanted the product, you couldn't easily build it yourself, and you couldn't easily find someone to give it to you for free.

That second part is what changed.

## AI made building apps dirt cheap

Building software used to be the most expensive part. A small, polished Mac app took a lot of work from experienced developers. Even if someone liked your idea, cloning it meant spending the same amount of time. By the time they shipped, you already had a better version.

That was the product's moat: not patents or brand, but the time it took to build.

That time is shrinking fast. METR has a concrete way to measure it.

METR, a group that evaluates what AI models can do, measures how long a task an AI agent can finish on its own, counted in how long the same task takes a skilled human. In their [November 2026 update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), that length is doubling roughly every 3.6 months. The latest point on their chart is past a full workday.

```figure How long a task (in human time) AI agents can finish alone, half of the time. Each ━ is one doubling from 3 seconds (GPT-2, 2019). Data: METR. *METR says results above 16 hours aren't reliable on its current tasks.
 2023  GPT-4                   ━━━━━━         4 min
 2024  Claude 3.5 Sonnet (new) ━━━━━━━━━      21 min
 2025  Claude 3.7 Sonnet       ━━━━━━━━━━     1 hour
 2025  GPT-5                   ━━━━━━━━━━━━   3.4 hours
 2025  Claude Opus 4.5         ━━━━━━━━━━━━   4.9 hours
 2026  Claude Mythos Preview   ━━━━━━━━━━━━━━ ~17 hours*
```

And it's not only developers building apps now. Lovable, a tool that builds apps from a chat, [says its users start one million new projects a week](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/). According to Sensor Tower, the App Store got [about 560,000 new apps](https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025) in the first half of 2026, double the year before, while downloads grew only 2%.

With a few AI agents, a solo developer can now build a working version of many kinds of apps in a few weeks. The first version might not be perfect, but it's good enough to put on GitHub or Product Hunt, and to make people ask: "why would I pay for the other one?"

When making something costs less than its price, someone will release it for free. They might want stars, followers, a portfolio piece, or a recruiter's attention. Whatever the reason, one free version is enough to put pressure on the price.

So a $99 license isn't competing with another $99 license anymore. It's competing with free, and free shows up in weeks, not years.

## Squeezed from three sides

The pressure isn't only from free apps. Looking at the whole market, a paid app is squeezed from three directions at once.

```figure The paid app in the middle, and what's pushing on it.
                     ┌─────────────────────┐
                     │  the platform adds  │
                     │  your feature for   │
                     │  free (Apple, MS,   │
                     │  Google...)         │
                     └──────────┬──────────┘
                                v
   ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
   │ agents do the │    │               │    │ free and open │
   │ work, so      │───>│   YOUR PAID   │<───│ source apps   │
   │ "per seat"    │    │      APP      │    │ show up in    │
   │ stops making  │    │               │    │ weeks         │
   │ sense         │    └───────────────┘    └───────────────┘
   └───────────────┘
```

**On one side: free apps.** They're everywhere now. Terminals, screenshot tools, menu bar apps, note apps: for almost every paid app there's a free one that's "basically the same". Users aren't stupid. They notice.

**From above: the platform.** Mac developers have a word for when Apple builds your app into macOS: getting "sherlocked". It's an old problem, but it happens much faster now. The big companies have the same AI tools as everyone else, plus a huge user base. If your app is one feature, it's one keynote away from being a checkbox in Settings.

**On the other side: agents.** A lot of software charges per seat, meaning every user needs a license. But when one person can hand work to five agents, do you charge for one seat or six? Some companies are already trying something else. Intercom charges for Fin, its AI customer support agent, per outcome, like a conversation that gets resolved. Charging per person is starting to fit badly with how software is actually used.

## People are tired of subscriptions

When people wouldn't pay once, a lot of companies switched to charging every month. That worked for years, but now people have to think twice about every new one.

Look at your own bank statement. A music app, a few video apps, cloud storage, a password manager, an AI chatbot, maybe two. Each is "only" $5, $10 or $20. Together they add up, and every new app that asks for a subscription has to fight all the others for a spot.

The ones that survive have a clear reason to charge every month: they cost money every month. Servers, storage, AI models. Cursor learned this the hard way. In June 2025, it switched its $20 Pro plan from 500 requests a month to $20 of usage, because newer models can burn far more tokens on a single request. Users got charges they didn't expect, and in July the company apologized and refunded them. People will pay for what something costs to run. What they hate is not knowing what they'll pay.

A local app that runs entirely on your laptop is a much harder sell. Opening it costs the developer nothing, so why should the user pay every month?

## The money didn't vanish, it moved

The value is still there, but the money is collected somewhere else. The models that still work usually charge for what comes with the software, not just the code:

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

- **The running service.** Obsidian is a free app, and you pay for Sync and Publish, the parts that need their servers. The app is just where people start. The money is in the service.
- **The company, not the person.** Docker Desktop started charging in 2021, but only companies with 250 or more employees or $10M or more in revenue. Everyone else still uses it free. [Sacra estimates](https://sacra.com/research/docker-plg-pivot/) Docker's ARR grew from about $11M in late 2020 to about $135M at the end of 2022, as it started charging businesses for Docker Desktop and Docker Hub. VMPal's Fleet follows the same idea. A person might not pay for a VM app, but a company with 200 laptops will happily pay to manage them, with audit logs, security checks and recovery keys.
- **The result.** Pay per thing done, not per person who logs in. Agents are pushing everything this way.
- **The team.** This one isn't on any pricing page, but I think it's the most important.

The clearest sign came the same week VMPal went free, from the company that taught a whole generation of developers to subscribe. On November 30, 2026, JetBrains [announced that subscription prices go up](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/) on February 1, 2027, for its IDEs, .NET tools and the All Products Pack. Its reason, in its own words: "Our costs keep going up." Right after, it [announced a voluntary departure program](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/) and a smaller team, saying AI is changing what customers need from them.

What JetBrains is building next is the interesting part. [JetBrains Air](https://www.jetbrains.com/air/) works with other companies' agents, like Claude Agent and Codex. You can bring your own AI subscription or API keys, or buy JetBrains AI credits billed at public API rates. What JetBrains sells is everything around the agents: shared cloud environments where a team's agents run (Air Teams, still in early access), and for companies, one place to decide who can use which models and agents, set spending limits, and track what it all costs (Air Governance, with a free basic plan and a [$20 per seat per month Business plan](https://www.jetbrains.com/help/air/plans-and-pricing.html)). The company that sold the editor now sells the environment the agents work in.

## Why I'd still pick VMPal, even with a free option

With a free, open source option out there, I'd still pick VMPal. Not because its feature list is longer, but because I trust the TablePlus team. They've built a database client for years; the app is fast and stable, and when you email them, someone answers.

That's not a small thing. A VM app touches everything on my machine: it holds whole operating systems, my files, even the keys my agents use. When I pick one, I'm not picking code. I'm picking the people who will still be fixing it in three years, when macOS changes something and everything breaks the week before a deadline.

```figure Any new app can ship its features in weeks. Most of this can't be shipped fast.
   ┌────────────────────────────────────────────────────┐
   │  what a new app has on day one                     │
   │    + the features                                  │
   │    + a nice landing page                           │
   │    + a GitHub repo                                 │
   ├────────────────────────────────────────────────────┤
   │  what takes years                                  │
   │    · a track record of running stable              │
   │    · people who fix it when it breaks              │
   │    · a reason to believe it'll exist next year     │
   │    · a name people already know                    │
   └────────────────────────────────────────────────────┘
```

I also have an advantage most users don't: I know this team. A lot of people will ask an AI to pick an app instead. In a [March 2026 G2 survey](https://learn.g2.com/g2-2026-ai-search-insight-report) of software buyers, half said they now start their research with an AI chatbot more often than with Google.

But the AI doesn't pick at random. It reads what people wrote: reviews, docs, forum threads, news. [Ahrefs looked at 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) and found that how often a brand is mentioned across the web lines up with showing up in Google's AI Overviews far more than backlinks do. A [study of coding AIs](https://arxiv.org/abs/2503.17181) also found they "prioritise familiarity and popularity over suitability."

Reputation still matters, but now AI helps judge it too. Years of running a stable product leave behind the reviews and posts an AI can rely on. A clone built over a weekend doesn't have that history yet.

AI made code cheaper, but looking after a product still takes work. Fixing bugs, answering users, keeping the app alive for years, long after the launch buzz is gone. People can pay for that work even when the app itself is a free download.

So I don't see VMPal going free as a failure. Maybe the team realized their license would hold its value less well than the reputation they've built.

## When users aren't only people

There's a new kind of user now. Some people say UI doesn't matter anymore, because agents will use apps through MCP. MCP is a standard way for an AI to plug into an app, and it's big: by the time it moved to a neutral foundation under the Linux Foundation in December 2025, MCP was [used by ChatGPT, Gemini, Copilot, Claude and others](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), with more than 10,000 published servers. Salesforce now sells a version of its platform for agents that, in its words, ["don't go to a browser or click through UIs"](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/), and it [charges $0.10 per agent action](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/).

But I don't think UI is dead. It's just not the only way to use an app anymore. Even MCP [added a way for apps to show a UI](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/) inside the chat, because with text alone "every interaction requires another prompt." And people still want the last word: in an [Accenture survey of 25,590 people](https://www.accenture.com/us-en/insights/consulting/talk-my-ai-agent), only 9% would let an agent buy things on its own.

The lesson: an app should have both, an API or MCP server for agents to do the work, and a UI for people to check it.

## Where I might be wrong

I still have a few doubts.

Free plus a team plan is a bet. VMPal says its costs are about $30,000 a month, which means a lot of devices paying $6. If not enough companies pay for Fleet, the money has to come from somewhere else, and the usual options are ads, selling user data, or shutting down. To their credit, the VMPal post says plainly how they plan to make money, instead of leaving users to guess. Most free apps never talk about it.

It's also harder for indie developers. A team with a known name can go free and live off trust. But what about an indie developer with a great new app and no name yet? The old license model was actually kind to them: make a good thing, sell licenses, done. And if AI keeps recommending names people already know, starting from zero just got harder. I don't know yet what replaces that for indie developers.

### Apps for people who don't code: code still sells, just not for newcomers

Most people can't vibe-code a budget app. But they don't need to, because someone already did. [According to RevenueCat](https://www.revenuecat.com/state-of-subscription-apps-2026/), about 2,000 new subscription apps launched per month in January 2022. By January 2026, it was more than 14,700.

Here's the twist: the new apps barely make money. Apps launched in 2025 or later make 3% of subscription revenue, while apps from before 2020 still make 69%. And people are still paying: [according to Sensor Tower](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time), they spent $167 billion inside apps in 2025, up 10%. So in this market, code still sells, as long as it comes with a name people already know.

The bigger threat isn't a clone, it's the chat box. In May 2025, Chegg, a homework help app, said its subscribers [fell 31%, to 3.2 million](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry), as students moved to AI tools like ChatGPT.

### Pricing at half the token cost: does it work?

Then it hit me: what if you priced an app at about half its token cost, meaning what someone else would pay in AI tokens to clone it? Developers could copy it anyway, so buying would just be the cheaper choice.

I ran the numbers. Anthropic says Claude Code costs [about $13 per developer per active day](https://code.claude.com/docs/en/costs). One developer [published their bill](https://drewhoover.com/blog/building-a-website-with-claude-code-token-cost/) for 11 days of building a website: $986 at API rates. So the tokens to clone an app come to a few hundred dollars, maybe a couple of thousand.

For a simple tool sold to developers, that's a fair price, but token prices keep falling, so this number falls too. And the token cost is only a small part of what an app costs to make. Most of it is weeks of someone's time, plus years of fixes after launch. So the token cost is the most anyone should charge for the code alone. Which is my point: charge for something other than the code.

### Companies that dodge the license: who sues?

Two things bother me here. First, companies can switch to a free fork. Second, outside the US and Europe, licenses often aren't enforced at all.

Some companies do switch. After Terraform changed its license, Fidelity moved to the open source fork OpenTofu across [over 2,000 applications](https://opentofu.org/blog/fidelity-investment-migration/). But changing the license doesn't necessarily cost a company its revenue. For example, Elastic changed its license in early 2021 and made [$608.5 million that fiscal year](https://www.sec.gov/Archives/edgar/data/1707753/000170775321000018/estc_21q4erex991.htm). Four years later it made [$1.483 billion](https://www.sec.gov/Archives/edgar/data/1707753/000170775325000015/a25q4erex991.htm).

Enforcement is changing too. In 2026 the US named Vietnam a ["Priority Foreign Country"](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/april/ustr-releases-2026-special-301-report-intellectual-property-protection-and-enforcement) for intellectual property, and Vietnam [opened its first criminal case](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/11/vietnam-launches-first-criminal-case-over-pirated-windows-office-software) over pirated Windows and Office. Still, a small app maker isn't going to sue anyone. So the answer isn't a stricter license. It's selling something that can't be cracked. A license key can be copied. A cloud dashboard can't.

## If I were selling software now, I'd do these 7 things

I build products too, so I keep thinking about what this means in practice. For now, here's what I've taken away:

1. **Assume you'll be copied in weeks.** Not years. Plan the business for the day after the clone shows up, not for a world where it doesn't.
2. **Give away what spreads.** The part one person uses, on their own machine, for their own work, should probably be free. That's your marketing now. Every free user is someone who might bring it to work.
3. **Charge for what's hard to copy.** Running servers, syncing data, managing a fleet of machines, compliance, support from real people. If something costs you money every month, you can charge for it every month without feeling like a scam.
4. **Charge companies for a service, not a license.** People are tired of subscriptions. Companies are used to paying for tools, and they pay for control: admin panels, audit logs, SSO, invoices. Make it something that runs on your side. A license key can be cracked. A cloud dashboard can't.
5. **Build a name, for people and for their AI.** Build in public, answer every email, don't break things, write good docs. Reputation is the one moat a weekend clone can't fork, and it's what the AI reads before it recommends you.
6. **Build both an API and a UI.** An API or MCP server for agents to do the work, and a UI for people to check what the agents did.
7. **Move fast anyway.** Speed doesn't protect you forever, but if you launch first and do it well, you can still stay a few months ahead before a clone shows up. Use those months to build the things above.

## Wrapping up

Zoom out, and maybe software is going the way of music. Songs used to be things you bought. Now a stream is worth almost nothing, and artists make their money from tours, merch, and fans who care about them as people. Code becomes the song. The team becomes the band. And you pay for the band.

I don't think that's bad. Maybe that's what software really was all along. We used to think buying software meant owning it, like buying a book. But it was never really like that. Behind every piece of software there was always a group of people, promising to keep it running.

The license just made it easy to forget that. Now the license is gone, and the people are all that's left to pay for.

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
