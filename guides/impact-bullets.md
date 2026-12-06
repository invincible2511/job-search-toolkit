---
title: Writing impact bullets for your resume
description: How to write resume bullet points that lead with results, with before-and-after examples for backend, frontend, QA, data, product and non-technical roles.
---

# Writing impact bullets

A resume bullet has one job: tell a reader, in about two lines, what changed because you were there. Most weak bullets describe duties ("Responsible for APIs"). Strong ones describe a result and how you got it.

## The shape of a good bullet

**Result + action + how.**

- **Result:** what got better, with a number if you have an honest one. Faster, cheaper, fewer errors, more users, less manual work, a deadline met.
- **Action:** a plain verb for what you did. Built, cut, replaced, led, automated, migrated, designed.
- **How:** the method or tools, briefly. This is also where the keywords a recruiter searches for appear naturally.

Leading with the result is deliberate. Recruiters skim the first few words of each line, so put the outcome there.

| Weak | Better |
| --- | --- |
| Responsible for the payment-status API. | Cut p95 latency of the payment-status API from 820 ms to 240 ms by adding a Redis read-through cache. |
| Worked on test automation. | Shortened release testing from five days to two by automating 300 regression cases with Selenium and TestNG. |

## Finding honest numbers

You do not need a metric on every bullet, and you must never invent one. Places to look:

- Dashboards and monitoring: latency, error rate, uptime, throughput before and after your change.
- Tickets and pull requests: how many, how often, how long things took before and after.
- Cost reports: cloud bills, licence counts, hours of manual work removed.
- Scope, when there is no outcome to measure: number of users, services, requests per day, team size, customers.
- Time: "in two weeks", "before the quarter's release".

If you estimate, use words like "about" and be ready to explain how you arrived at the figure. If an interviewer asks "how did you measure that?", you should have an answer.

When there is no number, describe the concrete change and who it helped: "Replaced the manual weekly reconciliation with an automated report the finance team now uses."

## Examples by role

All examples are illustrative. Use them for shape, not content.

### Backend

- Before: Developed microservices using Spring Boot.
- After: Made shipment tracking updates visible within a minute instead of the next morning by replacing a nightly batch job with a Kafka event pipeline handling about 2 million events a day.
- After: Reduced failed settlement retries by about 60% by adding idempotency keys and a dead-letter topic to the retry flow.

### Frontend

- Before: Worked on the React dashboard.
- After: Cut the dashboard's largest contentful paint from 4.1 s to 1.8 s on mid-range Android phones by code-splitting routes and lazy-loading charts.
- After: Brought the checkout form to WCAG 2.1 AA by fixing labels, focus order and contrast; screen-reader support tickets dropped to zero over the next quarter.

### QA and test engineering

- Before: Performed manual and automation testing.
- After: Caught 14 release-blocking defects in two quarters by adding contract tests between the order and payment services.
- After: Reduced flaky test failures in CI from about 1 in 5 runs to 1 in 50 by replacing fixed sleeps with explicit waits and isolating test data.

### Data (analyst, engineer, scientist)

- Before: Created dashboards and reports.
- After: Replaced 12 manually updated spreadsheets with one dbt model and a Looker dashboard, saving the sales operations team about six hours a week.
- After: Improved the churn model's precision at the top decile from 0.41 to 0.58 by adding usage-trend features; the retention team now uses it for weekly outreach lists.

### Product manager

- Before: Managed the product roadmap.
- After: Raised onboarding completion from 38% to 52% by cutting the signup flow from seven steps to four, based on session recordings and 15 user interviews.
- After: Shipped UPI autopay for subscriptions in eight weeks by aligning payments, legal and support on a phased launch.

### Non-technical roles (operations, sales, support, HR)

- Before: Handled customer escalations.
- After: Reduced average escalation resolution time from four days to under two by introducing a shared triage rota and response templates.
- After: Closed INR 1.2 crore in new annual contracts in FY 2025-26, 120% of target, mainly from mid-size logistics accounts.
- After: Cut time-to-hire for support roles from 45 to 28 days by moving screening calls to a structured scorecard.

## Common mistakes

- Starting with "Responsible for", "Worked on" or "Involved in". These describe a job description, not what you did.
- Listing every technology in every bullet. Put tools where they explain the how; the full list goes in the skills section.
- Claiming team results as your own. "Led", "built" and "designed" invite follow-up questions. Use "contributed to" or name your part if the work was shared.
- Percentages without a base. "Improved performance by 300%" says little. Say what was measured, from what to what.
- Long paragraphs. Keep bullets to one or two lines, three to five bullets for recent roles, fewer for older ones.

## Checklist

- [ ] Each recent role has three to five bullets; older roles have one to three.
- [ ] Most bullets start with a result or a strong verb, not "Responsible for".
- [ ] Every number is real, and I can explain how it was measured or estimated.
- [ ] Shared work says what my part was.
- [ ] Tools and methods appear where they explain how, using standard names.
- [ ] No bullet runs past two lines on the printed page.
- [ ] I read each bullet and asked "so what?"; each one answers it.
