# Website Blocker Extension Plan

## 1. Overview
We need an extension to aid in focussing on work & blocking distracting website
In the UI we want to show the list of website that are to be blocked and then an icon that blocks the website for 25 minuets when clicked

There should be an input field for user to type the websites and an enter button/icon

## 2. Goals
* Users can add to the website list
* user can remove websites from the list
* Users block the website by clicking a button (hourglass icon if possible) next to the website string in the list 
* This will block the users from going to the website in chrome for 25 minuets
* When the user hovers over the icon it should show an small pop up display how long it will be blocked for 
* There is a "Block all sites" button that blocks every website in the list at once for the same duration

## 3. Non-Goals
<!-- Explicitly out of scope for this version. -->

## 4. Target Environment
<!-- Manifest version (MV3), Chrome version, any platform constraints. -->
- I don't know enough about this 
- keep it simple
- We just need to workin chrome

## 5. Core Features
### 5.1 Blocklist Management
<!-- How users add/remove/edit blocked sites. -->

### 5.2 Blocking Behavior
<!-- What happens on a blocked page: redirect, block page, close tab, etc. -->
IF possible I whould like it to show an imge I will provide and show a quote over the image from this website
https://www.brainyquote.com/authors/michel-de-montaigne-quotes

I really like Montaigne so I will show an image of him and one of his quotes on the blocking page

**Image:** `assets/montaigne.jpg` (dark-background portrait). Overlay a randomly chosen quote from the pool below on top of it.

**Quote pool (hardcoded, pick one at random per block page). From screenshots — page 1 of 2:**
1. The value of life lies not in the length of days, but in the use we make of them... Whether you find satisfaction in life depends not on your tale of years, but on your will.
2. There are some defeats more triumphant than victories.
3. A wise man never loses anything, if he has himself.
4. Confidence in the goodness of another is good proof of one's own goodness.
5. Lend yourself to others, but give yourself to yourself.
6. Ignorance is the softest pillow on which a man can rest his head.
7. I quote others only in order the better to express myself.
8. The beautiful souls are they that are universal, open, and ready for all things.
9. Let us not be ashamed to speak what we shame not to think.
10. If you don't know how to die, don't worry; Nature will tell you what to do on the spot, fully and adequately. She will do this job perfectly for you; don't bother your head about it.
11. I prefer the company of peasants because they have not been educated sufficiently to reason incorrectly.
12. It is the mind that maketh good or ill, that maketh wretch or happy, rich or poor.
13. The soul which has no fixed purpose in life is lost; to be everywhere, is to be nowhere.
14. Marriage is like a cage; one sees the birds outside desperate to get in, and those inside equally desperate to get out.
15. We only labor to stuff the memory, and leave the conscience and the understanding unfurnished and void.
16. Virtue rejects facility to be her companion. She requires a craggy, rough and thorny way.
17. There is no conversation more boring than the one where everybody agrees.
18. Let us permit nature to have her way. She understands her business better than we do.
19. If there is such a thing as a good marriage, it is because it resembles friendship rather than love.
20. He who fears he shall suffer, already suffers what he fears.
21. In nine lifetimes, you'll never know as much about your cat as your cat knows about you.
22. My life has been full of terrible misfortunes most of which never happened.
23. Those who have compared our life to a dream were right... we were sleeping wake, and waking sleep.
24. It should be noted that children at play are not playing about; their games should be seen as their most serious-minded activity.
25. Nothing is so firmly believed as what we least know.
26. The world is but a perpetual see-saw.
27. How many things we held yesterday as articles of faith which today we tell as fables.
28. Nothing fixes a thing so intensely in the memory as the wish to forget it.
29. I study myself more than any other subject. That is my metaphysics, that is my physics.
30. We can be knowledgeable with other men's knowledge but we cannot be wise with other men's wisdom.
31. When I play with my cat, who knows whether she is not amusing herself with me more than I with her.
32. Confidence in others' honesty is no light testimony of one's own integrity.
33. A good marriage would be between a blind wife and a deaf husband.
34. Valor is stability, not of legs and arms, but of courage and the soul.
35. If you press me to say why I loved him, I can say no more than because he was he, and I was I.
36. The strangest, most generous, and proudest of all virtues is true courage.
37. A straight oar looks bent in the water. What matters is not merely that we see things but how we see them.
38. I speak the truth not so much as I would, but as much as I dare, and I dare a little more as I grow older.
39. 'Tis the sharpness of our mind that gives the edge to our pains and pleasures.
40. Age imprints more wrinkles in the mind than it does on the face.
41. Stubborn and ardent clinging to one's opinion is the best proof of stupidity.
42. Every man bears the whole stamp of the human condition.
43. Fame and tranquility can never be bedfellows.
44. A man who fears suffering is already suffering from what he fears.
45. The most certain sign of wisdom is cheerfulness.
46. Not being able to govern events, I govern myself.
47. Any person of honor chooses rather to lose his honor than to lose his conscience.
48. It is good to rub and polish our brain against that of others.

**From screenshots — page 2 of 2:**
49. It is not death, it is dying that alarms me.
50. The confidence in another man's virtue is no light evidence of a man's own, and God willingly favors such a confidence.
51. I write to keep from going mad from the contradictions I find among mankind - and to work some of those contradictions out for myself.
52. I put forward formless and unresolved notions, as do those who publish doubtful questions to debate in the schools, not to establish the truth but to seek it.
53. For truly it is to be noted, that children's plays are not sports, and should be deemed as their most serious actions.
54. If ordinary people complain that I speak too much of myself, I complain that they do not even think of themselves.
55. I care not so much what I am to others as what I am to myself. I will be rich by myself, and not by borrowing.
56. The public weal requires that men should betray, and lie, and massacre.
57. Ambition is not a vice of little people.
58. Fortune, seeing that she could not make fools wise, has made them lucky.
59. There is little less trouble in governing a private family than a whole kingdom.
60. It is a sign of contraction of the mind when it is content, or of weariness. A spirited mind never stops within itself; it is always aspiring and going beyond its strength.
61. We are Christians by the same title as we are natives of Perigord or Germany.
62. It is an absolute and virtually divine perfection to know how to enjoy our being rightfully.
63. Of all our infirmities, the most savage is to despise our being.
64. The worst of my actions or conditions seem not so ugly unto me as I find it both ugly and base not to dare to avouch for them.
65. There is perhaps no more obvious vanity than to write of it so vainly.
66. I do myself a greater injury in lying than I do him of whom I tell a lie.
67. There is no desire more natural than the desire for knowledge.
68. The way of the world is to make laws, but follow custom.
69. I do not speak the minds of others except to speak my own mind better.
70. Love to his soul gave eyes; he knew things are not as they seem. The dream is his real life; the world around him is the dream.
71. Unless a man feels he has a good enough memory, he should never venture to lie.
72. How many condemnations I have witnessed more criminal than the crime!
73. Death, they say, acquits us of all obligations.
74. One may be humble out of pride.
75. The finest souls are those that have the most variety and suppleness.
76. I have often seen people uncivil by too much civility, and tiresome in their courtesy.
77. Rejoice in the things that are present; all else is beyond thee.
78. There is no passion so contagious as that of fear.
79. My trade and art is to live.
80. Every one rushes elsewhere and into the future, because no one wants to face one's own inner self.
81. I have never seen a greater monster or miracle in the world than myself.
82. A wise man sees as much as he ought, not as much as he can.
83. No wind serves him who addresses his voyage to no certain port.
84. An untempted woman cannot boast of her chastity.
85. Wit is a dangerous weapon, even to the possessor, if he knows not how to use it discreetly.
86. Marriage, a market which has nothing free but the entrance.
87. Few men have been admired of their familiars.
88. Poverty of goods is easily cured; poverty of soul, impossible.
89. The ceaseless labour of your life is to build the house of death.
90. The thing I fear most is fear.
91. I know well what I am fleeing from but not what I am in search of.
92. No pleasure has any savor for me without communication.
93. Once conform, once do what others do because they do it, and a kind of lethargy steals over all the finer senses of the soul.
94. He who establishes his argument by noise and command shows that his reason is weak.
95. There is not much less vexation in the government of a private family than in the managing of an entire state.


### 5.3 Matching Rules
<!-- Exact domain, subdomain, wildcard, path, regex support. -->

I want to be able to put something like www.reddit.com & have it fully blocked including all subdomains

### 5.4 Schedules / Focus Mode
<!-- Time-based blocking, work hours, temporary sessions. -->

It should block each site for 25 minutes
### 5.5 Allowlist / Exceptions
<!-- Optional whitelist behavior. -->

Nope

## 6. User Interface
### 6.1 Popup
<!-- Toolbar popup contents and quick actions. -->
- Input field + enter button to add a website to the list
- The list of blocked websites, each with an hourglass button to block that one site
- A "Block all sites" button that blocks every website in the list at once
### 6.2 Options / Settings Page
<!-- Full configuration screen. -->
### 6.3 Block Page
<!-- What the user sees when a site is blocked. -->

We have answed this above 

## 7. Architecture
### 7.1 File Structure
```
manifest.json        MV3 manifest
background.js         Service worker: creates/removes block rules, timers
popup.html/.css/.js  Toolbar UI: add, list, per-site block, block-all
blocked.html/.css/.js  Redirect target: portrait + random quote + countdown
quotes.js            Shared array of the 95 Montaigne quotes
assets/montaigne.jpg Portrait shown on the block page
icons/               Toolbar/extension icons (16/48/128)
```
No separate options page — everything lives in the popup (§6.3 "answered above": the block page IS the block behaviour).

### 7.2 Blocking Mechanism
`chrome.declarativeNetRequest` **dynamic rules**. When a site is blocked we add a rule that
redirects `main_frame` requests for that domain to `blocked.html?site=<domain>`.
- Subdomain matching via `condition.requestDomains: ["reddit.com"]` — matches the domain and
  all subdomains automatically (satisfies §5.3).
- Static `action.redirect.url` pointing at our bundled block page with the domain as a query param.
- Chosen over `webNavigation`/`tabs` because DNR blocks at network level (no flash of the real
  page) and keeps working even if the service worker is asleep.

### 7.3 Data Storage
`chrome.storage.local` (not sync — timers are device-local and short-lived).
Expiry is enforced with `chrome.alarms` (persists across service-worker restarts) plus a
reconcile-on-startup sweep in case an alarm was missed.

### 7.4 Message Passing
Popup → service worker via `chrome.runtime.sendMessage` for actions:
`addSite`, `removeSite`, `blockSite`, `blockAll`. Worker replies with updated state; popup
re-renders. Block page reads expiry straight from `chrome.storage.local` (no messaging needed).

## 8. Permissions
- `declarativeNetRequest` — add/remove the redirect rules that do the blocking.
- `storage` — persist the site list and active-block expiry times.
- `alarms` — fire unblock events at the 25-minute mark even if the worker was unloaded.
- `host_permissions: ["<all_urls>"]` — required for DNR **redirect** actions to any site.

## 9. Data Model
```jsonc
// chrome.storage.local
{
  "sites": ["reddit.com", "twitter.com"],        // the persistent block list
  "blocks": {                                     // currently-active blocks
    "reddit.com": { "ruleId": 101, "expiresAt": 1690000000000 }
  },
  "nextRuleId": 102                               // monotonic DNR rule id counter
}
```
Block duration is a constant: `BLOCK_MINUTES = 25`.

## 10. Edge Cases & Constraints
- Input normalisation: strip `https://`, `http://`, `www.`, paths, and whitespace → bare domain.
- Reject blank/duplicate/invalid entries.
- Re-blocking an already-blocked site: refresh the timer (extend to a full 25 min).
- Missed alarm (worker asleep past expiry): startup sweep removes stale rules.
- Removing a site that's currently blocked: also tears down its rule + alarm.
- No incognito support in v1 (would need "allow in incognito" toggle by the user).

## 11. Security & Privacy
Fully local. No network calls, no analytics, no external resources — the portrait, quotes,
and block page are all bundled. Nothing leaves the machine.

## 12. Testing
Load unpacked via `chrome://extensions` (Developer mode → Load unpacked). Verify: add/remove
sites, block one site, confirm redirect + subdomain coverage, hover tooltip shows remaining
time, countdown on block page, auto-unblock at 25 min, block-all.

## 13. Milestones / Build Order
1. manifest.json + icons + quotes.js
2. Service worker: add/remove sites, block/unblock, alarms, startup sweep
3. Popup UI wired to the worker
4. Block page: portrait + random quote + live countdown
5. Manual test pass in Chrome

## 14. Open Questions
<!-- Decisions still to be made. -->
