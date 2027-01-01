# What is planned next

## A new person, from the first open to the end of the first week (the owner, January 1, 2027: most people who download it leave right away)

**What the numbers and the walks said (January 1, 2027; 21 people, so small numbers).** Of 14 phones with no account, 9 stopped on setup's first page, none of
12 iPhones finished setup, lesson 1 was opened three times and never finished, and 1 of 14 came back the next day. Part of the first number is the way events
were sent: only on a cold open and as the app leaves, so a phone that was deleted in the middle looked like it stopped on page one.

1. **The first open is one motion, and page one is hope, not a list. Built.** The splash's flame wakes, the night flows up, and the first page is "You can be
   free of this.", the flame, big, and one button. "Let us start" turns to the first question with no cut (`components/first-open.tsx` over `app/setup.tsx`,
   `lib/first-open.ts`). SOS, sign in, a backup file and the X work from the first moment. The three "how I help" lines are gone from page one: SOS is learned
   by using it three pages on, the lessons and the mornings are on the promise page and in Today's tour. `/?demo=new` opens the demo as a new person.
2. **Events go out during setup. Built** (`sendEventsSoon`), so the report says where people really stop.
3. **The first morning back keeps the first night. Built.** Someone who came back the day after setup was told "Counting now starts" that morning, so the night
   they had just been through "does not count", and that their fire would burn lower tomorrow. Now the night of setup stays theirs (`startFromLog`), the day of
   setup counts as tending the fire (`flame-low.ts`), and one day reads "1 day with no slip", not "1 of the last 1 day". The stakes start the day after.
4. **Their reasons feed the fire, in setup. Built.** Right after "Who are you doing this for?", the picks come in one at a time in their own words, are drawn into
   the flame as embers, and it climbs bright (`GatherOver`, `components/reasons-gather.tsx`). Nothing picked, nothing plays; the same picks never play twice.
5. **The practice ride ends once. Built.** It ended on "You just used SOS.", then again on a sheet over the page it came from. Now the flame, the line and
   "Unlocked: SOS" are one screen (`PracticeDone`), and Next goes straight on to the promise page.
6. **Welcome back on the day they come back. Built.** Someone away three days was not greeted, and then was the day after, because the rule
   counted nights not told and last night is never one yet. It now looks only at the days the app was not opened (core `awayBack`), once a day at most.
7. **The bubble never covers the button it shows. Built.** On a small phone, "Walk it through" was half under its own words the day it unlocked.

## The order of SOS: the best tools first, and the ones you pass over later (the owner, November 15, 2026; built and merged November 15)

The owner: "We should have it in the optimal order of the best tools to help. And then if they skip a tool often, then we
should move it lower in the order and suggest it later on." This part owns only the order; the breathing tool's look and
patterns belong to the sun redesign.

### How the order was chosen before

The breath always opened (`RIDE_FIRST`). After it, `rideWeights` ranked the moves by `urRank` in sos.ts: what fits the hour
and the trigger (the legacy `UR_FIT`), the urge's strength, the two strong first picks (`UR_BEST`: breathe and 5-4-3-2-1),
the person's record of what passed, the heart and What helped most (`urLike`), and the go-to. `rideNext` then took the move
most due (weight times how long since it was shown). Next added one to `mem.pass` (up to 6, -1.5 each), which never faded,
and finishing a move did not ease it. A fresh person at 3 PM got: breathe, ground, thought, move, feel, stack, forward, so
the moves that need a clear head came before the body and the shapes game.

### What the research says (notes: side-session-notes `sos-order-research.md`)

No study compares orders, so the order is reasoned from single-tool studies. A body in a rush first (slow breathing: small
single-session drops; hard muscle work: the strongest craving data), then the eyes (the shapes game is the direct test of
the picture side of a craving, sexual cravings included, Skorka-Brown and others 2015; 5-4-3-2-1 pulls attention out), then
the mind (naming the feeling and saying the thought fast are weak on craving; the hour after needs a clear head; your own
words can feel like pressure in a strong urge). High stress weakens the thinking brain (Arnsten), and people choose
distraction when a feeling is intense (Sheppes and others 2011). Breathing first is supported, or at least not contradicted.
No other app found reorders its SOS from skips; a swipe in a stream is mostly moving on, so it is a weak dislike, and menus
that move by themselves are liked less when they say so.

### What was built (core ride.ts)

- `RIDE_ORDER`: breathe, move, stack, ground, feel, thought, forward, reasons. Each place is a small lift under the person's
  own signals, so the hour, the trigger and their record still steer. 5-4-3-2-1 keeps its lift as a strong first pick (the
  owner, October 24, 2026), so a fresh ride now runs: breathe, ground, move, stack, feel, thought, forward, reasons.
- Passing over (`ridePassed`, `rideFinished`, `rideFade`, kept in `UrMem.rsk`, on this phone only): Next under 5 seconds
  counts 1, later 0.5; finishing a move halves its count; every new SOS fades every count to 90%. Often is 2.2 or more,
  about three quick passes in three rides. The count lowers the move's place, and once it is often the move comes round
  half as often: after the others' second turn, never hidden. The old `mem.pass` no longer holds a ride move down.
- Helped: the heart and What helped most lift a move more in the ride than in the tool list, so two of them outweigh the
  order.
- Silent (the owner, November 15, 2026: "Silent"): nothing on screen says a move moved. It is written keeps its own rule
  and stays only for people with faith on. No new analytics event.

### Business

It helps the person (the first minute does more) and Daybook (an SOS that works is the best reason to keep the app and to
rate it). Nothing here is locked.

**Next (the owner, November 15, 2026):** "that initial order is fine though", and "the squeeze tool is kind of bad right now
wait for the breathing design to finish and then use that as inspiration for a squeeze tool redesign". Squeeze is third in
the order, so its redesign starts once the breathing redesign has merged.

**Second pass (the owner, November 15, 2026: "the order isn't matching", and on It is written: "it's actually an extremely
good tool ... write down that it's going to be second for those who are faith-based").**

- **It is written is second for everyone with faith on**, right after the breath, for good (it was second only for the first
  five urges ridden out). It drops back only when the person says Not really to it or passes it over often lately (the same
  fading count as the moves). A note from a good day comes after it.
- **If it were a thing comes after the first three moves past the breath** (it came right after the first one), so the body
  and the eyes come first and the list above is what a person sees. A faith person now gets: Breathe, It is written,
  5-4-3-2-1, Squeeze, Fit the shapes, If it were a thing, Name it, Say it fast, The hour after, Your words. The hour and the
  person's own record still move things.
- **It is written's pace:** a page goes on with a tap anywhere, and a page nobody taps stays for its words (2.5 seconds plus
  a quarter second a word, 4 to 10), not 10 to 16 seconds for every page. The page timer also restarts cleanly when the ride
  comes back to it (it used to count from the wrong start after the untimed Cast page).
- **It is written, more like a lesson (the owner: "it's basically just a repeatable lesson ... use the elements and good
  things from it"; audit in side-session-notes `written-audit.md`):** each pull is a card turned like a lesson's: first
  the pull and the old move it is ("It calls a want a need.", "It calls the first step small.", "It promises what it has
  never given."), then a tap answers it with the verse, and the pull is struck through. The story lines are short ("After
  forty days without food, He answered:"). Cast it from you asks what a person can see, "What is feeding it right now?"
  (The screen in my hand, This room, Being alone, I do not know), and gives the one step for that answer; it replaced "What
  will you cast away right now?" (the owner: "I don't know ... It's just hard"). Subtitles that repeated the verse are
  shorter, and the last page says "You stood." over Matthew 5:14, 16 and the flame. The Scripture is quoted exactly as before.
- **Still open for It is written:** more of the lesson player's pictures (the Chain on the heart page, the urge Wave on
  "Then it left", sparks round the flame for each thing done), and whether the first question stays (the audit suggests
  "The pull uses three lines." in its place). Samples to the owner first.
- **It is written, the design pass (the owner, November 15, 2026: "it has to be intentional ... Simplicity is key"; built in
  `components/ride/written.tsx`, its own file now).** One living thing per page, made of the lesson player's own pieces: three
  paper cards face down on the first page (the pulls to come); the hold opens with sparkles; the three pulls stay as they were before this pass (the owner,
  November 15, 2026, after a flip card and then a scripture-first page were both tried and turned down: "Before ... it had
  scriptures and a good flow. It just needed a little bit of refinement. You went way too far"): the pull and its old move, a tap
  answers it with the verse in its sun box, and the pull is struck through. Any change to them goes to the owner as a sample first. Each answer box quotes the tempter's exact words first (Matthew 4:3, 4:6, 4:9, King James), then His answer
  (the owner, November 15, 2026: "Jesus is the example ... quote directly"; shipped on his "Yes, ship it"); on "Then it left" the three answered cards drift up and away and the sun comes
  up where they were, with sparkles for the angels; the heart page is one mint heart beating slowly; on Cast, what is feeding it
  is a shape in the middle and "I did it" throws it up off the screen; the last page is the person's flame, big, saying the verse
  in the lesson's cream bubble. Plain on purpose: verses sit on the sky with no box, the one timer is the squiggle under pages that
  go on by themselves, and the Cast question page has no picture (it is a choice; nothing should move while the person picks).
  Fixed: a page timed itself from the start of the page before, so a short page after a long one skipped at once ("Then it
  left" often never showed). Words unchanged; the open word samples are below in "Still open".

## Friends (beta): add a friend inside Daybook, and a community coming soon (the owner, November 15, 2026; answers chosen November 15, each the recommended option; built on `claude/great-galileo-789c33`)

The owner: "the texting doesn't work let's add the option to add them in the app instead ... it should just get a log, like tell them
your goals ... around like using the app, or like using SOS ... it should be simple and just not pressure ... calm and relaxed and just
help them and get a community. Also add a coming soon community". For now it is a beta row in Settings; the journal and the tabs do not move.

Research (side-session notes `friends-research-apps.md`, `friends-research-evidence.md`): no study tests live SOS alerts to a friend;
watched-feeling research (reactance, people hiding things) supports the owner's worry; regular, expected, positive contact is what the
accountability evidence favours (Mohr 2011; Koelen 2022, a small edge for human support); autonomy-supportive help beats directive
help (Gorin 2013, 2019); lost streaks and rankings cause shame and quitting (13,799 negative fitness-app posts). The apps that do this
well (Finch, Apple Activity sharing, How We Feel, Locket) share by the person's own tap, invite by link or code, cap the circle, use
ready-made encouragements instead of chat, and remove silently.

The owner's answers:

- **SOS:** no live alert ever. A weekly "rode out N urges" is one share item, off until the person turns it on, said as strength.
- **Invite:** one short code (like K7Q-M2P), sent as a link through any messenger, good for several friends for 7 days; a new code
  ends the old one.
- **Accounts:** both people need a free account (friendships live on the server); the account sheet opens at the first tap on Add
  a friend or I have a code, with a warm line. No tip needed: Friends is free.
- **Waitlist:** an anonymous count (the event `community_join`, on the fixed list), never a name, email or account; the phone
  remembers "You are on the list".

What is built (effort: high for the server, medium for the page):

1. **Server** (`services/api/src/friends.ts`, on the existing `/sync` routes as `?friends=`; no new route, IAM role or table, so nothing
   for `infra/bootstrap`). Each person's card (`#card`: the name and goals they wrote for friends, which items are on, this week's
   numbers) lives in their own partition. A friendship is two rows, one in each person's partition; a friend's card is read only when
   both rows are there, and only the items the sharer turned on leave the server. Codes live in `#invites` with a 7-day time-to-live.
   Remove deletes both rows and any encouragement between them, and the other person is not told. Block also stops that person from
   using a code of yours again; Report (with Block) keeps one row in `#reports` for the owner to read in the AWS console. Closing the
   account removes the card, every friendship on both sides, codes, encouragements, blocks and reports.
2. **What a friend sees:** the name and up to three goals the person wrote, and any of: lessons done this week, mornings set, nights
   said good night, urges ridden out, the flame's level. Never a slip, a count that resets, the journal, notes, or times.
3. **Encouragement:** three ready-made ones (warm their flame, proud of you, with you today), one a day per friend. No chat.
4. **Community, coming soon:** a card on the Friends page; pre-join records the anonymous event and shows "You are on the list".
5. **Calm:** no ranking, no side-by-side counts, no "last seen", no badges, no push to friends. A quiet week shows just the name and goals.

**Second pass, the same day (the owner: "having them write out a bunch of goals is too much. Let's just have automated goals ... this will
tell them how often you do a lesson, how often you check up and use the app, and just a daily report you can choose when it lets them
know ... and then it's here's the code ... it should be a very clean process").** Goals are gone. Adding a friend is one screen: what the
friend will see, said plainly (lessons, check-ins and days in Daybook, the flame, a daily report at 9 PM), a first name the first time,
and three ways on at the bottom: Share my invite link, Share my code, Enter a friend's code. The items are shared from the start and each
can be turned off; urges ridden out stays off until turned on (the SOS answer stands). The daily report is a note the friend's own phone
makes at the hour the person picked (8 AM, 12 PM, 6 PM, 9 PM or off), naming only the person; the friend can mute it per friend. No
server push is needed, so it costs nothing.

**Third pass, the same day (the owner: "most people are going to only have like one person ... Having five like this is insane ...
it still does not meet our standards").** The page is built for one friend: your flame and theirs big and side by side in your sky
(alone, your flame waits beside one warm empty place; two friends make three flames; more are counted, not drawn); their report as one
card (what they did today, three big numbers for the week, zeros left out, and one tap to warm their flame); what they see of you as
one line that opens its own sheet (your card exactly as they see it, then the switches, the report time, your name, Leave); and the
community as a night of glowing fires on far hills, yours lit in front once you pre-join. `/friends?demo=1` shows all of it with a
made-up friend, with no setup and no account, saving and sending nothing.

Store review notes (Guideline 1.2): friends add each other only by a code one of them sends; what passes between them is a name,
up to three short goals (links, emails and phone numbers refused, with a word filter), numbers and three fixed encouragements. Each
friend has Remove, Block and Report; reports reach the owner, who answers within 24 hours at the support email.

### Fourth pass (November 15, 2026): the spark does something, a together streak, live notes, and the page rebuilt like Today

The owner: "Warming their flame does nothing ... research how Duolingo and other apps do it and make it look nice", "when they check
in and do stuff ... notifications right away", and later "the UI needs work. It still feels not put together." Research (Duolingo
Friend Streak and Quests, Finch's visits, Apple Fitness, Strava, Snapchat's hourglass as the trap) is in the side-session notes,
`friends-research-duolingo.md`. The owner's answers: the spark "visits and comes back"; "a together streak and it's just days they both
log in"; notes "can't overwhelm them ... [but] could replace other notifications and be part of how they get pulled to use the app".

- **The page** opens on a sky from edge to edge, like Today and Milestones: your flame and theirs big on one land, the together
  streak low on the left, the last seven days as dots on the right. Under it: their name, a spark of theirs waiting (with the way to
  today's lesson), their day and week in one panel, and **Send Sam a spark**. Then one panel of quiet rows (what they see of you, notes
  about them, add a friend) and the community, its title on its night picture. The demo note is one quiet line at the very end.
- **The spark** (core `SPARK`, services/api `sendCheer`, `sparkUsedBy`): it flies from your flame to theirs and rests there. The friend
  gets a note, sees it on Today's sky (`SparkTop`) and on Friends, and their next lesson ends with "Sam's spark was in this one"
  (`LessonFinish spendSpark`). The sender is told ("Your spark was in Sam's lesson today"). One a day to each friend.
- **The together streak** (core `togetherStep`, `togetherNow`): days in a row both opened Daybook, kept once per friendship on the
  server (`#tg/`), from each card's days of the last two weeks (`od`, never sent to a friend). The longest is kept; a gap is never said.
- **Live notes** (services/api `push.ts`, `notify`): when a person does a lesson or checks in, a friend who hears as it happens gets a
  push: "Just did today's lesson. Yours is waiting." (or "Send a spark?" once the reader's own lesson is done). At most 2 friend notes a
  day per person, one about each friend, none from 10 PM to 8 AM. Chosen when the friend is added (a switch on Add a friend and on the
  code screen) and changed on the friend's page: as it happens, once a day (the old daily report), or off. A friend heard as it
  happens has no daily report too: the live note replaces it.
- **Fifth pass, the look (the owner: "Close. Keep working on it ... my main issue is just design"):** a Sonnet critic held the page
  against Today and Milestones, and a Sonnet research pass looked at Duolingo, Strava, Apple Fitness and How We Feel
  (`friends-research-visual.md` in the side-session notes). Now three masses: the sky (both flames big on their own hills, one warm
  glow, the streak big between "You" and "Sam" with its seven marks, the flames leaning together on a day both were in), Today's own
  bright card for the one thing to do, then the week as marks and one quiet list (the community is a row with Pre-join). The friend
  page is settings only.
- **Not built:** a friend's note does not yet cancel Daybook's own lesson reminder for that day. That needs the server to send the
  reminders (a phone cannot change its scheduled notes while the app is closed). Worth doing if live notes prove to pull people in.
- **Needs a store build to work on a phone:** the app asks for the push token in JS that ships with the next TestFlight build from
  main, and Expo needs the app's APNs key (set once in EAS credentials, an Apple sign-in, the owner's). Until then, friends hear by the
  daily report, as before.

## Lessons with soul again: every lesson rewritten, a Short and a Long (the owner, November 14, 2026; planned, samples first)

The owner, November 14, 2026: "the lessons have dropped in quality dramatically", and "these lessons need to be enshrined in stone".
The standard, why it slipped and the lock are in `docs/lessons.md`. The research is in the side-session notes:
`peterson-ideas-research.md` (27 ideas, 15 tales, from lecture transcripts) and `lds-speeches-research.md` (33 talks, read whole).

It helps the person: every lesson teaches something they had not thought of, from an angle they did not expect. It helps Daybook:
lessons are the spine of every day, and a lesson worth telling a friend about is what keeps people coming back and recommending the
app.

**How it is done (high effort, Opus writes every word):** batches of about six lessons, in path order. Each batch is shown to the owner
(the old version beside the new, Short and Long) on the web before it merges. The lock (`test/lesson-lock.test.ts`) is updated only
for the lessons the owner said yes to. Each lesson keeps its id, its place on the path and its title unless the owner agrees to a new
one, so nothing earned moves. The card shape changes in core (`lesson-turns.ts`): story first, an optional guess about the story,
the turn, the line that sticks, Today, and a question only the person can answer, with no graded check. Scenes use the person's own
hard moment from setup and the log, never a clock time for everyone.

**The map (a first draft; the owner may move any of it):** the kind of each lesson, and the story that carries it.

| Lesson                                                                                    | Kind                        | What carries it                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| l1 You do not need to feel ready                                                          | Study story                 | The small sign in the window (Freedman and Fraser, 1966): one small yes changed who people thought they were                                                                                                                            |
| l2 Urges are waves                                                                        | Study story                 | The white bear and the bell (Wegner, 1987)                                                                                                                                                                                              |
| l3 Why one slip snowballs                                                                 | Study story                 | The milkshake before the ice cream (Herman and Mack, 1975)                                                                                                                                                                              |
| l4 Late and low (to become "When you are worn down")                                      | Study story                 | A sleepless night turns the brain's reward up (Gujar and Walker, 2011)                                                                                                                                                                  |
| l5 Name the act, not yourself                                                             | Breakdown                   | "What is the difference between guilt and shame?" (Renlund: "it was me, but it is not me")                                                                                                                                              |
| l6 Kindness after a slip                                                                  | Study story                 | After a failed test, the students who were kind to themselves studied longer (Breines and Chen, 2012)                                                                                                                                   |
| l7 Secrets are heavy                                                                      | Study story                 | People keeping a big secret judged a hill steeper (Slepian, 2012)                                                                                                                                                                       |
| l8 Wanting to be loved                                                                    | Study story                 | Strangers grew close through 36 questions, asked in turns (Aron, 1997)                                                                                                                                                                  |
| l9 If this, then that                                                                     | Why this works              | How a plan made ahead moves the decision out of the hard moment                                                                                                                                                                         |
| l10 Change the setting                                                                    | Study story                 | The soldiers who came home from Vietnam (Robins)                                                                                                                                                                                        |
| l11 What to call it                                                                       | A word taken apart          | Addictus, bound for a time; decide, to cut off                                                                                                                                                                                          |
| l12 What getting better looks like                                                        | An old tale                 | The workers hired at the last hour were paid the full day (Holland, "The Laborers in the Vineyard")                                                                                                                                     |
| l13 Name the feeling                                                                      | Study story                 | Putting a feeling into words calmed the brain's alarm (Lieberman, 2007)                                                                                                                                                                 |
| l14 A longer breath out                                                                   | Why this works              | The heart slows on every breath out                                                                                                                                                                                                     |
| l15 Move your body                                                                        | Why this works              | A short walk cut cravings in trials with smokers                                                                                                                                                                                        |
| l16 Thoughts are not orders                                                               | Study story                 | Ordinary people reported the same unwanted thoughts as patients (Rachman and de Silva, 1978)                                                                                                                                            |
| l17 The first link in the chain                                                           | A moment from a life        | A pilot's point of safe return, and the lie of "no return" (Uchtdorf)                                                                                                                                                                   |
| l18 Thoughts that give permission                                                         | Study story                 | People defended a face they never chose (choice blindness, Johansson and Hall, 2005)                                                                                                                                                    |
| l19 Learn from your own log                                                               | The hard truth              | Compare yourself to who you were yesterday (Peterson)                                                                                                                                                                                   |
| l20 Fewer fights, not more willpower                                                      | Study story                 | The beeper week (Hofmann, 2012)                                                                                                                                                                                                         |
| l21 Missing a day                                                                         | Study story                 | Missing one day did not stop a habit from forming (Lally, 2009)                                                                                                                                                                         |
| l22 When values and habits clash                                                          | Breakdown                   | "Does it hurt this much because I am out of control?"                                                                                                                                                                                   |
| l23 Plan the empty hour                                                                   | The hard truth              | The mind is a stage that never stays empty (Packer), and what fills an hour nobody claims (Peterson)                                                                                                                                    |
| l24 What therapy is like                                                                  | Why this works              | Fit between the two people is one of the best signs of how it goes                                                                                                                                                                      |
| l25 The 12 steps in plain words                                                           | Study story                 | Helping others kept people sober (Pagano, 2004)                                                                                                                                                                                         |
| l26 SMART Recovery (off path)                                                             | Why this works              | Very different programs got similar results                                                                                                                                                                                             |
| l27 Mindfulness and relapse prevention                                                    | Study story                 | The year-long trial of noticing urges (Bowen, 2014)                                                                                                                                                                                     |
| l28 Why groups help                                                                       | Study story                 | Habits spread through friends of friends (the Framingham study)                                                                                                                                                                         |
| l29 God and a plan                                                                        | Breakdown (faith)           | Nehemiah prayed and set a guard. Pray for strength more than for the problem to vanish (Bednar)                                                                                                                                         |
| l30 A pause for prayer or quiet                                                           | Why this works              | An emergency song for the stage of the mind (Packer)                                                                                                                                                                                    |
| l31 Come back as you are                                                                  | An old tale                 | The father runs while the son is still far off. There is no roadblock home (Kearon)                                                                                                                                                     |
| l32 Forgiveness and a fresh start                                                         | A word taken apart          | Repent: to turn back                                                                                                                                                                                                                    |
| l33 Wanting is not liking                                                                 | Study story                 | Berridge set out to prove dopamine is pleasure and found it was wanting                                                                                                                                                                 |
| l34 The cue comes first                                                                   | Study story                 | The monkeys' brains fired at the light, not the juice (Schultz)                                                                                                                                                                         |
| l35 Catch the autopilot                                                                   | Study story                 | People ate stale popcorn in a cinema by habit (Neal and Wood, 2011)                                                                                                                                                                     |
| l36 What the habit does for you                                                           | An old tale                 | The dragon's gold (Peterson)                                                                                                                                                                                                            |
| l37 Who you are becoming                                                                  | A word taken apart          | Character: a mark cut by many strokes                                                                                                                                                                                                   |
| l38 Say "I do not"                                                                        | Study story                 | "I do not" against "I cannot" (Patrick and Hagtvedt, 2012)                                                                                                                                                                              |
| l39 A year from now (angle to change)                                                     | The hard truth              | Meaning over what is easy now (Peterson). The owner was unsure about the future-self angle                                                                                                                                              |
| l40 Your log is your evidence                                                             | Study story                 | People chose the longer cold-water test because it ended milder (Kahneman, peak-end)                                                                                                                                                    |
| l41 The picture and what it gives                                                         | An old tale                 | Pleasure Island, with the caps over the ears (Collodi; Peterson)                                                                                                                                                                        |
| l42 Crowd out the picture                                                                 | Study story                 | A block game cut cravings (Skorka-Brown, 2015)                                                                                                                                                                                          |
| l43 Come back to the room                                                                 | Why this works              | What the senses do for a mind caught in a picture                                                                                                                                                                                       |
| l44 Play it forward                                                                       | The hard truth              | Lampwick's "nothing matters" comes right before the loss (Peterson on Pinocchio)                                                                                                                                                        |
| l45 Words from a calm day                                                                 | An old tale                 | Odysseus tied to the mast to hear the Sirens                                                                                                                                                                                            |
| l46 What getting free feels like                                                          | An old tale                 | The wilderness between Egypt and the promised land, and the people who missed Egypt                                                                                                                                                     |
| l47 Your partner and the truth                                                            | Breakdown                   | "Would telling them only hurt them?"                                                                                                                                                                                                    |
| l48 Sex after porn                                                                        | Why this works              | Watching yourself is what spooks it (Masters and Johnson's "spectatoring")                                                                                                                                                              |
| l49 Day 30, 60, 90, and after                                                             | Study story                 | People sure of their self-control walked closest to temptation (Nordgren, 2009)                                                                                                                                                         |
| l50 to l53 (alcohol, gambling)                                                            | Mixed                       | Kept to their habit; written after the porn path                                                                                                                                                                                        |
| l54 The morning self and the night self (to become the rested self and the worn-out self) | Why this works              | The rested self sets up the hours that come later                                                                                                                                                                                       |
| l55 Where the phone sleeps                                                                | Why this works              | Twenty seconds of trouble is enough to change what people do                                                                                                                                                                            |
| l56 A wall with doors                                                                     | Why this works              | The delay a filter makes is the time an urge takes to pass                                                                                                                                                                              |
| l57 Nobody gets free alone                                                                | A moment from a life        | Bill W. at the hotel lobby phone, Akron, 1935                                                                                                                                                                                           |
| l58 When the habit is carrying something heavier                                          | Breakdown                   | "Is it weak to need help?"                                                                                                                                                                                                              |
| g1 to g12 (faith)                                                                         | Faith versions of all kinds | Wilcox's piano lessons, Holland's "Be Ye Therefore Perfect, Eventually" (perfect means complete), Lot's wife (look back for embers, not ashes), Cowley (borrow faith until you have your own), Jacob wrestling and walking away changed |

**How a story card looks (the owner, November 14, 2026, settled on samples):** the picture first and big, the heading under it (28
points, 22 when long), the words at 20 points in a slightly softer white, one key phrase in bold, and the flame small at the side,
coming back to the middle on questions and cards with no picture. The words land all at once: sentences fading in one by one felt
"glitchy". Every card in the remap gets its one bold phrase.

**A third length, Deep, about 10 minutes (the owner, November 14, 2026: "if we've got more content and we can like make it good ... we
should also have a 10-minute lesson option ... But only suggest that if they go into the settings and enable like the 10-minute option,
because I don't want to overwhelm them").** Short (about 2 minutes) and Long (about 5) stay as they are. Each lesson in the remap gets
Deep cards (`deep: 1` in a story): the rest of the study, the story around it, a second study or tale, and a question to sit with. Deep
plays every card. It is offered only in Settings, Lesson length, never on a lesson's first page or in a nudge, and once a person picks it,
the lesson's first page shows it beside Short and Long. Settings shows the choice only once every lesson on the path has its Deep cards,
so the label is never a promise the lesson does not keep. Medium effort for the player and settings (`learn.len` gains `d`, mapped in
`normSettings`); the Deep words are written with each batch.

**New lessons the research found, to add later with the owner's yes:** Cain and Abel (resentment, "it is not fair, so why try"),
your conscience is information and not only punishment, Jacob's limp, borrow someone's faith until you have your own (in plain words
for everyone), and the load that gave the truck traction (Bednar).

**First batch:** l1, l2, l3, l10, l11 and l41, the three study stories and the word the owner has seen, plus Pleasure Island.

## Mithras people come to Daybook, and a journal Insights page (the owner, November 13, 2026; built and merged November 13, web-tested, the app checks with the testing chat)

The owner, November 13, 2026: "push users to come use this app instead and offer to transfer all their logs and journal data over to
the new app ... it would remember there streak all there journal entries etc... also we'd start them from campfire". The owner also
wants a minimal journal Insights page like the one in Mithras.

It helps the person: someone who already did real work in Mithras does not start from nothing, and their journal comes with them.
It helps Daybook: Mithras has real users, and each one who comes over is a person Daybook did not have to find.

### What Mithras is and what it stores

Mithras is the private repository `jdsmith2004/DeepWork` (bundle id `com.jeff.deepwork`, Expo 54, version 1.0.15). The repository has
one commit, from January 6, 2026. Whether that matches the build in the store is the first question below.

Everything a person keeps is in Supabase rows under their user id. Local copies in AsyncStorage are caches only.

| Mithras table                      | What it holds                                                                                                                                                                                             | In Daybook                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `journals`                         | `created_at`, `title`, `content`, `emotions` (a list of ids from a mood-meter grid of about 190), `word_count`, `reflection_data` (where, doing what, with whom, answers), `response_plans`, `is_deleted` | **Maps cleanly.** One `JEntry` each: `d` is the local day of `created_at`, `at` its time, `t` the title as the first line and then the text, with where, doing what and with whom as plain lines under it. `w` is the first emotion mapped to Daybook's `FEELINGS` (both are four-quadrant mood meters): the same word where it exists, else the nearest word in the same quadrant. The other emotions go in `tags`, plus the tag `mithras`. Deleted rows are skipped. Word counts are counted again from the text. |
| `streaks`                          | `current_streak`, `longest_streak`, `streak_days` (win days as dates; a setback is the same date with the year minus 100)                                                                                 | **Maps, with care.** Each setback becomes a slip on that day (time unknown, note "From Mithras"), so the log is true. `day1` and `start` become the first Mithras day. `longest_streak` becomes the floor in `seen.longest`, so the longest run carries over even where Daybook would count it differently. The win days must count as known days (so `away.ts` does not mark the gaps "unknown") without earning check-in points: a small marker on the day, decided in the build.                                 |
| `goals`                            | title, category, progress, target, due date                                                                                                                                                               | **No home.** Daybook's goals are small and set by the app. Listed in the import summary as not brought over.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `tool_sessions`                    | the deeper reflection (body, descriptors, answers)                                                                                                                                                        | **No home.** Too tool-shaped to be a journal entry. Not brought over.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `user_profiles` / `profiles`       | onboarding answers: habit, how often, how long, motivations                                                                                                                                               | **Partly.** The habit and how often prefill Daybook's setup; setup still runs (it builds the plan and ends on the account ask).                                                                                                                                                                                                                                                                                                                                                                                     |
| `ai_interactions`                  | AI coach chats                                                                                                                                                                                            | **Not brought over.** Daybook has no AI coach, and the chats are not the person's own words alone.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| urges, moods, focus and meditation | not stored at all                                                                                                                                                                                         | Nothing to bring.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

What would be lost: goals, deeper reflections, AI chats, the icon and color of each emotion, and Mithras's "net streak" (+1 a win,
-0.5 a miss). Daybook's count then works its own way from the imported days; the longest run stays as Mithras had it.

### "Start them from Campfire"

Mithras has no Campfire. It has no levels, points or flame stages at all: only a streak, and confetti on day 7, 30, 60, 90 and 100. So
"Campfire" is Daybook's third flame form (`levels.ts`: Spark 0, Kindling 90, **Campfire 270**, Torch 540, Beacon 900 points).

Recommendation: an import with real history (at least 7 Mithras days or 3 entries) starts at Campfire, step 1: `seen.pts` set to 270,
the existing floor `gameCompute` already honours. That is about six steady days of Daybook, so it is a welcome for work done elsewhere,
not inflation. Only the floor is set: everything after it is earned in Daybook, and the floor never drops (earned things stay earned).
`seen.level` and the badges seen are set in the same step, so the import brings one moment, "Your fire came with you: a Campfire",
and not a flood of level and badge celebrations. An empty Mithras account starts at Spark like anyone.

Imported slips earn the 5-point honest log like any slip; journal entries earn nothing, as now.

### The way across

**A. An export file.** A new Mithras build writes a file; the person saves it and opens it in Daybook (`readBackup` already takes a
Daybook-shaped file). Risks: it only works for people who install the new Mithras build first; handling a file on an iPhone (share
sheet, Files, picker) loses people; the file sits in Files unencrypted.

**B. An import inside Daybook (recommended).** A "Bring my Mithras journal" row (Settings, and once in setup). The person signs in to
Mithras inside Daybook: Sign in with Apple, or the Mithras email and password, sent only to Mithras's Supabase. Daybook then reads only
that person's rows, with that person's sign-in, straight from Supabase to the phone, builds the records in core (`mithras.ts`), shows a
preview ("212 entries, your longest run 41 days, a Campfire"), and on Yes lands them through `restoreBackup`-style merging, which keeps
what was earned. The Mithras session is then signed out and thrown away.

- It works for every Mithras person, even one who never updates Mithras or has deleted it.
- No Daybook server ever sees the data: it goes from Supabase to the phone, and syncs only if the person has an account and sync.
- No account is needed in Daybook, and nothing is locked: care stays free.
- Plain `fetch` to Supabase's auth and REST endpoints; no new library. The Supabase URL and anon key ship in Daybook (public by design).
- Risks: it is only as safe as Mithras's row-level security (below). Imports run once, so a second import must not double entries:
  each `JEntry` id is made from the Mithras row id, so importing again replaces instead of copying.

**C. A server-side move.** A job with Supabase's service key reads every Mithras person's rows and writes them into Daybook accounts.
It conflicts with "Privacy first" twice over: it is something that reads people's logs on the server, and it needs the move to match a
Mithras person to a Daybook account, which joins identities Daybook keeps apart. It also moves everyone, not only those who choose it.
Not recommended.

**Sign-in does not carry over as such.** Daybook accounts are Cognito in the owner's AWS; Mithras is Supabase Auth. Passwords cannot be
moved (Supabase keeps hashes Cognito cannot take, and Daybook asks for 12 characters). A Cognito "migrate user" trigger could check the
password against Supabase on first sign-in, but it needs a new Lambda that handles passwords and a role made in `infra/bootstrap`, for
little gain. Instead:

- Apple: Mithras and Daybook are under the same Apple developer team (checked), so the person's Apple identity is the same in both, so "Continue
  with Apple" in Daybook just works, and the same Apple sign-in can open their Mithras rows once Daybook's bundle id is added to the
  Apple provider in Supabase (owner, in the Supabase dashboard).
- Email: the person types their Mithras email and password once in the import sheet. After the import, the account ask offers a Daybook
  account with that email filled in.

### Found in Mithras that needs the owner now (before anything ships)

- **Row-level security is off on several tables (measured November 13, 2026).** A request with only the public anon key (which ships
  inside the Mithras app) and no sign-in, asking for a row count and no contents, was shown: `users` 242 rows, `user_profiles` 242,
  `streaks` 228, `profiles` 166. `journals`, `goals`, `tool_sessions`, `ai_interactions` and `streak_logs` showed 0 (protected, or
  empty). So today anyone can read Mithras people's emails, onboarding answers (the habit, how often) and streaks. The owner turns
  RLS on for those four tables with "own rows only" policies in the Supabase dashboard, first, before anything else. Plan B depends
  on it too.
- **Secrets are committed** in `.env`: the Stripe secret key and the DeepSeek key (whose `EXPO_PUBLIC_` copy is also inside the shipped
  app). Rotate both; the repository being private does not cover the copy in the app.
- **No account delete.** The Settings button does nothing. Apple requires an in-app delete for apps with sign-up, so the new Mithras
  build may be rejected without one (a Supabase function that deletes the person's rows and auth user).

### The Mithras side: one new build

- A full-screen moment on first open: "Mithras is becoming Daybook", the flame, what comes over (the journal, the streak, a Campfire),
  one button to Daybook in the App Store (or straight into Daybook's import sheet with `daybook://import/mithras` when it is installed),
  and a quiet link to keep using Mithras for now. A row in Settings for later. Mithras keeps working; nothing is taken away.
- The account delete above, and the RLS fix if it is needed.
- The store text follows Daybook's rule: no explicit words in the listing or What's New.
- The build: a local one (`eas build --local` or Xcode), which uses none of the 15 monthly EAS builds; an EAS cloud build only with the
  owner's yes for that build. Mithras has its own Expo project and an `app.json` / `app.config.js` that disagree (versions 1.0.15 and
  1.0.13, two project ids), so the first step is finding which one the store build came from.
- Later, a date when the Mithras server stops (the owner picks; six months after the build is a fair default), said in the app first.

### A journal Insights page, minimal

Reached from the journal only: a small chart mark in the journal's header. Not in Settings, which holds no pages of one's own record.
Free: it is the journal's own count, and a journal that shows its growth gets written in more.

From top to bottom, all from Daybook's own `Journal` (and the feelings the journal timeline already shows):

- **Three numbers in a row**, each a big number with a small word under it: entries this year, days written, words written (counted
  from the text). No cards around them: space and the numbers, as in Mithras.
- **The month**, a plain calendar with a warm dot on each day with an entry; swipe for earlier months. One meaning only (a dot is an
  entry), so it reads in two seconds.
- **The feelings you felt most often**: the top five as horizontal bars on one baseline, the word at the start, the count on the end of
  the bar, each bar in its feeling's own quadrant color. No legend.
- **Empty**, it is the same page drawn in gray: zeros, an empty month, five gray bars with no words. No sentence asking the person to
  write (show it, do not say it).
- Spirit: a small flame sits by the words-written number and grows a little with the count, the one living thing on the page. It is not
  a second chart.

It follows "The look": one type scale (the numbers 34, labels 13), no capitals, no tinted icon circles, no card inside a card. The
chart reads in two seconds: one shared baseline, the number on the mark, no second meaning.

### Built (November 13, 2026, on `claude/mithras-import-685ea3`, merged to main under "Web first")

The owner accepted the recommendations (B, the import inside Daybook; Campfire for real history; goals and reflections left; the
feelings bars count everything the journal shows) and asked for it to be "more obscure": it is not a feature Daybook shows everyone.

- **Where it opens.** Only from Mithras's link, `daybook://import/mithras` (Expo Router route `app/import/mithras.tsx`), and from one
  quiet row in More, Save a copy, "Bring a Mithras journal", under Restore. No row in setup, no card on Today. A link that comes
  before setup is remembered on the device (`lib/mithras.ts`, never synced): the person signs in and says yes first, setup then
  starts from Mithras's habit and how often (they can change them), and as setup ends Today opens the import again, which lands
  at once and shows the moment. If the app closed in between, it asks for the Mithras sign-in once more (what was read is held in
  memory only). The X closes it for good; the Settings row stays.
- **The pages.** Sign in: Continue with Apple low by the thumb, "Use my Mithras email" as the quiet second way (the email and
  password and their button sit at the top, the flame under them). Then what was found: the number of entries big, the streak
  days, the longest run, "Your fire starts as a Campfire" in the sun's color, and "Your goals, reflections and coach chats stay in
  Mithras". Bring it over. Then the moment: the finish burst at the new form, "Your fire came with you." A second import says
  "Everything was already here." when nothing changed.
- **Core** (`mithras.ts`, `mithras-feelings.ts`, checked by `test/mithras.test.ts`): plain fetch to Supabase auth (password and
  Apple `id_token` grants, with Daybook's nonce) and REST, every read filtered on the signed-in id and every row checked again on
  the phone, 500 rows a page, signed out after reading. The mapping is the table above, with these decisions made in building:
  - Entry ids are `mi` plus the uuid's first 8 and last 14 characters, so a second import finds them. An entry the person changed in
    Daybook since the last import is never overwritten; one changed in Mithras comes again. A deleted entry comes back on a second
    import (nothing remembers the deletion).
  - A win day is a new mark on the day, `Play.mw` ("a win logged in Mithras"): it earns nothing, starts the log, and tells the
    night free (truth.ts `toldOn`, log-start.ts `loggedDay`, normP, sync's mergePlay). A setback is a slip with no time, "From
    Mithras", one per day, never added to a day that already has a slip.
  - The start, Day 1, the step-down start, `awayFrom` and `countFrom` move back to the first Mithras day only when the person's own
    Daybook days all sit after the quiet-day and one-count rules began (true for everyone who started Daybook after October 30), so
    no old rule changes under their own record. So the weeks between Mithras and Daybook are not made up as free days: they are a
    gap, and Welcome back asks about it, after the import's moment has closed.
  - **The Campfire welcome is points that come with the import, not only a floor** (`Settings.mith.pts`, added once in legacy
    `totalPoints`, never more than 270, kept by keepEarned). A floor alone (`seen.pts` 270) would have frozen the flame for about
    six days, since the first Daybook points would only fill up to it. The first import with real history adds whatever brings the
    total to exactly Campfire's first step; everything after shows on top. The level, badges and quests it reaches are marked seen
    in the same change: one moment.
  - **The fire's memory starts at the import** (flame-low.ts `fireStart`): without it, a person who just arrived met "Your fire is
    down to embers. 14 days with nothing done." on their first Today, because the weeks after Mithras read as days they let the fire
    go.
- **Insights** (`app/insights.tsx`, core `journal-insights.ts`): the chart mark in the journal's header, the journal's own night
  page, three numbers, the month with dots and arrows (or a swipe) for the months before, the five feelings as bars on one baseline
  with the count at the end, and the empty state drawn in gray. A small living flame (the person's form) sits by the words written
  and grows a little with them.
- **Tracked**: the `import` event (stage: link, open, signed_in, read, landed, closed, failed; how; entries and days in bands only),
  and `from: mithras` on a cold open through the link. On the fixed lists and the privacy page; the privacy page has a "Bringing a
  Mithras journal" section and Supabase under other companies. The App Store privacy label does not change (nothing new is
  collected by Daybook). The sync Lambda takes the new names once it deploys; until then only those events are dropped.
- **QA builds** answer from a made-up Mithras (`lib/mithras-fake.ts`) when built with `EXPO_PUBLIC_MITHRAS_FAKE=1`: any email with
  the password "test", and Apple. No real Mithras account was used to test.

### For the owner before it ships

1. **Sign in with Apple for Mithras inside Daybook: done** (November 13, 2026). `com.jdsmith2004.daybook` is in the Mithras
   Supabase Apple provider's Client IDs, after `host.exp.Exponent,com.jeff.deepwork,com.jeff.deepwork.service`, and Mithras's
   `delete_my_account()` is live (signed-in callers only). The Daybook website would still need its web Services ID added there.
2. **Walked on the iPhone simulator** (a local Debug build with the made-up Mithras, November 13): the link before setup and while
   the page is open, Apple's error line, the email page, setup with Mithras's answers, the Campfire moment, Open the journal, Welcome
   back, Insights paging and a second import from More. Three fixes came from it (setup keeps Mithras's answers over a setup already
   begun; the journal lands once; Welcome back waits for Today). Apple's own sheet was not walked (the simulator had no Apple ID);
   that is for TestFlight. Nothing is lost or doubled: `test/mithras.test.ts` lands 1,236 made-up rows (a very long entry split
   into parts, one dated ahead, one read twice, two with clashing short ids) and checks every word and time.
3. Row-level security: the owner decided on November 13 to leave it off ("we're gonna port over users then shut down the app"). The
   import never reads anyone else's rows: every read names the person's own id, and the phone drops any row that is not theirs.

### Three small ideas from Mithras, added (November 13, 2026)

The owner: "add this stuff to daybook if we can make it fit easily and well". All three fit, each in a place that already existed:

- **My line.** The person's own words for what counts as a slip and what is a clean day, written once in My plan, If I slip
  (`settings.myLine`, core `plan.ts`), and shown quietly under "What happened?" on Already happened, so "does that count?" is
  settled before they answer. Synced with the plan like every other plan line, never in an event. No setup page and no prompt in
  the log: the moment of logging is one tap, and a link there would pull a person away from it.
- **The feelings before a slip.** Pattern already showed what was named ("What you have felt") but not which feelings come before
  a slip. One more sentence on that card, from the whole log (core `patFeelSlip`): only what was named before the slip counts on a
  slip day (so the shame after is never read as the cause), at least five feelings on each side, and a word must lean toward slips.
  A sentence, not a chart: it reads in two seconds. The numbers sit in the card's table.
- **If the urge were a thing.** A page in the SOS ride, once a ride, right after the first real move (core `ride.ts` RIDE_OBJECT):
  six things to tap (a tight knot, a hot stone), then the thing is watched from a step back while it softens into a circle, and the
  ride flows on. Next skips it; passed over three times it stops coming. Never in a practice ride, nothing typed, and the event
  value is `object` only (never which thing).

## Lessons like Duolingo, and lessons that meet the night (the owner, November 12, 2026: "heavily use this for inspiration everywhere in the app"; WP11 in docs/review-plan.md; built on `claude/lessons-redesign-22657d`, show first)

Why: Fable's review found the lessons do not meet the person where they are (C8), and the owner made Duolingo the model for lessons.
It helps the person: the first week fits his own nights, and every card asks for a tap. It helps Daybook: lessons that feel alive
are read more, and the free account ask after seven lessons stays (D8).

- **The player.** There is no Quick or Full door: the short cards are the lesson, with More on each. Every card is answered:
  - a question;
  - a guess;
  - a turn;
  - two answers on a plain card, never graded ("That rings true" / "Not sure yet", "That sounds like me" / "Not quite me" when the
    flame asks, "That surprises me" / "I thought so" on a number);
  - the line the person will try, which lights green.

  A thick bar fills with a shine as cards are answered. After each answer a green bar slides up with praise, the flame's reply and
  Continue. It brings a knock, and a short sound only when sound is on (the owner: not worried about sound now). Put it to work and
  the deed are the last cards; then one finish page, WP8's `LessonFinish`, with one Continue back to where the lesson opened.
  `components/lesson-play.tsx`.

- **The map.** Up next breathes and has a bobbing "Start" bubble, or "Locked" when it waits for a free account.
- **The path (core).**
  - A front track of seven from two setup answers: most days and late at night gets l54, l34, l55, l9, l4, l1, l3.
  - Three hooks:
    - after a slip told, the after-a-hard-night list;
    - after the first free night told, l38;
    - after an urge ridden out, l40.
  - l22 moves after the first week for most days.
  - Seven free lessons on every path, counted on the person's own path.
  - No Next into the sign-up on a slip day.
  - A locked lesson says so on Today.
  - The account card shows from day 7 only.
- **Five new lessons** (`lessons-night.ts`): The morning self and the night self; Where the phone sleeps; A wall with doors; Nobody
  gets free alone; When the habit is carrying something heavier.
- Effort: medium (screens, words, rules); the path order is tested in `test/lesson-path.test.ts`.

## The morning, not the moment: help for the person who does not want to stop (the owner, November 11, 2026; approved November 11, 2026, each question the recommended option)

The owner asked what it would take for Daybook to actually help, because it still does not help them. This plan starts from the owner's
own answers about their hard moments (asked in the chat, November 11; kept general here, since they are personal), then a walk through
the app at 11 PM, then four research passes (in the side session notes folder for this group: `help-research-motivation.md`,
`help-research-accountability.md`, `help-research-rivals-waits.md`, `help-research-quitters.md`). It builds on "Becoming free" below and
changes parts of it; the last part says which.

### What the owner told us

- **The moment.** Late at night in bed, alone at home, bored. Scrolling feeds comes first, and is often used to work up to it. In the
  moment there is almost no resistance: it sounds good, it usually feels good, it does not feel bad afterwards, and it seems to cost
  nothing. Daybook is not opened. When it comes to mind, the answer is "not now".
- **When the person is sure.** In the morning. The reasons are real and all four apply: faith and values, a future marriage, time and
  energy and focus, and not liking who they are when hooked.
- **What worked.** A structured program, for a long time: reporting every day, a group, a leader, steps. It ended because they fought so
  hard they burnt out, and stopped trying for years. Blocking and deleting apps, being busy, a run they did not want to break, and telling
  someone all worked for a while. "I need something that is consistent in pushing me in my life."
- **People.** One family member they would let in. With slips most days, telling them broke down into hiding and silence. The people
  close to them already know; daily logging never stuck.
- **Daybook.** Easy to ignore, built for a fight they skip, nothing at stake. "Do one little thing" never gets pressed, because they are
  always about to do it.
- **A good week.** Everything together: work going well, exercise, good habits, people, faith, sleep, off the phone.
- **What they chose.** A wait, not a wall. A one-minute morning, if it is quick. A weekly note to that one person with effort only, never
  a slip. And all four of: fewer, not never, at first; build the good week; defenses, not willpower; real stakes.

### What that means

Daybook is built for someone who wants to stop and needs help getting through the urge: SOS and its tools, Already happened, Rekindle,
Walk it through. That person is real and keeps every tool. But the owner loses before any urge "arrives": the choice is made by someone
who, right then, does not want to stop. Every tool Daybook has asks that person to fight. The person who wants to quit is the one who
wakes up in the morning, and Daybook barely talks to them (the morning check-in was retired on October 23).

So the center moves. **Daybook works for the morning self, and lets the morning self reach into the night.** The night is met with
defenses set hours earlier, not with persuasion, and the week is built around a good life, not around a fight.

The research agrees on the main points, though nobody has tested this exact person (`help-research-motivation.md`):

- The hot-cold gap is solid: the calm self cannot feel what the evening self will want, and arguing with the evening self raises the very
  talk that predicts worse outcomes (Loewenstein; Magill on sustain talk; moderate).
- A plan made ahead and a check afterwards worked where it was tested: a weekly plan and a check cut binge-drinking days by about a third at
  9 months (Suffoletto, n=765; moderate). Writing down what happened helps (Harkin meta-analysis; moderate to strong).
- A short wait with an easy way out, at the app that starts it, cut app openings by 57% over six weeks (one sec, PNAS 2023; moderate). The
  wait and the exit did the work; the message shown during the wait did nothing. No study has tested a delay before porn itself.
- The person's own reasons, in their own words, are the strongest kind of motivation (Williams 2009, self-endorsed motivation, 24 months;
  moderate to strong). Lectures are not.
- People with good self-control avoid temptation more than they resist it (Galla and Duckworth; moderate), and the "willpower runs out"
  idea failed to replicate. Defenses, not willpower, is the right instinct.
- Fewer, not never, is a fair first goal: alcohol reductions hold for years; in the porn ACT trial most people cut use a lot, a third
  stopped completely. Whether reducing leads to stopping later is not proven, so the app says "fewer" plainly, not "fewer, then none".
- A supporter helps through being kind, clear and expected, and expectations about effort work better than expectations about outcomes,
  which "can backfire" (Mohr's supportive accountability; `help-research-accountability.md`). Pressing for information raises hiding;
  being known and belonging do the work, and reporting is only the vehicle. No independent study shows filters or accountability software
  cut porn use.
- The biggest danger is leaving: a porn web program lost 89% of its people in six weeks. The daily ask must be tiny and skipping must cost
  nothing.
- What people who stayed free say most (`help-research-quitters.md`; stories and small studies, nothing on people free for years): it was
  doing a job (boredom, loneliness, stress, escape), and they got free when that need was met another way, not by attacking the habit.
  Friction on the on-ramps helped, "useful but not sufficient". One or a few people who knew, never a scoreboard. A whole-life routine:
  exercise, sleep, people, purpose, faith. The costs that felt real were next-day ones from their own life (lost sleep, fog, lost hours),
  not shame. And the danger is the second slip and the run of them, more than the first.

### The walk: Daybook at 11 PM, for this person

- **Nothing reaches out.** Notifications were on for 1 of 23 phone-days in the first two weeks. Screen Time is not on main. If the app is
  not opened, it does not exist at 11 PM.
- **If it is opened, Today is a status page that waits to be pressed:** the count, the level, Already happened, Walk it through, the
  pattern, "Lesson, Still open", "Check-in, Still open", "Wind-down, Open now". Nothing on it says put the phone down, or reminds the person
  of anything they said that morning.
- **Every tool assumes a willing person.** SOS opens into a breath. Already happened asks for a log at the worst moment to give one.
- **Everything that learns needs a log this person never makes.** Hard hours need two logged slips or six logged urges (core `risk.ts`,
  `MIN_SCORE`), so Screen Time's hard-hours schedules would never start for them. "Urges ridden out" stays at 0, so the proof lines that
  "Becoming free" step 1 puts on Today have nothing to say. The pattern stays empty.
- **The stakes are on the lessons, not the habit.** The fire burns lower only when no part is done (core `flame-low.ts`, `partDone`). A
  person who does the lesson and slips every night keeps a full fire. That is the "nothing at stake" the owner feels.

### The design: five changes

**1. The morning set: one minute, before the lesson (effort: high for the data, medium for the screens).**

The first time Daybook opens in the morning (from the morning note, 4 AM to 2 PM, once a day), two pages, then today's lesson:

- **"How was last night?"** Two choices: **Free of it** and **It happened**. This is the honest log, moved to the one time of day it is
  easy to give. "It happened" is saved as a slip on the night before (time unknown), counts as honesty, and gets no ceremony: "Logged. Today
  is open." Rekindle is one quiet tap away, never pushed. No stakes and no points shown, as CLAUDE.md asks after a slip.
- **"And this morning?"** One optional tap under it: Low, Okay, Good. Nothing is said about it then. After four weeks, the Sunday review
  shows the person their own mornings: "After free nights, you woke up good 5 times out of 6. After the others, once out of 4." This is
  the cost the owner says they never feel, shown from their own life, not from a lecture, and never in the hours after a slip.
- **"Who are you doing tonight for?"** The person's own reasons from setup (the "what has it cost you" and "who are you becoming" answers,
  and a short list of their own), one tap. Under it, one line: "Feeds and adult sites wait from 10:30 PM ›", yesterday's time unless they
  change it. **Set tonight.**
- Then today's lesson, as now. The lesson stays the daily thing to learn; the morning set is the daily thing to do.
- Skipping costs nothing that day. It counts in the week (below) and in the weekly note.
- For the person: the one who is sure gets to act, every day, in under a minute. For Daybook: a reason to open it every morning that is not
  a chore (the October 23 morning check-in asked two questions about last night and gave nothing back; this one sets up the night).

**2. The night wait (effort: high; changes Screen Time, which is on its own branch).**

The morning self's choices become the night's defenses. Built on the Screen Time work (`claude/screen-time-device`), with these changes:

- **The hours come from the person, not the log.** The morning set's time starts the night (and setup asks it, for people who said most
  days). `riskWindow` can still suggest a time once the log finds one.
- **Two waits, at the on-ramp and at the destination.** The feeds the person picks (the scrolling that starts it) get a short wait with
  an easy way out, all day, as one sec does (the evidence is for this). Adult websites get Apple's adult web filter
  (`ManagedSettings` web content, `.auto`) inside the night hours, lifted only after a long wait: 15 minutes by default (5, 15 or 30 in
  More), which is the owner's "wait, not a wall". The filter works in Safari, Chrome and Firefox and turns off private browsing; nothing
  shows it reaches the browsers inside other apps, so the feeds' wait matters as much as the filter. Both are always undoable in More and in Settings, as Apple requires.
- **The wait screen (`/pause`, already built) shows the morning:** "You set this up this morning." and the person's reason, quoted with
  the time they chose it. Then the timer and **Put it down and go to bed**. A future-you voice note plays here if they recorded one. No
  argument and no lecture: the research says the message does little; the wait and the exit do the work.
- **The stake, said before the choice, never after:** "Open it, and tonight goes in the week as a night you went through." That night then
  counts as a night the lock did not hold, in the week and in the weekly note (effort, not a slip: the note never says why).
- **Loosen slowly, tighten at once** (the hole people find in every rival is the rule, not the shield: one sec's schedule can be moved to
  3 AM in a second). A change that makes the night stricter (an earlier time, a longer wait, more feeds) works now. A change that loosens it
  (a later time, a shorter wait, the filter off) starts the next morning, and says so. "Lift every pause now" in More stays instant, as
  the Screen Time plan promises, but counts as a night the lock did not hold.
- **How the long wait works** (`help-research-rivals-waits.md`): the shield's button cannot open Daybook, so it posts a note that opens
  `/pause`; when the wait is over, Daybook saves an unlock time to the App Group and a DeviceActivity schedule lifts the filter for 10
  minutes, then it comes back. This rests on one developer's report and fails in some TestFlight builds (Apple forum thread 807934), so
  the app also re-checks the unlock time every time it opens, and it is tested on a TestFlight build before anything is promised.
- **Honest limit:** Apple lets the person turn all of this off in Settings in seconds. iOS 26.4 adds a 4-digit code that locks the
  Screen Time settings; a supporter could hold it. That is a wall, not a wait, so it is only ever a top rung the person climbs by choice,
  later, not part of this.
- For the person: defenses, not willpower, set by the self who wants them. For Daybook: the first thing in the app that works when the app
  is not opened, which is what keeps it on the phone.

**3. A record built from effort and the morning's honest tap (effort: high where it touches points and counts; medium for words).**

- New proof in `miles.ts`, for people who never open SOS: **mornings set**, **nights the lock held**, **free nights** (from the morning
  tap). "Free 3 of the last 7 nights", "You set up 12 mornings in a row", "Your lock held 9 nights this month".
- **Fewer, not never, as the weekly goal** for people who slip most days (step-down mode): this week's free nights against last week's,
  aiming for one more. The Sunday review shows it. Once a week passes with no slip, the usual goals return (CLAUDE.md: no big goals before
  that). The one goal Today names after "It happened" is the next free night, since the run of slips is the danger, not the first.
- **What it was doing for you.** Once a week, not each morning, the Sunday review asks it of the nights it happened: bored, lonely,
  stressed, tired, wanted it. The answers pick the week's good-week things (5, below): bored nights get a plan for the evening, lonely ones
  a person.
- **The fire's "part done" counts the morning set**, so a person who sets up the morning keeps their fire; a person who stops setting it
  up sees it burn lower, as built. Nothing is ever taken away from what was earned.
- For the person: proof that grows on the days they try, even before the slips stop. For Daybook: a record that fills for everyone, not
  only for people who log.

**4. One person, one note a week, effort only (effort: medium on the phone; high if the server sends it).**

- The person names one supporter (the "safe person" in My plan already holds a name). On Sunday, the review ends on "Your note to Alex":
  "This week Sam set up his nights 6 of 7 mornings, kept his night lock 4 times, and moved 3 days. He is working at it." Never a slip, a
  time, a count of nights it happened, or anything from the journal. **Send to Alex** opens Messages with it ready; one tap.
- The first note carries a short line for the supporter, from the research (CRAFT and supportive accountability): thank the person for the
  week, the same warmth for a good week and a hard one, never ask how many times. The app says this to the person too, so they know what
  the note asks of them.
- The person can stop the notes at any time, and the supporter is not told.
- For the person: being known again without having to confess, which is what broke last time. For Daybook: the one thing every program
  that worked for them had, and that no rival does without surveillance.

**5. The good week (effort: medium; after 1 and 3).**

- On Sunday, the person picks two or three things for the week from what makes a good week for them: move, a person, faith, bed on time
  with the phone out of the room, a goal at work or school. The wind-down ticks them off. The flame grows from them, like a lesson.
- "Do one little thing" goes; this is what it was trying to be.
- For the person: the replacement, not just the removal, and a life that does not burn out the way a fight does. For Daybook: a reason to
  open it on good weeks too.

### What this changes in the work now in progress

- **Screen Time** (`claude/screen-time-device`): hours set by the person, the short wait on feeds all day, the adult web filter back in
  (dropped by the owner on November 8 as "not worth it"; asked again below, since the web is where it happens), the long wait, the morning
  reason on `/pause`, and offered at the end of setup to people who said most days instead of unlocked on day 7. The 10-, 30- and 60-second
  waits stay for the feeds.
- **Proof where it counts** (building): add the effort proofs as sources, or the hero's proof line is empty for people who never open SOS.
- **Future-you notes** (building): play them at the wait, and offer recording at the end of a morning set, not only inside SOS.
- **The urge Live Activity** (#42): it starts only from SOS, which this person does not open. Hold it until the morning set and the wait
  are in.
- **Rekindle** (building): it also opens from the morning's "It happened", optional and quiet. The morning-after "what it gave, what it
  cost" moves to the Sunday review for people who slip most days, so the morning stays one minute.
- **The accountability partner** ("Becoming free", What stays out: wait until about 50 people a week): reversed. It is what worked for the
  owner, and the effort-only note avoids what the rivals got wrong.
- **Lessons first** (October 23): the lesson stays first among things to learn; the morning set comes before it. This brings back a
  morning moment, on the owner's word now, in a different shape.
- **Stop for now:** new SOS tools and more SOS polish. SOS stays as it is, free and one tap away, for the person who wants it.

### What stays out

- **Money stakes** (a pledge to a cause, a deposit). Most people refuse them (13.7% in Halpern 2015), App Store rules for paid
  commitments are unclear, and money after a slip is the worst review the rivals get.
- **Screen monitoring for the supporter** (Covenant Eyes style). No independent evidence, and the reviews are about resentment and
  bypassing.
- **Hard walls that cannot be undone.** The owner chose a wait, and Apple lets the person lift any Screen Time setting anyway.

### Questions for the owner (the owner, November 11, 2026: the recommended option on 1, 2, 4 and 5; 3 follows from 2)

1. **A morning moment again.** (a) Two pages before the lesson, from the morning note, once a day (recommended). (b) At the end of the
   lesson instead. (c) No morning; set the night in the evening wind-down.
2. **The waits.** (a) Feeds: a short wait all day (10 seconds, as one sec); adult sites: blocked in the night hours, lifted after 15
   minutes (recommended). (b) One wait for both, the person picks it. (c) As built: 10 to 60 seconds, night only, apps only.
3. **The adult web filter.** (a) On in the night hours, behind the long wait (recommended). (b) On all day. (c) Off, as decided November 8.
4. **The weekly note.** (a) Daybook writes it on Sunday and one tap sends it in Messages; nothing goes through Daybook's server
   (recommended to start). (b) Daybook's server emails it every Sunday by itself, even when the app is not opened (needs an account; the
   server holds only the three effort numbers; the privacy page changes).
5. **The stake.** (a) Going through the wait counts in the week and the weekly note, and the screen says so before the choice
   (recommended). (b) Also the fire burns lower that night.

### Steps, with the effort each needs

Steps 1 and 2 are built (November 12, 2026, the owner saw it on the simulator): core `morning-set.ts`, app `app/morning.tsx`. The hooks the
other parts use (tonight's time and reason, mornings set, free nights, last night's slip) are listed at the top of `morning-set.ts`.

Step 3 is built on `claude/night-wait` (November 12, 2026), compiled for the simulator with `DAYBOOK_PULL=1`, now on main. It waits for
the owner's iPhone, on a TestFlight build (the long wait's relock, thread 807934). Decided in building it: the night ends at 6 AM; a
looser choice made from 6 AM to 2 PM works at once (the morning self), any other time it waits for 6 AM; the feeds' all-day wait
replaces the old pause at 30 minutes in the hard hours; the long wait starts from More, Screen Time, in the night, keeps counting if
the person leaves, and opens adult sites only on a tap once it is over; nothing counts as a night gone through in the quiet after a slip,
since the stake is not said then; the morning line reads "Adult sites wait from 10:30 PM", since the feeds wait all day. The shape and
the hooks (`pullNights`, `pullNightHeld` for step 4) are in `night-wait-shape.md` in the side session notes.

1. **High.** Core `morning-set.ts`: when it shows, the last-night answer saved as a slip on the night before with no time (it feeds the
   count, points, `runLedger` and the hero: golden fixtures checked), the reason, the night time and the optional morning feel saved to the day; `partDone` counts it.
2. **Medium.** The two morning pages (`SceneFrame`, `Dock`, the dawn sky, the flame big) and the morning note pointing to them.
3. **High.** Screen Time: hours from the morning, the two waits, the adult web filter, the long wait's timer on `/pause`, the morning
   reason, setup's offer; on the owner's iPhone (the simulator cannot run it).
4. **High.** The effort record: mornings set, nights the lock held (written by the app on its next open from the App Group; Screen Time
   data never leaves the phone), free nights; `miles.ts` proofs; the weekly "fewer, not never" goal in the Sunday review.
5. **Medium.** The weekly note: the supporter in My plan, the Sunday page, Messages share, the stop switch. **High** if the server sends it.
6. **Medium.** The good week: Sunday picks, the wind-down ticks, the flame grows.
7. **High.** Measure it: anonymous events for a morning set done and a free night answered (on the fixed lists and the privacy page), so
   the north star can show whether free nights rise. Nothing from Screen Time is counted (Apple's license).

### Building chats

1. **Daybook: The morning set** (Opus, high then medium): steps 1 and 2. First, alone, since 3 to 6 read what it writes.
2. **Screen Time changes**: step 3, sent to the session that owns the Screen Time branch, not a new one.
3. **Daybook: The effort record** (Opus, high): step 4, after 1; tell "Proof where it counts" so the proofs land in one place.
4. **Daybook: One person, one note** (Opus, medium): step 5, after 1 and 4.
5. **Daybook: The good week** (Opus, medium): step 6, later.
6. Step 7 goes to the analytics session.

Each is built on its branch, looked at on the web and the simulator (Screen Time on the owner's iPhone), and shown to the owner before it
is merged. The owner is the first user: the right test is the owner using it for two weeks and saying whether the nights changed.

## Becoming free: the whole app around one change of identity (the owner, November 11, 2026; approved November 11, 2026, built and on main)

The owner asked for one plan that judges every moment by one question: does this help the person see themselves as someone who is free of
this, for good? This is the plan. It was made from the real app (`npm run journey`, November 11), the code (every notification, Live
Activity, widget and word), the first two weeks of usage, and five pieces of research. The research notes, with sources, are in the side
session notes folder for this group (`identity-research.md`, `slip-spiral-research.md`, `notifications-research.md`,
`rivals-identity-research.md`, `identity-map-notifications-words.md`, `usage-nov-11.md`, `journey-words.md`).

### What is true now

Daybook is closer to this goal than the idea list assumed. Much of it is built, but it sits in the wrong places.

- **The proof already exists, two taps deep.** Milestones (More, Milestones) has "Who you are becoming": "You are someone who rides out
  urges. 4 times", "...tells the truth, even about a slip", "...comes back after a hard night", "...has days free of it" (core
  `miles.ts`). It sits under the level, the points and a progress bar. Today has the person's own setup line ("I am someone who keeps my
  word to myself. You rode out an urge yesterday at 9:40 PM. 4 times now.") below the plan card, below the fold. The hero shows "Level 17 ·
  Torch, 35 points to Level 18". So the first thing a person reads about themselves is a score, and the identity is the last.
- **SOS opens straight into "Breathe out, 1 of 3".** Right for the first seconds of an urge. Nothing in it reminds the person that they
  have done this before, which is the strongest thing they could hear at that moment.
- **Rekindle opens on "Your fire did not go out."** It leads with hope, as it should. But the same page carries the toast "Saved · Slipped
  at 10:00 AM +5". A point score in the minute after a slip is a game voice at the most tender moment.
- **The lock screen never names the habit.** No notification, widget, Live Activity or icon says porn, slip, urge or the habit's name. Two
  things still leak: the lesson note "Day {run} ☀️ / {run} days of showing up" puts a count on the lock screen, and Screen Time's "This is
  when it gets you, and you are on it again" reads as a struggle to anyone looking over a shoulder.
- **Reminders already learn.** Five types (lesson, check-in, wind-down, Sunday, heads-up) pick the words that work and step down to every
  other day, then pause, after three misses. At most 2 notes a day plus one heads-up, an hour apart, kinder after a slip, no dimming notes
  for 72 hours after one. The come-back run stops itself ("I will stop these for now"). What does not learn yet: come-back, plan, Talk it
  through, Trail and Screen Time notes.
- **Words.** The app's own voice already says "slip", "no slip" and "A slip is data, not a reset." "Addict" appears only as a belief a
  lesson turns over. Left over: "clean" in five places ("Your first week, and it is clean.", "Today can still be clean."), the welcome's
  "Quit porn, one honest day at a time." (a task, not who the person is becoming), and a setup picture of a streak "dropping to zero".
- **Group challenges and a dimming home-screen icon do not exist.** There is nothing to drop. They stay out (below).

**The usage, honestly.** About 8 phones in two weeks (4 first downloads from the App Store), 3 of 8 back the next day, 1 past a week, none
past 30 days. Reminders were allowed on 1 of 23 phone-days. One slip and no urges logged. This is too few people to read a pattern, and the
event stream (live November 10) cannot be read from the workflow log yet: `stats.yml` writes it only to the job summary. Two things stand
out anyway: almost nobody has reminders on, so better words reach almost nobody until the ask works; and nobody has stayed long enough to
meet the parts this plan is about, so the first week matters most.

### What the research says, in short

- **Identity follows behavior.** People come to believe they are someone who can, by watching themselves do it (Bem; Bandura: mastery is
  the strongest source of self-efficacy). Self-efficacy predicts staying quit well (Gwaltney 2009, strong). A non-smoker identity predicts
  abstinence early (Tombor 2015, moderate, correlational). Word tricks alone ("be a voter" vs "vote") did not replicate. So: build identity
  from the person's own record, said as fact ("You have ridden out 4"), never from a slogan ("You are clean").
- **After a slip, the danger is giving up, not guilt.** In real-time studies, the first lapse's guilt did not predict relapse; giving up,
  lost confidence and stress in the next hours did (Shiffman 1996, Kirchner 2012). "This can change" protected people after setbacks
  (Burnette and Finkel 2012, RCT). Self-compassion helps only with a step forward beside it; forgiving yourself alone can lower the drive
  to change (Wohl). Shame raises use over hours to days (Luoma 2019). For porn, feeling "addicted" tracks moral conflict more than use
  (Grubbs). So: one event, the next hour is open, one move; never "addict", "relapse", "reset", "back to zero"; and the deeper look
  (what it gave, what it cost) comes later, from a little distance.
- **Notifications help a little, fade, and harm when they flood.** Two a day is where the trials settled (HeartSteps, Bidargaddi). Rotate
  words and never repeat within about two weeks (Duolingo). Nothing at night unless the person asked. Gain framing is at least as good as
  loss framing; stakes work only with a doable act beside them. Every system that works protects the channel and stops a type nobody opens.
- **Rivals build a counter, not a person.** Quittr ("Days Clean", a dependency score, a camera on your face asking for your excuse; now off
  the App Store after a breach of intimate data), Brainbuddy and Fortify reset to zero, and their worst reviews are about resets and about
  money asked right after a confession. I Am Sober's one-line reset that keeps the total on screen is praised. Duolingo's flame belongs to
  the counter; Daybook's flame belongs to the person. Nobody builds identity from the person's own record, and nobody has real care after a
  slip. That is Daybook's ground.

### The plan

Every step says what it does for the person and for Daybook, and its effort.

**1. Proof where it counts (effort: medium).** The record of proof is `miles.ts`; this step moves it to the three moments that decide
who a person thinks they are.

- **Today.** The hero's second line becomes one proof line, picked fresh each day from `miles.ts` ("4 urges ridden out", "14 days free of
  it", "1 comeback"), in place of "35 points to Level 18". The flame, its form and its level stay in the hero (the flame is the heart);
  points and the bar to the next level live on the level page, one tap on the flame. "Who you are becoming" sits after the day's steps (built that way on purpose, November 12, 2026: above them the
  34pt sentence pushes the lesson below the fold, and the next step must stay obvious), with the person's own setup line and the newest
  proof under it.
- **SOS, opening.** Over the first breath, one small line for the first few seconds: "You have ridden this out 4 times." It fades as the
  breath starts. Never on a first-ever SOS (nothing to prove yet; it shows nothing), never a slip count, never a number of days.
- **SOS, ending.** `RodeOut` already counts the urges ridden out. Its headline names what this one proved, from the record: the first ever
  ("You rode it out. Now you know you can."), the fifth, one at the hour that is usually hardest, one in the days after a slip ("Two days
  after a slip, and you rode it out. That is a comeback."). One line, the flame big.
- **The tip card waits after every care tool.** Today showed "Unlock the extras with a $5 tip" straight after Talk it through. The quiet
  hours that follow an SOS or a slip cover Talk it through and Walk it through too.
- For the person: the strongest evidence they have, shown when they need it. For Daybook: a reason to open SOS again and to stay through
  the first week, which is where people are lost now.

**2. Rekindle and the morning after (effort: medium for words and screens; high for anything touching points or runs).**

- **Rethought, November 12, 2026.** The owner: "i think the light the fire is good we should just let them stop there and then if they
  want to do more we give them something but put some time and thought into how we should do this bc it def needs work". So Rekindle ends
  at lighting the fire again: the hold is the whole required step, and the person may stop there. Anything more (the one question, the
  plan for next time, what it gave and what it cost) is offered after it, never required, and its shape is being redesigned by "Daybook:
  Rekindle and the morning after" before that branch merges. The points rule below still holds.

- No point numbers in the hours after a slip: the "+5" beside "Slipped at 10:00 AM", the "+10 points" under "You came back." and the "+30
  points" on the slip day's page all go. The points are still earned (honesty points stay); they show on the level page and the Sunday
  review. The page after the hold says what is kept as who the person is, not as a score: today it reads "Level 17, 655 points and 4 urges
  ridden out: all still yours"; it becomes "4 urges ridden out, 13 days free of it. All still yours." with the flame big.
- The first words name the slip as one event and the person as unchanged, with the next hour open: "One slip. You are still someone who
  rides out urges: 4 times." Then the hold, as now. The run's words stay as built ("Your 9 days built a fire that holds its heat.").
- **Check first:** the morning after a slip, a seeded Today read "No slip / 11 days in a row / 8 hours since your last slip". It may be
  the test seed; the chat checks `runLedger` (core `hero.ts`) before anything else.
- The one question Rekindle asks now stays one tap, about the situation ("What was going on?"), never about guilt or why. The plan for
  next time stays a plan already made (as built).
- **What it gave, and what it cost** comes the next morning, in the sunrise check, as two taps: what it gave (relief, sleep, escape, a
  break from feeling low, nothing really) and what it cost (the evening, sleep, trust, the way I feel now). Said from a little distance
  ("Looking back at last night, what did it give you?"). The answers go into the person's pattern, and the Sunday review shows them beside
  the urges ridden out. Never asked within the first hour, never after 10 PM.
- For the person: the spiral is broken where it starts (giving up in the first hours), and the honest look happens when it can teach.
  For Daybook: this is the moment every rival fails, and the one people will tell others about.
- **Rethought (the owner, November 12, 2026, after using it: "on rekindle i don't really like this flow like i don't feel like it
  really helps and our newer features make up for it i think the light the fire is good we should just let them stop there and then if
  they want to do more we give them something").** Research: `rekindle-redesign-research-brief.md` and `rekindle-redesign-apps.md` in
  the side session notes (no trial tests a short ending against a long flow after a lapse; single-session work, autonomy and choice
  research favour one complete thing with no required next step; the riskiest hours are about giving up, which the fire answers).
  - **Lighting the fire is the ending.** Every way in (Already happened, SOS "I went ahead", the pause, the entry sheet, the morning's
    "Look back on it") lands on the hold, as now, with the word test's first words. Once lit: "This is a slip, and you can recover from
    it.", what is kept ("4 urges ridden out, 13 days free of it. All still yours."), the flame big, and **Done**. Nothing moves on by
    itself; Done and the X both close. SOS stays in the corner for a pull that is not over.
  - **One quiet "more", by choice** (a link under Done, never a second big button). Recommended then, and not chosen: "What was going on?": one tap on the
    situation, answered on the same page by what it shows in the person's own pattern and the defense that covers it ("Late in bed
    with your phone came before 3 of your last 4. Tonight's wait starts at 10:30 PM."). It is the one thing only this moment can
    catch: the morning set and the Sunday review do not ask the situation, and it is what the Pattern, the hard hours, the heads-ups and
    the night wait are built from, so it is what makes the next slip less likely.
  - **Goes:** "How do you feel now?" and its answers, the go-ahead number, the plan page and "Choose another", and the finish page
    ("You came back."). The plan for next time is the morning set's job now (the morning self sets the night). The small step for the
    next hour stays on Today, where it was already offered and earns its points (rkOf m1); the sunrise check and the comeback flames
    stay. Old answers (fa, plans) stay on the record and keep showing where they did.
  - **Kept from step 2 as built:** no point number in the hours after a slip, the kept-as-who-you-are line, the word test on the first
    words, `countFrom` in the seeds, and no-slip days counting finished days.
  - **The owner's answers (November 12, 2026).** The one "more": "maybe just have them refresh and close and if not maybe just offer
    to go into a lesson". So the quiet button under Done is a lesson for after a slip (core `rkLesson`: What therapy is like first, by the
    owner's choice, then Kindness after a slip, Why one slip snowballs, Guilt, shame, and God on a path with faith, Mindfulness and
    relapse prevention; one not read yet first, and What therapy is like again after a second slip in a week), named as a lesson, opened in full with `at=care`, never behind a gate. "What it gave, what it
    cost": not sure it adds anything, and the morning set covers last night, so the morning card, its Pattern card and its Sunday
    line are gone (`look-back.ts` removed). The 988 line: under Done after a second slip in a week or in a rough stretch
    (`roughPatch`), as recommended.
- **Built (November 11, 2026, branch `claude/rekindle-morning-after`, to be shown on the simulator before it merges).** The check
  first: `runLedger` is right. A log with no `countFrom` (the journey's seed, the store pictures' demo) has the slip fall under the old
  rule, which held the run while it could be saved; every phone has `countFrom` from its first open (core `keepCounts`), so the seeds
  now set it too. Rekindle: the first words over the hold are the word test (core `ab.ts` `rkFirstLine`), and `rkLitLine` after it (urges ridden out, days free of it, comebacks; never a
  level or points). No point number for 12 hours after a slip (core `ptsQuiet`: the toast and Goodnight), none beside the saved slip
  or under "You came back.", and none on a slip day's page (`daySummary`). The look back (core `look-back.ts`): a small card at the
  bottom of Today the day after a slip, in place of the day's question, at least an hour after it, 5 AM to 10 PM, never in the hard
  hours or the wind-down, once; the answers sit on the slip (`gv`, `cs`), and show in a Pattern card ("What a slip gives, and what it
  costs") and on the Sunday review's slips screen beside the urges ridden out. After "The morning, not the moment": the look back is not
  asked for a slip told the next morning ("It happened": no time, `mn`), nor for someone who slips most days (step down, or `roughPatch`),
  whose look is the Sunday review's; `ptsQuiet` counts a slip with no time from when it was logged; and `rkOpenFor` says when the
  morning's quiet link to Rekindle shows (`/log?date=k&evId=id&outcome=slipped&from=entry`).

**3. Notifications: fewer, private, built from the record (effort: medium; the permission ask medium).**

- **The ask first.** Reminders are on for almost nobody. Setup asks once; ask instead at the moment the value is plain: after the first
  urge ridden out ("Want a heads-up before your hard hours?") and on the last setup page with a picture of the note as it will look on the
  lock screen. Never in the hours after a slip or an SOS.
- **Nothing on the lock screen gives the person away.** The lesson note's "Day {run}" and "{run} days of showing up" lose the count. Screen
  Time's lock-screen words lose "This is when it gets you". A rule test in core fails on any notification, widget or Live Activity text that
  names the habit, a slip, an urge, a count of days or the words "clean" or "addict".
- **The pair.** A morning note that names one piece of proof and the day's lesson ("4 urges ridden out. Today's lesson takes three
  minutes."), and the evening note (the existing check-in or wind-down) that asks one honest tap. These replace notes, they are not added:
  the cap of 2 a day stays.
- **Words from the record.** Every learning note gets variants built from the person's own proof, rotated so none repeats within 14 days.
- **Stakes when drifting** stay as built (the flame burns lower, firm words, never after a slip).
- **Types a person never opens switch themselves off:** come-back, plan, Talk it through and Trail join the learning (pause after 5 sends
  in a row with no open, one try after 14 days, then off with a quiet line on Today that turns it back on).
- **Night.** Nothing from 10 PM to 7 AM unless the person set a hard hour or a wind-down there.
- For the person: notes that remind them who they are, never who they were, and never on show. For Daybook: a channel that keeps working
  instead of being turned off; the ask is what makes any of it reach people.

**4. The north star: are people becoming free? (effort: high: new analytics and the privacy page).**

- **One question, once a month:** "How much do you see yourself as someone free of this?" 0 to 10, a slider (`SliderValue big`), with the
  person's proof shown beside it (so the answer is drawn from evidence, not mood). Asked on the last setup page (the starting point), then
  with the monthly five questions (`recheck.ts`, same moment and quiet rules), never within 72 hours after a slip or an SOS. The person sees
  their own line move on Weeks.
- **The measure Daybook steers by:** the monthly answer, and urges ridden out against slips over the last 30 days. Both as anonymous event
  values on the fixed list (`EV_NAMES`, `EV_PROPS`: the 0 to 10 number and two counts, never words), and on the privacy page and the App
  Store label in the same change.
- **Read the stream.** `stats.yml` prints the event-stream summary to the log as well as the job summary, so it can be read without a
  browser (effort: low).
- For the person: a moment, once a month, to notice the change in themselves. For Daybook: the one number that says whether the app works,
  for the owner, for the listing ("people rate themselves freer each month"), and for every later choice.

**5. The words pass (effort: low, mechanical; medium for the welcome).**

- "Clean" goes from the app's own voice (`sunday-read.ts`, `trail.ts`, `rekindle-learn.ts`; a scripture line keeps its own words).
  "Free", "no slip" and "someone who" take its place.
- "Addict" stays only where a lesson quotes it as the belief it turns over.
- The welcome says who the person is becoming: "Get free of porn, one honest day at a time." (with the habit's own word for alcohol and
  gambling, through `habitSay`).
- The setup picture of a streak "dropping to zero" shows the other side: a count that holds what was earned.
- A craft test lists the banned words for the app's voice, so they do not come back.

**6. The first 30 days as the arc of a new identity (effort: medium; planned after 1 to 4 land, and after the first month's numbers).**

The lessons already teach. This gives the first month a shape the person can feel: week 1 "You can ride one out" (the first proof, the
tools), week 2 "You know your hard hours" (the pattern), week 3 "You come back" (slips and comebacks, before most people meet one), week 4
"You are someone who is free of this, more days than not" (the identity question's first month, and the first big goal, only now and only
after a week with no slip, as CLAUDE.md asks). Each week ends with one proof line in the Sunday review. No new screens: the lesson order,
four beats and the Sunday review's first card. It waits until the numbers say where people actually stop.

### What stays out

- **Group challenges** and any open group or chat. The rivals' reviews show what they cost (toxicity, dead groups, bans), and identity in a
  private app is built from the record.
- **A dimming home-screen icon.** It would put the person's struggle on the home screen for anyone to see, and iOS asks the person to
  confirm every icon change with a system alert. The flame widget already dims, where the person chose to put it.
- ~~The accountability partner, for now.~~ Reversed by "The morning, not the moment" (approved November 11, 2026): one person gets an
  effort-only weekly note, one tap in Messages. That plan owns it.

### Questions for the owner (each with a recommendation; the owner, November 11, 2026: "Yes, all four", each the recommended option)

1. **Today's hero: points or proof?** (a) The hero's second line is one proof line; points and the bar move to the level page, one tap on
   the flame (recommended). (b) Keep level and points in the hero, and move "Who you are becoming" up under it. (c) Leave Today as it is.
2. **The monthly question.** (a) One 0 to 10 slider, at the end of setup and then with the monthly five questions, never within 72 hours
   of a slip or an SOS, with the person's proof beside it (recommended). (b) Its own monthly card on Today. (c) Do not ask; steer only by
   urges ridden out against slips.
3. **"What it gave, what it cost": when?** (a) The next morning, in the sunrise check, two taps (recommended). (b) Inside Rekindle, right
   away. (c) In the Sunday review.
4. **The accountability partner.** (a) Wait until about 50 people use Daybook each week or someone asks (recommended). (b) Build "share a
   win" now.

### The 80 ideas, looked at through this goal (the owner, November 11, 2026: "your ideas are good", with #42 kept)

The manager chat's list of 80 ideas (ship-blockers, QA, analytics, care, notifications, haptics, design, growth, money, working with
Claude) was looked at with one question: does it help the person see themselves as someone free of this? Anything not named here does
not touch identity either way and keeps the manager's order.

**Protect what was earned, first.** For someone trying to see themselves as free, losing their record is the worst thing the app can do.
In the rival research, the angriest reviews were about a phone switch or a bug wiping a long count, more than about slips. So #1 (sync on
cellular data) stays first, and #7 (a 1.2.x save opening cleanly in 1.3.3) and #16 (the sync fuzz test: nothing earned is lost) move up
beside it.

**Dropped:**

- **#36 Group challenges.** Flames side by side turn the change into a contest, and shame shows up fast.
- **#45 A dimming home-screen icon.** Anyone can see the home screen, and iOS shows a system alert on every icon change.
- **#44 The StandBy night light.** It keeps the phone by the bed in the hard hours, the very thing the lessons and plans tell people to
  move away from.

**Kept by the owner's choice: #42, a Live Activity during an urge.** The owner: "this is a good idea". Its lock-screen words stay private
(no habit, no urge, no count), it never brings back the timer bar SOS dropped, and it ends when the urge is ridden out or logged.

**Moved up:**

- **#30 "Future you" notes.** The person's own voice, recorded on a good day, saying who they are, played during an urge. It is the
  strongest identity tool on the list, stronger than anything Daybook can say for them. Voice notes already exist and stay on the phone.
- **#35 Graduation.** The moment the app says "you are someone who is free of this", for good. Its words say who they have become, not
  "90 days complete". Built (November 11, 2026, the owner's choices): the page leads with "You are free of it. For good." over the person's
  own flame as big as the phone allows, then three lines from their record (core `gradRecord`: urges ridden out, comebacks after a
  hard night, days free of it in all, every count only going up), and Milestones' card says "Free of it, for good".
- **#33 Lessons for alcohol and gambling.** Those people get fewer lessons, so they get less of the change in thinking.
  Built November 11, 2026 (branch `claude/sharp-proskuriakova-5f7bda`, core `lesson-habit.ts`), waiting for the owner's look on
  the web: 13 of the 25 porn-only lessons open to alcohol and gambling (9 of them to another habit too), and four new lessons of
  one habit each. Alcohol: 40 lessons on the path, against 33 before; gambling the same; another habit 35. Every step has a
  lesson again for alcohol and gambling, so Make it right and Keep a daily practice are no longer passed by.
  - **Words only** (`HABIT_OPEN` 'say', through `habitSay`): l13 Name the feeling, l33 Wanting is not liking, l38 Say “I do
    not” (“I do not drink”, “I do not gamble”), and g3, g8, g9, g10, g11, g12.
  - **Its own parts** (a `vo`-style overlay per habit): l34 The cue comes first (the drive home past the store, the game about
    to start, with a cue study for each), l36 What the habit does for you (“I drink because I like it”, “It is about the
    money”), l46 What getting free feels like (low mood lifting within weeks of the last drink, with the doctor line for the
    first days; restlessness as a known sign for gambling), l25 The 12 steps (AA, Gamblers Anonymous, groups for another habit).
    A habit version that swaps a study has its own Behind this note; the porn notes stay as written.
  - **Lessons of one habit** (`HABIT_TURNS`, steps.ts `habit`): l50 The drink in every hand (Close the door: the round, the
    toast, the question), l51 The people around the glass (Make it right), l52 Chasing it back (Know your pattern), l53 The
    money and the truth (Make it right). On their habit's path only, never on porn's.
  - Still porn-only: l4, l11, l16, l22, l24, l42, l45, l47, l48, g4, g6, g7. Next, if wanted: l16 and l24 with alcohol and
    gambling studies, near misses and “due” thinking for gambling, the evening routine and sleep for alcohol. The Close the
    door deed still names a filter for every habit.

**Changed:**

- **#26 Screen Time.** Every time the person puts the phone down is proof, and Screen Time is how it gets recorded (the "phone put down"
  in the record of proof). The shield shows it ("You put it down 6 times"), not "This is when it gets you".
- **#19, #22, #24 Analytics.** The weekly report leads with the two north-star numbers (how free people rate themselves, and urges ridden
  out against slips); retention comes second. The funnel ends at the first comeback after a slip, the moment rivals lose people. The
  first A/B test is Rekindle's first line, judged by whether people log again within 24 to 72 hours.
- **#20 Measuring notifications.** Also measure harm: does a note at night come before a slip within the hour?
- **#9, #52, #74 The critic and the chat brief.** Every critic pass and every new chat's brief asks one question: does this screen treat
  the person as an addict or a score, or as someone becoming free?
- **#8 The release checklist.** It runs the two word tests: nothing on the lock screen names the habit or a count, and no "clean",
  "addict" or "relapse" in the app's own voice.
- **#73 The church group plan.** Codes a leader buys, and the leader never sees anything about anyone.
- **#60, #61 The store listing.** It leads with becoming free ("Become someone who is free of it"), which also keeps it inside Apple's rule.

**Later, not cut:** #31 Voice SOS (private only if what people say never leaves the phone), #50 fire sounds, #37 Apple Watch and #38 Siri
(the Siri phrase must not say what the app is for, since others can hear it).

**Already in this plan:** #28 (waits), #34 (step 6), #40 and #41 (step 3), #43 (built: the flame widget dims), #46 (kept as built).

### Building chats

**The order things merge (November 11, 2026, after "The morning, not the moment").** "Daybook: The morning set" builds first. Proof
where it counts, Rekindle and the morning after, and Screen Time shield shows proof merge only after the morning set's data shape is on
main, so nobody builds on a guess. Future you notes and Graduation merge after Proof (both touch SOS or the record). The urge Live Activity
(#42) is on hold. This chat (the planning chat for "Becoming free") reads each diff and merges it; the ownership note is
`becoming-free-ownership.md` in the side-session notes folder.

Each is its own session on its own branch, on Opus unless said, at the effort marked. 1, 3 and 5 touch different files and can run at
the same time; 2 waits for 1 (both touch `RodeOut` and Today's proof); 4 needs the owner's answer on the question.

1. **Daybook: Proof where it counts** (Opus, medium): step 1.
2. **Daybook: Rekindle and the morning after** (Opus, medium; high for the points move): step 2.
3. **Daybook: Fewer, private notes** (Opus, medium): step 3.
4. **Daybook: The north star** (Opus, high): step 4.
5. **Daybook: The words pass** (Sonnet, low): step 5.
6. **Daybook: The first 30 days** (Opus, medium), later: step 6.

Each one is built on its branch, looked at on the web and on the simulator, and shown to the owner before it is merged.

### Protect what was earned: #1, #7 and #16 (built November 11, 2026; merged and deployed November 12, 2026 on the owner's word)

Branch `claude/frosty-mclean-029784`. Effort: high (sync can lose what a person earned).

- **#1, "Not syncing right now" on cellular data.** The cause on the owner's phone is not confirmed (no server logs here), but
  three faults each left sync stuck. A push of up to 800 KB with a fixed 20 second limit was sent whole and given up at the
  same point every round on a weak signal; requests are now 96 KB, each marked sent as it lands, with time for the bytes. A
  first join that failed was never tried again, and Try again did nothing; it is now tried again like a round. Every
  failure said "check the connection", even a problem inside Daybook or a web page answering in the API's place; they are
  now told apart, in the words and in the events (`net`, `sync`, `other`).
- **#16, the sync fuzz test** (`services/api/test/sync-fuzz.test.ts`). Two devices, random entries, deletes and earned
  things, rounds split and cut off, against the real handler. It found entries and points being lost, and the fixes are:
  the server joins a day or the settings with the copy it holds instead of keeping only the newer one, unless the device
  says its copy was made from exactly that one (so an Undo stays undone); "the account already has it" is said only when
  it does; a day emptied by deleting its last entry keeps the marks of what it held and sends them with its deletion, so
  another device's new entry on that day is kept. Delete everything still wins. 3,000 histories of 200 steps pass.
- **#7, the upgrade test** (`packages/core/test/upgrade.test.ts`). A save written by 1.2.1's own code (63 days, 73 entries,
  4,280 points, level 46, 41 badges, a 34 day longest run, 4 comebacks) opens today with all of it.
- **Needs the server deployed** for the join. No new permission (it reads one record with Query). Older apps keep working:
  they ignore the new fields and are joined like any other device.
- **Follow-up:** CloudFront's rule that answers 403 and 404 with the app's page also covers `/sync`; the app now refuses
  such an answer, but the rule itself could be limited to the web app.

### Measuring the change: #19, #20, #22, #24 (built November 12, 2026 on `claude/recursing-mahavira-156b04`, on main)

Effort: high (analytics and privacy). For the person: nothing on screen changes except Rekindle's first line for half the
phones in the test. For Daybook: one weekly read of whether people are becoming free, where the way in loses them, and whether
notes help or harm.

- **#19 The weekly report.** Stats now runs by itself every Monday (13:00 UTC) as well as by hand. "What Daybook learns" leads
  with "This week", plain lines that read in the log: how free people see themselves (each phone seen that week, its latest 0 to
  10 answer), urges ridden out against slips logged that week, then setup (started, finished, the pages the rest stopped on), who
  stays (opened on day 1, in days 7 to 13, in days 30 to 36, among phones whose first day was seen and old enough), the tools used
  and whether the urge passed in SOS, each against the week before. The "Who stays" table uses the same windows now.
- **#22 The way in.** First open, setup done, the first lesson finished, the first urge ridden out, the first comeback after a slip:
  how many reached each in order, the share of the step before, how many at all, and the usual day. A comeback is the new event
  `comeback` (all three flames lit for a slip, core `rkComebackCount`), so it counts from the builds that send it.
- **#20 Notes.** `nudge` and `nudge_tap` carry `nh`, the hour the note came (it used to be the hour the app was next opened). The
  report gives the open rate by kind and hour, what a tap led to (a lesson or SOS before the app was left), and harm: a slip within
  the hour after a note, night (10 PM to 7 AM) against day. The phone works the hour out itself: when a slip is logged, the latest
  note it saw delivered in the hour before the slip's own time goes with the slip as `after` (its kind) and `nh`. It knows only
  the notes delivered before it was opened, so a note that arrives while Daybook is open is missed.
- **#24 Word tests.** Core `ab.ts`: an arm from the install id (FNV-1a of test and id), arm a always when What Daybook learns is
  off, and the event `ab` (test, arm) each time the line is shown. The first test, `rk_first`, is Rekindle's first line before the
  hold: a "Your fire did not go out." against b "One slip. You are still someone who rides out urges: 4 times." (the line from
  step 2 above), only for people who have ridden out an urge and not for a slip stopped partway. It is judged by logging again (an
  urge, a slip or a check-in) within 24 and 72 hours of the first showing. A winner is named only once each arm has 30 people 72
  hours on (`AB_MIN`), and only when the difference would come by chance less than 1 time in 20. With 8 people now, that is far
  off, so the report says "too few to call" for a long while.
- **On the list, the page and the label in the same change:** events `ab`, `comeback`; values `nh`, `after`, `test`, `arm`; the
  privacy page and the App Store label note in docs/launch.md (no new label answer: the same types).
- **The server needs a deploy** before the new names and values are kept: the events function checks each batch with core's list,
  so until it carries the new list, it drops them. Merging with `[deploy]` does it.
- The SQL can only run on main (the stats role trusts main alone), so each new part of the report is on its own: if a query fails,
  that part says so and the rest still reads.

## Much more analytics, anonymous, never the journal (the owner, November 9, 2026; merged November 10, 2026 on the owner's word)

**The ask.** "I want to store as much user information as possible, we'll keep it anonymous but we need to add a ton of
analytics so we can use that data to improve the app so we need to switch that rule completely and just let them know it's
completely anonymous and we don't view their journal or notes or anything."

Helps the person: Daybook learns which lessons, tools and reminders really lead to fewer slips and faster comebacks, and
makes those better. Helps Daybook: real funnels, retention by cohort, and which asks turn into tips, so effort goes where it
pays.

### What changes

Today there are only totals per day (core `pulse.ts`): no id, so no one's path can be followed, and the questions that
matter most cannot be answered ("do people who finish lesson 14 slip less the next week?", "does SOS breathing beat the
walk for the same person?", "who tips, after how many days?"). The new piece is an **event stream**: each phone has a
random install id, and sends a list of events with fixed names and fixed values. The totals stay as they are.

### What is collected (every name and value from a fixed list in core `events.ts`, like `PULSE_KEYS` now)

Each event: its name, the install id, days since install, the local hour of the day (0 to 23, never minutes), the app
version and platform. The server stamps the UTC day it arrived. No time zone and no exact time are sent.

- **The app:** opened (cold or warm), left, session length in bands, each tab and screen by route name (never a route's
  parameters), the What's new page, errors caught by the app (the error's code, never its message).
- **Setup:** each page reached, the choice picked on each choice page (its id, never typed words), skipped, finished, the
  account ask and its answer.
- **Lessons:** opened, each beat reached, finished, time spent in bands, the answer chosen on a choice question (its index),
  left early and where.
- **SOS and the tools:** opened, which tool, how long in bands, how it ended (passed, slipped, closed), the urge strength
  before and after where asked (1 to 10).
- **The log:** an urge logged (strength, the triggers picked from Daybook's own list, a custom trigger only as "other", how it
  ended), a slip logged (hours since the last slip, in bands), Already happened, Planning a slip, each Rekindle step.
- **The count and the flame:** once a day a snapshot: counting mode, the count in bands, no-slip days in the last 28, level,
  points in bands, badges, the flame's form, whether it is burning low, comebacks. Level ups, new forms, lit again.
- **The check-in and the monthly five questions:** done, and the numbers picked (scales only). The five questions are the
  closest thing Daybook has to "is it working", so they matter most.
- **Reminders:** each kind arrived, opened from it, what it was for done that day, reminders allowed.
- **Money and accounts:** each ask shown, opened, the product chosen, a tip or Pattern bought (which product, never an
  amount typed or a receipt), an account made (yes or no, never the account), sync on.
- **The person, once a day:** counting mode, reminders on, Apple Health connected (yes or no only), the language, the OS's
  major version.

### What never leaves the phone

The journal, notes, voice notes, the Obsidian folder, the plan's words, Talk it through, reasons, if-then lines, any custom
trigger or any other typed text; names, email, the account id, Apple's id, a push token; Apple Health's nights (Apple's rules
forbid using Health data this way, and the privacy page promised it); exact times; location, contacts, the device model or
any advertising id; the internet address (it arrives with any request, and is never stored). Feedback stays its own channel
as now. The check is in code: anything not on the list is dropped on the phone and refused by the server (`eventsClean`).

### How the anonymity holds, and where it falls short

- The install id is 16 random bytes made on the phone the first time. It is kept apart from the log: never synced, never in
  a backup, an export or Obsidian, never sent with a sync request. Delete everything and turning it off make a new one, and
  so does deleting the app.
- The events go to their own function, with its own role, to their own store. That role cannot read the records table, and
  the sync function cannot read the events. No access logs are kept, and the function logs nothing about a request.
- **Where it falls short, plainly:**
  1. It is **pseudonymous, not anonymous**. One id ties one phone's whole path together. With few people, someone who knows a
     person's habits ("started on November 3, Android, Spanish") could pick their path out. Only the owner can read it.
  2. Every request carries the phone's internet address. It is not kept, but AWS sees it on the way in.
  3. A phone with an account sends sync requests and events from the same address at about the same time. With no logs
     there is nothing to join, but someone with the owner's AWS keys could turn logs on and join them. The promise is that
     Daybook never does; the design keeps it from happening by accident.
  4. In law (Europe's GDPR, Washington's My Health My Data Act and similar state laws), an install id plus what a person does
     about a sexual habit is **personal health data**, not anonymous data. Those laws want a yes before it is collected.
     "Completely anonymous" would not be true, and saying it on the privacy page is the kind of claim the FTC acts on.
- The Live Activities work sends hard-hour start times and a push token: those never travel with the install id and are
  never kept in the events store, or the two could be joined.

### The server (`services/api`, `infra/`), pay-per-use

- `POST /events` on a new function, `daybook-events`: checks each batch with core `eventsClean`, a body under 64 KB, a ceiling
  of batches a day (the bill stays bounded whatever anyone sends), then puts the events on an Amazon Data Firehose stream.
- Firehose writes them to a new S3 bucket, `daybook-events`, in files by day, gzipped. Athena reads them with plain SQL
  (a Glue table over the bucket). Files expire after the time the owner picks.
- **Made in `infra/bootstrap` (the owner runs it once):** the events function's role (Firehose put on that one stream, its
  own logs), Firehose's role (write to that one bucket), the Stats role widened to run Athena on that bucket only, and the
  deploy role allowed to manage the stream, the bucket, the Glue table and the Athena workgroup. **Made in `infra/app`:** the
  function, its route (no sign-in, like `/pulse`), the stream, the bucket, the table and the workgroup.
- **The cost, before relying on it.** At about 1,000 people a day: under $1 a month (Firehose about 1 cent, S3 a few cents,
  API Gateway about 10 cents, Athena a few cents a month for the Stats runs, Lambda inside the free tier). At 10,000 a day:
  about $3 to $5 a month, which reaches the $5 budget alert. Nothing is charged while no one sends.
- **The report:** the Stats workflow gains `scripts/stats-events.mjs`: the setup funnel, retention by week of install (day 1,
  7, 30), lesson by lesson finish rates, slips in the 7 days after each lesson against people who did not take it, SOS outcome
  by tool, reminders opened and acted on, the days to a first tip, and the five questions over the weeks.

### The words and the rules

- CLAUDE.md's privacy rule becomes the owner's new one: analytics are wanted and broad; anonymous means never tied to a name,
  email or account; the journal, notes and typed words never leave the phone; a new event goes on the list and the privacy
  page in the same change.
- `apps/mobile/public/privacy.html`: "The short version" says it plainly; a new "What Daybook learns" section lists every event
  and value and every thing that never leaves; "no device ID" goes; the install id, its limits and the off switch are said.
- **The App Store label** (docs/launch.md, before the next build): all under Data Not Linked to You, used for analytics, Tracking:
  No. Identifiers, Device ID (the install id). Usage Data, Product Interaction. Health and Fitness, Health (urges, slips, the
  check-in, the five questions). Purchases, Purchase History (if tips are counted). Diagnostics, Other (if errors are sent).
  Sensitive Info only if the habit or faith is sent.
- **A plain notice to people who were promised the opposite.** Once, after the update, on Today, never in the hours after an
  SOS or a slip: what changed, in a few lines, with the choice. They were told "no device ID", so they are asked, not told.
- **The off switch in More stays.** It stops the events and the counts, deletes what is waiting, and drops the install id.

### The owner's answers (November 9, 2026)

- **Who:** on for everyone, with the notice as unobtrusive as possible ("we only have like 6 users and they didn't join for
  the privacy"). The owner takes the legal risk named above (GDPR, Washington's health data act) knowingly.
- **The words:** "anonymous", said honestly: never tied to your name, email or account, never your words. The random number is
  not in the notice or the short version; it is said once, plainly, in the privacy page's own section, because that page
  must be true (it used to promise "no device ID").
- **Sensitive values:** everything, including the faith setting and the faith lessons, the habit, tips bought and the five
  questions. "Privacy is important and we will never sell your data or information ever, it's just for app improvement."
- **Kept:** 2 years, then the bucket deletes it.

### What is built (high effort, November 9, 2026)

- Core `events.ts`: the list (`EV_NAMES`, `EV_PROPS`), the install id's queue (`evAdd`, `evBatch`, `evSent`, which takes off
  only what a batch carried even when old ones were let go), and `eventsClean` for the server. Strings come only from fixed
  lists, so no typed word fits. Tests, including one that the privacy page names every event and key.
- `services/api` `events.ts`: `POST /events`, one line per event onto Firehose, a daily ceiling; nothing about the request kept.
- `infra/bootstrap/events.tf`: the bucket (2 years), Firehose, the Glue table (days from the folder names, no crawler), the
  Athena workgroup (1 GB a query at most), the events function's role, Firehose's role, and the Stats role widened to Athena.
  The deploy role only gets to hand the function its role: it can never read the events. `infra/app/events.tf`: the function
  and its route behind `var.events` (repository variable `EVENTS`), off until the owner applies.
- The app: `lib/events.ts` (the queue in its own key, sent every few hours and as the app leaves; nothing kept or sent until the
  off switch is read), opens and leaves tracked, one switch in More for both, Delete everything drops the id. More's row and
  sheet are now "Anonymous data", and their words are true again.
- CLAUDE.md's privacy rule, the privacy page ("What Daybook learns") and the App Store label in docs/launch.md.

### Turned on (November 9, 2026, at the owner's word)

The `stats` environment is limited to `main`, the repository variable `EVENTS` is `true`, and `infra/bootstrap` is applied
(15 added, 2 changed, nothing destroyed; the state is the owner's local file). The Stats workflow on `main` now runs in the
`stats` environment and signs in under the new trust (checked: it ran green). The events function is made by the first deploy
after `claude/analytics` merges; until then nothing is sent. **Careful:** running `infra/bootstrap` from a checkout of `main`
before this branch merges would remove the events store, since `main` does not have `events.tf` yet.

### For the owner, to turn it on

0. GitHub, Settings, Environments, New environment `stats`, deployment branches limited to `main`. The stats role now trusts
   only that environment (the deploy jobs can no longer take it on), so the Stats workflow stops reading AWS until this
   and step 1 are both done.
1. `cd infra/bootstrap && terraform apply` with your own sign-in (it adds the bucket, the stream, the table and three role
   changes; nothing is removed).
2. GitHub, Settings, Variables: `EVENTS` = `true`. The next deploy makes the function, and the web app starts sending.
3. Phone builds: add `"EXPO_PUBLIC_EVENTS_URL": "https://d3c9g6kent5bsr.cloudfront.net/events"` to both profiles in
   `apps/mobile/eas.json` (I can do this once step 2 is live), and the App Store label in docs/launch.md before that build.

### Wired in (medium effort, November 9, 2026)

- Every screen through the router (`screen`, `screen_left` with seconds, and the screen the app was left from); setup pages,
  picks and skips; lessons opened, each part reached, left early (at which part) and finished (with the time); SOS opened and
  ended, with each tool tried and what came after it (`sos_tool`, from SOS's own rounds); urges and slips with strength and
  trigger; tools opened and finished; Talk it through; check-ins (mood, urges, sleep); the five questions; Pattern's charts as
  each card comes into view, only while Pattern is in front; reminders (arrived, opened from, done); the tip and account asks;
  purchases; and a once-a-day `day` snapshot (`lib/events-day.tsx`). Checked in the web build: the queue holds them in order.
- The quiet notice: an item in What's new for 1.3.3 (shown once after the update, never after an SOS or a slip), and setup's
  first page now says "Your answers stay private, never tied to who you are" (it said "Only you see your answers").
- The report: `scripts/stats-events.mjs`, a new step in the Stats workflow. It runs end to end against a stand-in; the SQL is
  proven only once the store is live and the first run is read.

### The rest wired in (medium, November 9, 2026)

Errors (a screen that broke, sync), Already happened, Planning a slip, feedback, answers picked in a lesson, and, from one watcher
that compares with what was seen last (`FlameEvents`): a new level, a new flame form, a badge, the flame burning lower or lit
again, and sync turned on. The daily snapshot now has the habit and whether reminders are allowed, and counts only badges
earned. `sheet`, `chart_tap`, `str2`, `helped` and `backs` had nothing in the app to send them, so they left the list and the
privacy page. The testers page says the new words.

### The high-effort review (November 9, 2026)

Two independent reviews (the AWS side, and what can leave the phone) and my own read of the queue. Fixed:

- The stats role trusted any job on main, and could read every event: it now trusts only the Stats workflow's own `stats`
  environment. The open route's throttle went down to 5 a second (a flood could have used up the day in 42 minutes and cost
  about $90 a month), and the function stops counting once a day is full. Firehose waits for its write permission.
- The page promised "never the date", but the server keeps the day a list arrived: the page now says so (times stay to the
  hour, as the brief said). Points and the count go to two figures, so a snapshot cannot be matched to synced records, and
  CLAUDE.md now says never to join the events with accounts, payments or records. The page no longer promises that a
  reinstall gives a new number (on Android, Auto Backup can bring it back).
- Events go only in a build that also has the counts, so the off switch in More is always there.
- The queue: a send and Delete everything at the same moment could drop new events, two sends could start at once, a
  switch that failed to load held events in memory without end, and turning it off before the switch loaded could be undone.

Left, on purpose: no reserved concurrency for the function (a new AWS account's limit of 10 would make the apply fail; the
throttle bounds it). Plain truth for the owner: with a handful of people, the owner could still match an install to a person
from timing alone; the rule above is what stops it.

**Android backup, off (the owner, November 9, 2026: "Yes, turn it off"; on main):** Auto Backup was on by default, so on
Android the whole log went into the person's Google Drive backup, while the privacy page says the log never leaves the phone
without an account. `android.allowBackup` is now false: a new Android phone brings the log back through an account and sync.
It takes effect with the next Android build.

### What the owner wants to learn, and the events that answer it (the owner, November 9, 2026)

"Which screens we lose people on, what screens or tools are people using that help, that don't help, are graphs used, which
tabs are and aren't used." Every event carries `k`, its place in that phone's stream, so "what came next" is exact.

| Question                                            | How it is read                                                                                                                                                                           |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Where do people leave for good?                     | Each install's last `screen` (and `leave`'s route) on the last day it was seen, for installs not seen for 14 days: the top screens people quit from, against how many reach that screen. |
| Where does setup lose people?                       | `setup_page` reached, page by page, with `setup_skip` and how long each page took.                                                                                                       |
| Which screens and tabs are used, and which are not? | Installs that opened each route in their first week, and in a later week; routes no one opened; `screen_left` seconds per route.                                                         |
| Are the graphs looked at?                           | `chart_seen` per chart (people, seconds, locked or not) and `chart_tap`; charts no one looks at are cut or redrawn.                                                                      |
| Which tools help?                                   | After `tool_done`, the next `sos_end` outcome or `urge` outcome in the same stream (passed or slipped), per tool; and `helped` where the tool asks. Against SOS with no tool.            |
| Do lessons help?                                    | Slips in the 7 days after each lesson, for those who took it against those at the same day count who did not.                                                                            |
| Do reminders help?                                  | `nudge`, `nudge_tap`, `nudge_did` per kind, and opens the next day.                                                                                                                      |
| Who stays?                                          | Installs by week of install still opening on day 1, 7, 30, 90, and what the ones who stayed did in week one.                                                                             |
| Is Daybook working?                                 | The five questions over the weeks, slips per week by weeks of use, comebacks after a slip.                                                                                               |
| What earns?                                         | Asks shown, tapped, bought, and the days to a first tip; which moment's ask lands.                                                                                                       |

### How the owner gets it back

The same way as today: `gh workflow run stats.yml` (or Actions, Stats, Run workflow), no sign-in. The workflow takes the stats
role, runs a fixed set of Athena queries (`scripts/stats-events.sql`, one per question above) and writes the answers as tables
into the run's summary page, beside the counts, with a short "What this suggests" list that speaks only once a number rests
on 10 or more people. Each run scans a few MB now, so it costs a fraction of a cent; the workgroup stops any query at 1 GB (5
cents). The raw events can also be asked anything in the Athena console (workgroup `daybook-events`, table
`daybook_events.events`), and I can write a new query for any new question. A web dashboard is possible later (it would need
a sign-in and a server read path), but a report in GitHub keeps the data off any public page and costs nothing.

### The steps, with the effort each needs

1. Core `events.ts`: the list, the install id, the queue, `eventsClean`, and tests (high).
2. The server function and its tests (high).
3. `infra/bootstrap` roles and `infra/app` pieces (high), then the owner applies bootstrap.
4. The privacy page, CLAUDE.md, the label in docs/launch.md (high).
5. The app: the send, the More switch, the ask in setup and the one-time notice (high for the send; medium for the screens).
6. The events at each place in the app (medium).
7. The Stats report (medium).

Not merged before the owner has seen it.

## Settings, rebuilt from the ground up (the owner, November 9, 2026; merged November 9, 2026 after the owner looked on the simulator)

The owner: "settings need an overhaul it's getting way to many different things and it's becoming long and chaotic and we need it to
feel smooth and polished and be clearly descriptive", and "Apps that pull you in" "isn't descriptive at all".

**The purpose.** A person opens Settings to change one thing. They should find it in two seconds by its name, see how it stands now
without opening it, change it on a page that holds only that, and leave. Nothing else is Settings' job.

**What the research says** (Apple's HIG on settings, Android's settings guidelines, NN/g on labels and accordions, Day One, Headspace,
one sec and Opal):

- Few settings, plain names: the key word first, a noun for the thing, never a clever or problem-named label ("Apps that pull you in").
- Under each name, one line with the value now, never a line that repeats the name.
- Group with a short heading; about 10 to 15 rows on a screen at most.
- Accordions hide what is in them and get long when several are open; a row that opens its own page scans better on a phone.
- Apps with a screen-time feature name the mechanism (Apple: Screen Time, App Limits, Downtime; one sec: interventions and blocks;
  Opal: Sessions, App Limits). The person already knows "Screen Time" from the iPhone's own prompt.
- Destructive things last, on their own.

**The design (proposed).** The accordion goes. Settings is grouped lists (`Rows`, `LinkCard`) under short headings, and each row
opens its own page (`app/settings/[part].tsx`, pushed, Back returns to where the person came from). Each row's line is the value now.

- **Your days:** Daily routine ("4 of 5 parts on Today"), Bedtime ("Screens off at 10:30 PM · a new day at 3 AM"; screens off and when
  a new day starts), Reminders ("Lesson and check-in on").
- **Your quit:** What I am quitting ("Porn"), Counting days ("Gentle: a slip takes one day off"; the mode, switching, Day 1 and
  tracking start, which move here from Schedule), Faith in the lessons ("Christian" or "Off"), Check-in answers ("3 you added").
- **When it hits:** SOS ("The best fit first · breath sound on"), Screen Time (was "Apps that pull you in"; "Off" or "A note after 2
  hours · a pause in hard hours").
- **This phone:** Appearance ("Auto · celebrations on"), Face ID lock ("On"), Apple Health ("Reading sleep · 12 nights"), Obsidian.
- **Your log:** Sync and account (as now), Save a copy ("Spreadsheet or backup file"), and Delete everything on its own, last, in red.

Every deep link that opens a section today (`open: 's-count'` and the rest, in practice.ts, today.tsx, your-day.tsx, help, privacy,
lessons) opens that page instead; old ids map to the new pages so no saved lesson link breaks. Words elsewhere that name a section
(the help pages, the privacy and support pages, "Remove one in Settings, under My own answers") follow the new names.

**Helps the person:** finding a setting stops being a hunt, and a stressed person who needs SOS or Screen Time finds it by its name.
**Helps Daybook:** a polished Settings is part of the "made by someone who cares" feel that earns ratings and tips; nothing is locked or
moved behind the tip.

Steps, each with its effort level:

1. (medium) This plan, the research, and the owner's answers to the open questions.
2. (medium) The page for one part (`settings/[part].tsx`) and the grouped list, with every section's body moved over unchanged.
3. (medium) The new names and the value lines, Screen Time renamed, in core where the words live.
4. (low) Deep links and old ids mapped to the new pages; the Back label in lib/nav.ts.
5. (low) Words outside Settings that name a section: the app, privacy.html, support.html, docs/launch.md.
6. (medium) Craft checklist on pictures, web export, a release build on the simulator for the owner, then merge on the owner's word.

**Where it stands (merged November 9, 2026):** the owner turned down two looks first: the plain accordion list ("doesn't look
great") and colored chapter cards like My plan ("it DOES NOT MATCH SETTINGS"). What shipped is the grammar of the best settings
pages (iOS 26 Settings was the reference): rounded white groups with a heading in the display face, one-line rows with the value in
gray on the right, round checks for a choice, the phone's own switch for on and off, a short gray note under a group
(components/settings-ui.tsx). More is one list in that grammar, with no Settings heading in the middle: Milestones, then the
journal, the plan, the tip and help, then every setting, Delete everything, and the 988 line. The Milestones flame stands whole.
Pages read from the top, like every settings app, so they do not follow the low-for-the-thumb rule; the owner saw it that way.

Left (low): words outside Settings that name a section by its old name: "under My own answers" in entry.tsx and log.tsx (now
Check-in answers), the help pages, privacy.html, support.html and docs/launch.md.

## Unlocked: parts that open as the person uses the app (the owner, November 9, 2026; built on `claude/screen-time-f8b40b`)

"We don't waterboard them with features." Setup stays short and ends with the account ask; a part that is not needed on the first
night opens later, one at a time, as a card on Today ("Unlocked") that opens its own page with the flame popping in on its burst.
Core `unlock.ts` decides, `app/unlock.tsx` shows it, and the memory is on this device (with the SOS memory, like the first pattern).

- **The rules:** in order, each once; at least `UNLOCK_GAP` (3) days apart; never on the day of a slip or the day after, or in the
  quiet hours after an SOS; as low on Today as the five questions, so the lesson stays the next step; once it is the card it stays
  that day until opened, then lives where it always lives. A part already in use is never offered.
- **The journal, day 3 with two lessons done.** "Your journal", on the night sky like the journal: "A page only for you. Nothing in
  it is ever shared." The flame: "Name how the day felt, in one word or a few lines. Naming it takes some of its weight. Pull down
  on Today any time to write." **Write the first one** opens a new entry; quiet **Put it on my day** makes it an any-time stop.
  Picture: `docs/screen-time/unlock-journal.png`.
- **Planning a slip?, the day after the first urge ridden out (from day 3).** It was never locked (care never is), so its small
  word is "A tool for you". "You rode an urge out. Here is the tool for the night it starts earlier." The flame says a slip is often
  planned long before it happens, and to tap Planning a slip? on Today when they notice it. **See how it works** opens it.
- **The safe person, day 7, when none is named.** It left the setup the same day (the golden setup pages drop `person` by design;
  the plan's summary in setup shows Safe person only when there is one). "Who could be your safe person?", the name box and
  **Save** near the top for the keyboard, then the flame: "A week in, you know this is real. One person you could text on a hard
  night makes the next one easier." Kept in My plan. Cost: a new person no longer gets the Day 1 "Tell them you started" card,
  since there is no name on Day 1.
- **The app that pulls you in, day 7, iPhone only** (Screen Time, below).
- **Reached out, day 10, when it is not on the day already.** "This habit grows in secret, and it shrinks when you are known."
  **Put it on my day** turns the any-time stop on.
- **The first Sunday review.** The first one due is its own Sunday card marked "Unlocked", opening a page that says what it is
  ("what helped, what got you, and one small goal for the next"), then **Start my review**. Later Sundays are as before.
- Each has its own sky (the journal night, Planning a slip? violet, the safe person coral, Reached out mint, the review sun).
  Pictures: `docs/screen-time/unlock-*.png`. Built November 9, 2026, all on `claude/screen-time-f8b40b`, now on main.

## Screen Time: the app that pulls you in (the owner, November 8, 2026; approved November 9, 2026; built and on main from `claude/screen-time-f8b40b`)

**The owner's answers (November 9, 2026).**

1. An ignored nudge makes the flame burn lower, for real, not only in words (the dimming itself is built in its own session,
   "Flame burns lower when you drift"; Screen Time only reports an ignored nudge as drift). Level, points and badges never drop.
2. The way past the pause is **a ten-second wait**, on a screen with the flame big that says plainly this is the hard hours and
   to put the phone down, and it has to look good. Then the app opens for **three minutes**, then the pause comes back, with the
   wait again, and so on. The person sets both in More (the wait: 10, 30 or 60 seconds; the open time: 3, 5 or 10 minutes).
3. The pause still runs in the hours after a slip, with plain words and no stakes, and the same wait; the screen still looks good.

**What Apple's shield allows for the wait, and what I chose.** Apple's shield is a still picture: a background, an icon, a
title, a line and two buttons. It cannot count down. So the shield is the door (the flame as its icon, "Your hard hours", the
person's if-then line) and the wait is a Daybook screen, `/pause`: the night sky, the flame big, "This is your hard hours" and
one plain line, and the ten seconds as the squiggle ring (`ToolTimer`). The main button is **Put it down** (Today, and counts as a
nudge heeded); only when the wait is over does a quiet **Open it for 3 minutes** appear, which lifts the pause; the person
goes back to the app themselves (Daybook cannot open another app). After three minutes of use, the pause returns (a
DeviceActivity threshold of 3 minutes in a 15-minute schedule, since schedules cannot be shorter). Today the shield's button
reaches `/pause` by a notification to tap; if iOS 26.5's `openParentalControlsApp` works for one person's own phone, it opens
straight there, and the spike finds out.

**The ask** (from the owner's talk with their bishop): notice long use of an app the person picks ("you have been on Instagram
for two hours and have not opened Daybook today, come do a lesson"); in the person's hard hours, a firmer push to get up and move,
in the flame's voice ("you are dimming your fire"); if the nudges are ignored, pause the app with a Screen Time shield, only by
the person's own choice and always undoable. The bad-photos part (Sensitive Content Warning, the adult-website filter) is dropped
by the owner's choice (November 8, 2026: not worth it). iPhone only. Helps the person: the moment the habit starts is often a
scroll in the hard hours, and this is the first thing in Daybook that reaches into that moment instead of waiting to be opened.
Helps Daybook: a real reason to keep it on the phone and to open it daily, and something rivals charge for. Research notes (with
sources) are in the side-session notes: screen-time-apple-research, -expo-research, -rivals-research.

### What Apple allows (FamilyControls, DeviceActivity, ManagedSettings)

- **The ask.** `AuthorizationCenter.requestAuthorization(for: .individual)` (iOS 16+): the person confirms with Face ID or the
  passcode. They can take it back at any time in Settings, Screen Time, which lifts every shield at once. The app is not told
  while it is closed, so it checks on every open.
- **Picking apps.** Apple's own `FamilyActivityPicker`. Daybook gets opaque tokens only: it never learns which apps, and only
  Apple's views can draw their names (Settings can show them; a notification cannot). Over about 50 apps, shielding fails
  silently; categories count as one.
- **Watching use.** A `DeviceActivityMonitor` extension gets callbacks when a schedule starts or ends and when use of the picked
  apps passes a threshold inside it (for example 2 hours today, or 10 minutes inside 10 PM to midnight). It cannot read usage
  numbers. It can read and write a shared App Group, set shields and post a local notification (works for most developers, not
  promised by Apple). About 6 MB of memory; no network. Schedules must be at least 15 minutes. **Thresholds are known to fire
  early or twice** on iOS 16 to 26, so the words never claim an exact time ("two hours", not "2:00:00").
- **Pausing.** `ManagedSettingsStore.shield.applications` covers the picked apps with Apple's shield screen. A
  `ShieldConfiguration` extension sets its look (background, icon, title, subtitle, two buttons); a `ShieldAction` extension
  handles the buttons: close, defer, nothing. A shield cannot open Daybook (Apple DTS), so "Open Daybook" closes and posts a note
  to tap. iOS 26.5 lists `openParentalControlsApp`, untested with individual use: the spike tries it. The main app lifts a shield
  by clearing the store. Shields have been seen to outlive an uninstall, so "Lift every pause now" is always in More.
- **Not possible:** an "app opened" signal (one sec relies on a Shortcuts automation the person builds; Apple says apps may not
  do this for them), the usage numbers, and the app names in anything but Apple's views.
- **The license (3.3.3(P)):** Screen Time data may not leave the device. So **no anonymous counts at all** come from these nudges
  or the pause (not even `nt_` arrivals); no setup count either, since it is no longer in setup. Nothing goes
  in sync or the safe copy. The privacy page says so in one line.

### The design

**Not in setup: unlocked a week in (the owner, November 9, 2026: "we don't waterboard them with features").** Setup stays as it
was. After the first week (`UNLOCK_PULL_DAY`, core `unlock.ts`), on an iPhone that has it, Today shows one card, "Unlocked: The app
that pulls you in", as low as the five questions (it waits behind the lesson as "After this"). It opens `/unlock?id=pull`: a small
"Unlocked" over "Which app pulls you in?", "Nothing about your apps ever leaves this phone.", the flame popping in on its burst and
saying "When it has you too long, I will say so. In your hard hours, I will say it louder." Two choices low: **Nudge me** (default)
and **Nudge me, then pause it**, and **Choose the apps** (Apple's ask, then Apple's list). The X closes it; it is always in More.
Pictures: `docs/screen-time/unlock-pull.png`.

**Long use.** One daily schedule, threshold 2 hours (1, 2 or 3 in More). At most one note a day. The monitor reads the App Group:
if Daybook has not been opened today, or today's lesson is not done, the note points to the lesson (`/lesson/<id>`, or `/` before
setup is done); otherwise it says to put the phone down.

**Hard hours.** Core `riskWindow` (risk.ts) already finds the person's two-hour window from the log (weekdays and weekends apart,
once two slips or six urges cluster). The app turns it into DeviceActivity schedules (one per weekday, under the limit of 20) and
redoes them when the window moves. Thresholds at 10 and 20 minutes of picked-app use inside the window: two notes. If the pause is
on, a third threshold at 30 minutes shields the apps until the window ends (`intervalDidEnd` lifts it). Before the window exists,
only long use runs, and More says "Your hard hours show here once your log finds them."

**The words** (core, `screen-time.ts`, written in the flame's voice under the stakes rule: firm and plain, about the next choice,
never about who the person is; no app name and nothing about the habit on a locked screen):

- Long use, no lesson yet: "🔥 Two hours in" / "Two hours there today, and no lesson yet. You are dimming your fire. Three minutes
  with me puts it back."
- Long use, lesson done: "🔥 Two hours in" / "Two hours there today. Every minute more is a minute your fire does not get. Put it
  down."
- Hard hours, first: "🔥 Your hard hours" / "This is when it gets you, and you are on it again. You are dimming your fire. Stand
  up and walk to another room, now."
- Hard hours, second: "🔥 Still here" / "This is the choice that counts tonight. Put the phone in another room. If it pulls, open
  me." With the pause on: "... In ten minutes I rest it, as you asked."
- **After a slip** (the rest of the slip's day and until the next morning; the main app writes `quietUntil` to the App Group when a
  slip is logged): no stakes. Long use stays silent; the hard-hours note becomes "🔥 Your hard hours" / "You do not have to fight
  it alone tonight. SOS is one tap away." and opens `/sos`. The pause still runs if they chose it (it is their own protection),
  with the same plain shield words.
- The shield: "Resting until 11 PM" / "You asked me to hold this in your hard hours." then the person's own if-then line from
  setup when there is one ("When I feel the pull, I will open SOS."). Buttons: **Open Daybook** (closes, posts a note that opens
  SOS) and **Five minutes** (lifts the shield for five minutes, once per window; then it comes back).

**Where the settings live.** More, a section "Apps that pull you in" (iPhone only, device-only prefs in `prefs.ts`, never in synced
`Settings`): the picked apps (Apple's labels) opening the picker; After long use (Off, 1, 2, 3 hours); In my hard hours (on, with
the window under it); Pause it if I keep going (off by default); **Lift every pause now**; one line: "Nothing about your apps
leaves this phone. You can also turn this off in Settings, Screen Time." Every switch undoes at once, with no lock and no wait.
If access was taken back in Settings, the section shows one quiet row to turn it on again; Daybook never sends a note about it.

**Free.** It is care that reaches the person at the hard moment, so it is free like SOS (never lock care). It earns by keeping
Daybook on the phone and opened daily, which is where the tip asks and Pattern sell.

**Mockups:** `docs/screen-time/mockups.png` (setup, the notes on a locked screen, the shield, More).

### How it is built

- **Native side.** First try `react-native-device-activity` (Kingstinct, 0.6.1; picker views, monitoring, shields, App Group,
  an Expo plugin that adds the three extensions). It is untested on SDK 58 and its plugin pins an old fork of expo-apple-targets.
  If it breaks, the fallback is a small local Expo module (the `modules/note-folder` pattern) for the ask, the picker and the
  store, plus `@bacons/apple-targets` 5 for the three extension targets. Either way the build stays CNG on EAS.
- **Identifiers.** App Group `group.com.jdsmith2004.daybook`; extensions `com.jdsmith2004.daybook.ActivityMonitor`,
  `.ShieldAction`, `.ShieldConfiguration`, each with Family Controls and the App Group. EAS makes their profiles once Apple
  approves.
- **The bridge.** The main app writes to the App Group on every open and change: opened-today day key, lesson done, today's
  lesson id, the flame level, the if-then line, `quietUntil`, the words. The extensions only read and decide; the rules and words
  live in core and are tested there.
- **Testing.** The simulator cannot run monitoring or shields, so this is checked on the owner's iPhone in a development build
  (no approval needed for that). That breaks the usual "show it on the simulator" step: the owner sees it on their own phone.

### Steps (Opus effort)

0. **The owner: ask Apple for the entitlement now** (below). It takes 2 to 6 weeks or more and nothing ships without it.
1. Spike on a branch: the native package or module, the three extensions, a development build on the owner's iPhone. Prove: the
   ask, the picker, a threshold note from the extension, a window crossing midnight, a shield with our words, Five minutes, the
   lift, `openParentalControlsApp`. (high: native, unknown platform behaviour)
2. Core `screen-time.ts`: schedules from `riskWindow`, the quiet after a slip, the caps, the words, with tests. (medium)
3. The bridge and the extensions' logic reading it. (high: if it is wrong, a shield can stay stuck)
4. The unlock page, the More section, Lift every pause, the privacy page line. (medium)
5. App Review notes and a short video for the reviewer (the reviewer's simulator cannot run it). (low)
6. The owner tries it for a few days on their phone; then 1.4 with the entitlement.

**Built on `claude/screen-time-f8b40b` (November 9, 2026, the medium steps):** core `pull.ts` and its tests (the hard hours as
Apple schedules, one a weekday; the quiet after a slip until the next 8 AM at least three hours on; the notes, the shield and
the wait screen's words; which note goes for which threshold; the person's own plan quoted); the unlock page a week in (moved out
of setup the same day); Apps that pull you in in More (long use Off, 1, 2 or 3 hours; the hard hours; the pause, off by default; the
wait 10, 30 or 60 seconds; open for 3, 5 or 10 minutes; Lift every pause now; Turn it all off); the wait screen `/pause`; and
the privacy page line. The phone side talks to a native module `DaybookPull` (`lib/pull.ts`) that is not written yet; until it
is, a stand-in shows the screens in development or with `EXPO_PUBLIC_PULL_PREVIEW=1`, and a store build shows nothing of this.
**The high steps, built November 9, 2026 (steps 1 and 3), not yet run on an iPhone:**

- **Only in a build made with `DAYBOOK_PULL=1`** (`app.config.js`): the Family Controls entitlement, the App Group
  `group.com.jdsmith2004.daybook`, the three extensions and `DaybookPull` in Info.plist. Store builds are unchanged, so EAS never
  asks Apple for an entitlement it has not granted. When Apple approves, the store build turns it on (step 6).
- **The module** `modules/daybook-pull` (Swift): Apple's ask (`.individual`), Apple's app list in a sheet (Done and Cancel; the
  picked apps kept as opaque tokens in the App Group), `write` (core `pullBridge` for the extensions, and Apple's schedules set to
  match, only when they change, since restarting a schedule ends it), `lift`, `openFor`, `stop`, `ignoredAt`, `takeWant`. Its `on`
  is false in any other build, and `lib/pull.ts` then uses the stand-in or nothing.
- **The schedules:** `pull.long` every day with one event at the person's hours; `pull.hard.<weekday>.<hour>` for each hard-hours
  window (two hours, across midnight when it must) with events at 10, 20 and 30 minutes; `pull.open` for the minutes open after
  the wait (20 minutes from now, with the event at those minutes of use). Each is restarted only when what it is set from changes,
  and a window is never stopped while it runs.
- **Review fixes before the first real iPhone (November 9, 2026),** for what only a device shows: Apple's access status loads late,
  so only a plain no turns it off (and then everything stops); thresholds that fire early after a start are ignored, by a start
  stamp per schedule; stopping `pull.open` ends its interval, so a second Open is not paused again at once; the app lifts a pause
  whose end has passed; a window's end is read from the clock (the spring-forward night); the shield's flame is 60 points.
- **The extensions** (`targets/`, `@bacons/apple-targets` 5.0.0, sharing `targets/_shared/PullShared.swift`):
  - **The monitor** posts the bridge's note (core `pullNoteFor`, the same rule in Swift), one of each per day or window. A threshold
    that comes sooner than it could have is ignored. At 30 minutes it marks the notes ignored, outside the quiet after a slip, and
    starts the pause if the person chose it, until the window ends. The window's end lifts it. When the minutes open are used, or
    15 minutes pass, the pause comes back while the window lasts.
  - **The shield** shows core `pullShield`'s words on the night sky with the flame by its fire.
  - **The shield's buttons:** Open Daybook uses `openParentalControlsApp` on iOS 26.5 and later; before that it posts a note that
    opens the wait screen. Either way it leaves `pull.want`, so Daybook opens on `/pause`. Close goes to the Home Screen.
  - **Notes carry only the screen to open**, never an id, so none is counted (Apple's license).
- **The bridge** (`PullKeeper` in the root layout) is written on every open, return to the front, change of the log or the choices,
  and every 15 minutes. It notices access taken back in Settings, and turns it off in More. Choosing the apps also asks for
  notifications, the same ask the reminders use.
- **Drift:** core `pullDrift`. The notes ignored burn the fire one step lower that night and the next log day, until the person
  does their part ("You stayed on it through your hard hours."). Never in the 72 hours after a slip. On this phone only, on Today's
  flame; the other places that read `fireLow` (the "This lights your fire again" label, the reminders) do not see it yet.
- **Checked:** core tests, typecheck, and a simulator compile of the app with all three extensions. Apple runs none of Screen Time
  on a simulator, so the real test is the owner's iPhone.

**To run it on the owner's iPhone (no approval from Apple needed for this):**

1. In Xcode: Settings, Accounts, add the Apple ID of the developer account. Note the Team ID (developer.apple.com, Membership).
2. On the iPhone: Settings, Privacy and Security, Developer Mode on. Plug it in and trust the Mac.
3. In `apps/mobile`: `DAYBOOK_PULL=1 APPLE_TEAM_ID=<team id> npx expo run:ios --device --configuration Release`. Xcode's
   automatic signing makes the four IDs and the App Group, with Family Controls (Development).
4. In Daybook: More, Apps that pull you in, Choose the apps. Pick one app, set long use to 1 hour, and try it. To see the hard
   hours at once, the log needs its hard hours (two slips or six urges at the same time of day).

**Merged November 9, 2026** after the owner's look on the simulator (with the stand-in; the Mac could not reach the iPhone). The first real test is TestFlight: Actions, App Store, Run workflow with **Screen Time** ticked. The owner then said the name "Apps that pull you in" is not descriptive, and that Settings needs an overhaul (long and chaotic): its own session.

**The flame dims on the wait screen too (the owner, November 9, 2026, via the flame session).** Once `claude/flame-dims`
merges, `/pause` uses its pieces (core `flame-low.ts`, `lowXml`, the smoke, the douse and re-light in `big-flame.tsx` and the
fire layers), so it looks the same as Today: the flame opens dimmed with smoke (low about 0.6), since reaching this screen means
the notes were ignored; Put it down plays the re-light; Open it for a few minutes leaves it dim. The way in: `/pause` draws `BigFlame` with its `low` prop (raising plays the douse, 0 plays the re-light and its sparks) and copies
the haptics from `hero.tsx`. Never dimmed in the quiet after a slip. Only the glow changes, never the level or form. (medium, after that merge)
**Built November 9, 2026, after the fire burning low merged (b7eaaa75):** `/pause` draws `BigFlame` with `low` (0.6, `PAUSE_LOW`) and `douse`, the same ticks as Today as it goes down, and Put it down lights it again with Today's knocks before going home. Never dims in the quiet after a slip. Pictures: `docs/screen-time/wait-dimmed.png`, `wait-relit.png`.

**Cost:** no money (the Apple account is already paid; nothing on AWS). Time: about steps 1 to 4, a few sessions.

**Android and the web.** Later, and smaller: Android can read usage with Usage Access (`UsageStatsManager`) for the same nudges,
but blocking needs an Accessibility service, which Google Play restricts; so nudges only, when Android has people. The web cannot
see other apps: the section is hidden there.

### Lists, waits you choose, adult sites all day (the owner, November 15, 2026; built the same day, on main)

The owner: "all day for adult sites ... maybe like they have to wait a while for like adult sites, but for Instagram or something,
it's like 5 or 10 seconds. Maybe we even let them decide how many seconds ... and then how long they get access after that. Like 5
minutes, 10 minutes, 30 minutes. It's up to them. And we don't really have to limit the amount of sessions." Decided with the owner:
pick the open time each time, up to 3 lists plus adult sites, apps 5 to 60 seconds and sites 1 to 30 minutes.

- **Adult sites** (when the habit is porn): their own row, all day, not only at night. Wait 1, 5, 15 (default) or 30 minutes.
- **Lists:** up to 3, each with its own apps from Apple's list and its own wait: 5, 10 (default), 30 or 60 seconds, or No wait
  (the list is open). It starts with one list; "Add a list" makes another (Social, Games, Videos, or a plain name). No cap on how
  many times a day.
- **After the wait,** the wait screen asks how long: 5, 10 or 30 minutes, three big answers low, the person's last choice first.
  Only that list opens; the others stay waiting. Put it down stays a quiet link under it.
- **Kept:** loosen slowly, tighten at once (a shorter wait, No wait or fewer apps waits for 6 AM); Lift every wait now and Turn
  Screen Time off stay instant; the night's notes at 10 and 20 minutes; the long-use note; the quiet after a slip.
- **Native (high effort):** a ManagedSettingsStore per list (`daybook.pull.<id>`) and one for the web filter, so opening one list
  leaves the others shut; a selection per list in the App Group; the shield action finds the list from the token and tells the app
  which list asked; openFor takes the list and its minutes (`pull.open.<id>`). The old single pick becomes list one with its old
  wait, so nobody's setup is lost. The shield says the list's own wait ("A 10-second wait first").
- **Effort:** core rules and words, Settings and the wait screen are medium; the native part is high. They lock together, so the
  whole build ran at high.
- **Built:** core `pull.ts` (`lists`, `pullListNew`, `pullChange` per list, `pullGuard` per list, adult sites all day,
  `shieldWebDay`, `waits`), `targets/_shared/PullShared.swift` (a store and a pick per list, `migrate`, `listOf`), the monitor's
  `pull.open.<list>`, the shield and its button by list, the module's `pick(list, laterAt, fresh)`, `openFor(list, minutes,
through)` and the forgetting of a removed list, Settings (Your lists, `app/settings/list.tsx`), and the wait screen's three
  answers. Checked on the web with the stand-in; the extensions typecheck against the iOS SDK. Left for the phone: the device
  checks in the shared notes' `screentime-nightpack-handover.md`. Known edge: an app in one list and its whole kind (Social) in
  another stays behind the second list's shield when only the first opens; Daybook cannot tell an app's kind.

**The look (the owner, November 15, 2026: "It looks like a settings page right now ... I literally said that our app has beautiful
visuals and I wanted to match how good it is").** Settings, Screen Time is now its own page (components/screen-time.tsx): the
flame's own sky, as on Milestones, with a ring on the ground under it for adult sites and for each list, the ring as full as the
wait is long (one scale from 5 seconds to 30 minutes, so a longer wait is always a fuller ring), the wait inside, the name and the
number of apps under it, and a + ring to add a list. Off, the rings are drawn empty and three short lines (pick, it waits, you
choose) sit over Turn on Screen Time. Under the sky: tonight on a night card of its own (the hours big, Start earlier as tiles, the
notes switch), the note after long use as tiles, then Lift every wait and the beta switch. A ring opens its own page
(app/settings/list.tsx, `?id=a|b|c|adult`): the big ring, the wait as tiles, Call it as six named tiles with a picture each, and
Change the apps at the bottom; adult sites has its switch, its minutes and Start the wait now. Radio lists are gone from Screen
Time. A ring glides to its new fill when the wait changes (still with Reduce Motion).

### To a real iPhone (November 11, 2026, branch `claude/screen-time-device`)

- **Apple granted Family Controls (Distribution).** Turned on in the portal for `com.jdsmith2004.daybook`; the three extension
  App IDs (`.ActivityMonitor`, `.ShieldAction`, `.ShieldConfiguration`) were registered with Family Controls (Distribution) and
  App Groups, each linked to `group.com.jdsmith2004.daybook`. The main app's App Store profile was regenerated by EAS.
- **EAS:** its capability sync asks Apple for Family Controls (Development) and is refused, so builds of `production-pull` run
  with `EXPO_NO_CAPABILITY_SYNC=1` (the App Store workflow sets it). EAS makes the three new extension profiles only in an
  interactive run with the owner's Apple sign-in, once; after that the workflow runs on its own.
- **Put it down is evidence** (core `pullDownEvent`): an urge ridden out in the log ("After scrolling or gaming", "Left the
  room"), so it earns its points, feeds the flame and counts as the person's part (lifting the drift). At most one an hour, or
  none when an urge was ridden out in the last hour. No count or event is sent for it. It is the person's own tap on Daybook's
  screen, carrying no app and no usage number, so it goes in the log (and sync) like any urge; flagged to the owner.
- **QA, November 11, 2026** (the web walk with the stand-in, a read of the native code, a simulator compile). Fixed:
  a pause that outlived a reinstall (the choices on the phone say off, Apple still holds the shield, and nothing in Daybook could
  lift it) is now cleared on open; the pause comes once a window and never at or past the window's end (a second or late
  threshold paused again in the minutes opened, or with no end left to lift it); turning the hard hours' notes off lifts a pause;
  Change the apps sets the schedules and a running pause on the new apps at once (it waited up to 15 minutes); every change runs
  on one queue (two writes at once restarted a schedule); a note Apple did not take is tried again; the shield's "Resting until"
  reads the pause's own end (it named the wrong night after midnight); the access check waits for the saved choices; the wait
  screen's flame is bigger; Settings speaks of the pause only when it is on. Left for the phone: whether Apple's thresholds
  come on time, a window across midnight, `pull.open`'s one-off schedule, a tap on a note opening the wait screen from a cold
  start, and Focus modes holding the notes (Time Sensitive needs its own capability in the portal: ask first).
- **The owner's test:** `docs/screen-time/test-on-iphone.md`. **App Review notes and the recording:** `docs/screen-time/review-notes.md`.
- **Ship:** after the owner says yes on the phone, merge to main, make `production-pull` the App Store workflow's default (or
  tick Screen Time), and submit the next version with the review notes. Not before Apple answers on 1.3.3.
- **A beta switch, in every build (the owner, November 15, 2026: "just add them as like a beta toggle in settings").** The App
  Store workflow's Screen Time box is ticked by default, so every store build is `production-pull`. Settings, Screen Time shows a
  Beta switch: on runs Apple's ask and the app list, off is Turn Screen Time off. The first such build may stop before it is queued
  if EAS cannot make the three extension profiles without a sign-in (see the entitlement steps below).

### The entitlement: what the owner does (Account Holder, signed in to developer.apple.com)

**Changed by Apple (found November 9, 2026):** developer.apple.com/contact/request/family-controls-distribution is now one
button, Get Entitlement, for the whole team (2G4K7PN999), with Apple's terms for the framework above it; no app description and
no request per bundle ID. The owner presses it (it accepts Apple's terms, so Claude does not). After that, the TestFlight build
with Screen Time is the App Store workflow (Actions, App Store, Run workflow) with **Screen Time** ticked: it builds the EAS
profile `production-pull` (production plus `DAYBOOK_PULL=1`), and EAS turns on Family Controls and the App Group for the four
bundle IDs and makes their profiles. If EAS cannot make the three new profiles without asking (the workflow runs
`--non-interactive`), run `npx eas-cli build --platform ios --profile production-pull` once in `apps/mobile` on a Mac and answer
its questions; after that the workflow can do it. The older steps below are kept in case Apple brings the written request back.

1. Certificates, Identifiers and Profiles: create the App Group `group.com.jdsmith2004.daybook`, and App IDs for
   `com.jdsmith2004.daybook.ActivityMonitor`, `.ShieldAction` and `.ShieldConfiguration` (the main app's ID exists).
2. Open developer.apple.com/contact/request/family-controls-distribution and send one request for each of the four bundle IDs
   (or one listing all four, if the form allows). Suggested text: "Daybook is a private app that helps an adult change a personal
   habit. With Family Controls individual authorization, the person, on their own device, picks apps to watch; Daybook sends a
   reminder after long use or during hours they choose, and, only if they turn it on, shields those apps until those hours end.
   They can turn it off at any time in the app or in Settings. We use FamilyActivityPicker, DeviceActivity (a monitor extension),
   and ManagedSettings with ShieldConfiguration and ShieldAction extensions. Everything stays on the device: we do not collect,
   send, sell or analyze Screen Time data. Primary purpose: personal device usage management for an individual."
3. Keep the confirmation. No answer in about two weeks: open a Developer Support case (Entitlements) with the request details.
4. When approved, tell Claude: it turns on Family Controls (Distribution) for each ID, and EAS rebuilds the profiles.

## It is written: a faith move in SOS, from the owner's bishop (the owner, November 8, 2026: "Let's do the Matthew 4 through 11"; built on `written-sos` with the recommended answers, on main)

The bishop's note said "Matthew 1-11": Matthew 4:1-11, where Jesus is tempted three times in the wilderness and answers each
time with "It is written" (Deuteronomy 8:3, 6:16 and 6:13). The owner's sketch: "Are you facing a temptation?", then "No,
Satan can't get me" (standing firm), then the three scriptures. Mockups: `docs/written-review/1-the-move.png` (the move,
Latter-day Saint voice, day and night) and `docs/written-review/2-swipe-and-plain.png` (the swipe question and the plain voice).

### Why it helps

It turns a temptation from a verdict into a pattern. Jesus was tempted too, so being tempted is not sin and says nothing
about who the person is (Hebrews 4:15). The three temptations are the three things an urge still says: _you need this, you
have earned it_ (the bread), _just a look, nothing bad will happen_ (the temple top: testing it), and _this will make it all
better_ (the kingdoms: the promise of everything). Seeing the pull as one of three known moves is the calm noticing of the
craving-help blend: the attack has a pattern, you are not evil, notice it and answer it. Saying the answer out loud is the
same skill the ride already teaches (naming takes charge; a practiced response cuts craving, Lopez, Ochsner and Kober 2022),
and the end is Matthew 4:11: then it left, and help came. That is the ride's own promise (urges rise, peak and pass) in His
words, and for someone of faith it is the identity the app is for: a child of God who stands, not an addict who fights.
No program is named anywhere.

For Daybook: faith people are a large share of those who quit this habit for good, the owner's own church is the place
Daybook can spread by word of mouth (a bishop handing it on), and a move that feels made for them is a reason to tell others.
It stays free, like every care tool.

### The design

- **A move in the ride, not a separate tool.** SOS is already one stream of moves (core `ride.ts`), so "It is written" is a
  ninth move (`written`, kind `mind`), shown only to people who answered Yes or Somewhat to faith (lessons `godOn`). It is
  also in Every tool under More, for them only. For faith people it comes second, right after the breath, in their first
  SOS rides; after that it takes its turn like the others (the heart brings it sooner, Next later). This changes the rule in
  `faith.ts` that every care tool is the same for everyone: the tools stay the same, and faith people get one more.
- **Four pages, each running by itself** (the move's own steps bar, Next and the heart underneath as on every move):
  1. **Name it.** "Are you facing a temptation?" "Jesus was tempted too, three times. Being tempted is not sin." One big
     answer low: _Yes, I am_ (Stand like He did). Next under it is the way past, as always.
  2. **Stand firm.** "Say no to it" / "Press and hold. Mean it." A big sun with _No_ in it; holding fills the squiggle ring
     (about two seconds, a haptic that builds, one firm buzz at the end). When it fills, the line appears: _No. You cannot
     have me. I am a child of God._ James 4:7 sits quietly under it: "Resist the devil, and he will flee from you."
  3. **The three.** One page each: the pull on top, struck through (_"You need this. You have earned it."_), one line on what
     He faced, then His answer big on the sun card, starting _It is written_, with its reference (Matthew 4:4, 4:7, 4:10).
     "Read it out loud, slowly." A squiggle line fills as it is read (like Your words, about 14 seconds), then the next.
  4. **Then it left.** Matthew 4:11 on the card: "Then the devil leaveth him, and, behold, angels came and ministered unto
     him." "It leaves, and help comes. It did for Him, and it will for you." A quiet link reads the whole chapter in the
     person's own scripture app. Then the ride goes on.
- **The three voices** (faith.ts `faithVoice`):
  - `lds`: the King James words (the Church's Bible), "child of God", and the link opens Gospel Library. "Why it works" adds
    Helaman 5:12 in plain words (built on the rock of the Redeemer, the devil's storm has no power to drag you down), as the
    God lessons put the Book of Mormon in plain words.
  - `christian`: the same Bible words and pages, with the link to the Bible app (bible.com, which opens YouVersion when it
    is there) and 1 Corinthians 10:13 in Why it works (a way to escape).
  - `plain` (another faith): the same three pulls and the same shape, named _Stand firm_, with plain answers that speak of
    God and quote no Scripture: "I am fed by more than this." / "I do not need to test it. I already know where it goes, and
    God is with me here." / "God is enough for me, and what this promises it never gives." No link.
  - No to faith: the move is not there.
- **The scripture app link.** Gospel Library takes a universal link that opens the app when it is installed and the page
  otherwise: `https://www.churchofjesuschrist.org/study/scriptures/nt/matt/4?lang=eng&id=p1-p11#p1` (the Church's deep
  linking page; the app claims `/study/*` on iOS and is an App Link on Android). For other Christians,
  `https://www.bible.com/bible/1/MAT.4.1-11.KJV` (KJV is version 1; bible.com opens YouVersion when it is there). Neither needs
  an Info.plist entry. The catch: with no app installed, both open a browser, and a browser in the middle of an urge is the
  riskiest place Daybook could send someone. So the words are always shown in Daybook in full, the link is a quiet one on
  the last page only (never the way through), and it also sits in Why it works for a calm moment.
- **Words in the app.** All quoted Scripture is the King James Bible (public domain, and the Church's English Bible). Book of
  Mormon lines are put in plain words, as the God lessons do. The words follow the app's rules: no contractions, so the
  owner's line becomes "cannot".

### Swiping between moves (the owner's reels idea)

SOS today: each move fills the screen and flows into the next by itself; under it sit the heart, the move's name with dots,
and a round Next. So the stream is already there; what is missing is that it does not _look_ like there is more, and Next
is a small button. The proposal (recommended, option A in `2-swipe-and-plain.png`): a swipe up anywhere outside a move's own
drag area goes to the next move, the page sliding up with the next rising under it, and a swipe down goes back one (new: today
a passed-over move cannot be brought back). The first time, the page lifts a little on its own to show the next move's name
peeking at the bottom. Next, the dots and the heart stay for anyone who does not swipe and for screen readers. Fit the shapes
and the feelings field take drags of their own, so on those two the swipe works only on the controls strip. The other
choices were sideways like stories (B: its bars at the top would read as a set to finish, and the ride has no end) and
leaving it as it is.

### The steps, with the effort each needs (on a feature branch, shown on the simulator before any merge)

1. **Core (medium).** `written` in `RIDE_MOVES`, `RIDE_KIND` and the tools list (`urTool`), shown only when `godOn` (a `faith`
   flag in `RideCan`, and the tool grid filtered the same way), and its early place for faith people in `rideNext`. The words
   for the three voices in a new `written.ts` (pulls, answers, references, links), the Scripture checked word for word against
   the King James text. faith.ts's comment says the new rule. Unit tests: never shown on No or a skipped answer, second after
   the breath in the first rides, its words for each voice.
2. **The move (medium).** `WrittenMove` in `components/ride/moves.tsx`: the four pages, the hold ring with `WavyRing` and
   `SQUIGGLE`, haptics, Reduce Motion (the ring fills as a plain line; the words keep the beat), night colors, screen reader
   lines, and the quiet link through `Linking.openURL`. Its science sheet and its lesson link (a God lesson on temptation if one
   fits, or a new one later).
3. **The swipe (medium),** only if the owner says yes: a pan gesture on the ride's Stage (react-native-gesture-handler, with
   Reanimated), the peek, the one-time lift, swipe down to go back, and the two moves that keep their own drags.
4. **Check (medium).** format, typecheck, tests, `npx expo export --platform web`, the craft checklist on pictures, and the
   iPhone release build on the simulator for the owner, light, dark and Reduce Motion.

### Built on `written-sos` (November 8, 2026), with the recommended answers

The owner said go ahead before answering the questions, so the build takes each recommendation; every one is a small change
if the owner chooses another. Steps 1 and 2 are done, and step 4 on the web. A release build is installed on its own simulator ("Daybook Written") with a
made-up Latter-day Saint person, ready for the owner to try; it was not yet walked through there. Step 3 (the swipe) waits for
the owner's answer.

- Core: `written.ts` holds the words for the three voices and the two links. `ride.ts` has `RIDE_FAITH` (kept out of
  `RIDE_MOVES`), a `faith` flag in `RideCan`, its weight (the heart raises it, Next lowers it), its place right after the
  breath while fewer than five urges have been ridden out (unless Next passed it twice), and its Why it works, which opens the
  God lesson Tempted is not fallen (g8). `rateUrTool` takes it, so the heart works. Tests in `ride.test.ts`.
- It is a ride move only, not one of the legacy `TOOLS`. So it is not in Every tool under More, and the tool lists,
  the anonymous counts (no new `PULSE_KEYS`, so the privacy page does not change) and the golden records stay as they were.
  Being in Every tool would mean adding it to `TOOLS`, with a new count on the privacy page. That can come later if wanted.
- The move: `WrittenMove` in `components/ride/moves.tsx`, the four pages as planned. The hold uses `WavyRing` (still while
  holding, crawling once it fills), ticks as it fills and a firm buzz at the end. A screen reader's tap says no at once.
- Not done yet: the link in the Why it works sheet (it is only on the last page), and the swipe.

**Swipe and Every tool (the owner, November 9, 2026, after trying it on the iPhone: "needs to be added to the tools list, I
accidentally left it and could not get it back; I want the tools to be more like swiping, and obvious it is swiping, like Insta").**

- Every tool under More now opens with a group of its own, "Stand on faith", holding It is written, for people who said faith
  plays a part. A tap puts it next in the ride at once (`jump` in `sos.tsx`, `lead` in `ToolGrid`). It stays a ride move, so
  there is still no new count and the privacy page does not change.
- The ride swipes like short videos (`components/ride/swipe.tsx`): up for the next move, down for the one before, as it was
  (swiped back, Next walks forward through the moves already shown before a new one is picked). The page follows the finger;
  a fifth of the page or a flick carries it off and the next one comes up from below. With nothing before it, a pull down gives
  a little and springs back. The shapes board keeps its own drag (the swipe waits for 14 points of upright movement).
- To make it obvious: until the person has swiped three times (`UrMem.swiped`), from the second move on the page lifts twice
  by itself after two seconds, the way short-video apps teach it, and the line under the move's name says "Swipe up for the
  next one" in place of Why it works. Reduced motion skips the lifts. Next, the dots and the heart stay as they were.
- Pictures from the web build: `docs/written-review/3-built-web-a.png`, `4-built-web-b.png` and `5-built-plain-and-night.png`.

**Like Reels (the owner, November 9, 2026, with a picture of Instagram's Reels: "the arrow and heart should be on the right
like Insta, and it blocks off the whole bottom bar; remove the timer bar on the top, you keep adding it back; the swipe sucks,
it does not let me swipe up").**

- The ride is a native paging scroll view (`components/ride/pager.tsx`), not a hand-made drag: the next move is already
  waiting under the page as a still cover (its name and its shape), so a swipe shows it rising, with the phone's own momentum,
  and a trackpad scroll in the simulator works too. Nothing in a cover runs until it is landed on. The first lesson lifts the
  page to show the cover below.
- No timer bar at the top of the ride or of How is it now (never put it back). No bottom bar: the move's name and Why it works
  sit low on the left like a caption, and the heart and Next (a down arrow) stand in a rail on the right.
- Then (the owner: "why is there a bar at the bottom; add a cleaner animation or visual indicator of swiping"): no band
  is kept under the moves any more. The heart and Next are bare icons in a thin gutter on the right, the page leaving sinks
  back, dims and drifts slower as the next one comes over it, and a column of dots down the right edge has a bright mark, in
  the move's color, that slides with the finger (`Page` and `SideDots` in `pager.tsx`). Reduced motion keeps the pages flat.
- Then (the owner: "it is glitching; I do not like it cutting out space to the right; find a different way for them to know
  about the swipe"; "I swipe and it shows the same tool, then I let go and it switched; the down arrow should be more
  noticeable at first"): the sinking page and the side dots are gone (the leaving page showed through under the header), and
  nothing takes the right side. The heart and Next sit in the one slim row with the name. The page above and below is the
  real move drawn still (`on` false, so nothing in it runs, speaks or buzzes), so a swipe shows exactly what comes and letting
  go only starts it. On the phone the page is chosen by the drag itself: an eighth of a page or any flick moves on. Until the
  person has swiped three times, Next is a filled round that bobs down, and the line under the name says "Swipe up for the
  next one"; from the second move the page also lifts twice to show the next one below.
- Then (the owner, with two pictures of a move stopped halfway under the next one: "really glitchy"): on the phone the
  scroll view snaps to whole pages itself (`snapToInterval`, one page per swipe), so a swipe can never come to rest between
  two moves; a flick or a short drag moves on, a tiny drag springs back.
- Then (the owner: "I swipe down and it looks good, then it glitches and reloads the page"; "the down arrow easier to see"):
  each page keeps one copy as it comes into view and leaves it, so landing never swaps in a fresh one, and going back finds a
  move where it was left. A move's clock starts only when it is first in view (`useStartWhen`). Next is always a filled round,
  and bobs only while the person is learning to swipe.
- Then (the owner: "the box game does not let me swipe down"; "the down arrow should do the swipe animation"; "the bottom
  left takes too long to update"): in Fit the shapes only a touch on a shape in the tray is the game's, so any other drag
  swipes the ride. Next glides like a swipe (the scroll is no longer reset to the new page at the same moment), with a
  bigger room to tap. The name at the bottom left follows the page mostly in view while it glides, not after it lands.

### More of Matthew 5 (the owner, November 8, 2026: "missing substance", more from Matthew 5)

After "Then it left", three pages from the Sermon on the Mount, which He taught soon after, in mint so the two chapters read
apart (their own three marks):

- **It starts in the heart.** "He taught that it begins with a look, before anything is done. So it is won there too, right
  now." Matthew 5:8, "Blessed are the pure in heart: for they shall see God." Read out loud. 5:28 itself is not quoted: in
  the middle of an urge it would read as "you already did it", which works against hope.
- **Cast it from you.** Matthew 5:29, "If thy right eye offend thee, pluck it out, and cast it from thee", with "He did not
  mean an eye. He meant: cut off what feeds it, and do it now." Then one real thing, one tap (core `WRITTEN_CAST`): close
  what was open, leave this room, go where people are, or put the phone down after this. "Do it now", and I did it. This is
  the practice the move was missing: an action that takes away what the urge needs.
- **You are the light.** Matthew 5:14 and 16 with the person's own flame, big and alive (a tap makes it leap), and Matthew 5
  in Gospel Library or the Bible app. It ends the move on who the person is.

The plain voice keeps the same three pages without verses ("A clean heart sees God more clearly", "Cut off what feeds it",
"You are a light"). Picture: `docs/written-review/6-matthew-5.png`.

### Questions for the owner

1. **Who gets it?** (a) Yes or Somewhat to faith, in the three voices, with no Scripture in the plain one (recommended);
   (b) Latter-day Saints and other Christians only; (c) everyone, with God left out for No. This is the first care tool that
   is not the same for everyone.
2. **The words for standing firm.** (a) "No. You cannot have me. I am a child of God." (recommended: it keeps your line and
   ends on who the person is, and if a slip comes later it does not read as a promise that failed); (b) your words as they
   are, "No. Satan cannot get me."; (c) His own words, "Get thee hence, Satan."
3. **Swipe like reels?** (a) Swipe up with a peek, Next kept (recommended); (b) sideways like stories; (c) leave the ride
   as it is.
4. **The scripture app.** (a) A quiet link on the last page and in Why it works (recommended); (b) only in Why it works,
   never in the middle of an urge; (c) a button through the move that opens the app.

## What are you quitting: porn, alcohol, gambling or another habit (the owner, November 8 and 9, 2026; merged November 9, 2026 after the owner looked on the simulator)

**The ask.** Let a person pick what they are quitting in setup: porn (still the main one, and the marketing stays about porn),
gambling, or another habit. The owner's call: build it now, kept simple. The words switch, the lessons not written for the
habit leave, the care tools stay for everyone, and lessons for other habits come later. Helps the person: someone fighting
gambling gets Daybook's whole toolkit instead of being turned away. Helps Daybook: a second audience with the same app, and a
first look at whether other habits are worth lessons of their own.

**How porn-specific the app is (counted November 8, 2026).** The switch is cheap; the words are the work.

- Lessons (the live `Turn` text, 49 plus 12 God lessons): 18 say nothing of porn, 21 need a word or one card changed, 8 rest
  on a porn example or study (l4, l10, l11, l22, l34, l36, l42, l46), and 2 are about porn and sex alone (l47, l48). Of the
  God lessons, 6 are neutral and 6 name porn. The research behind them is mostly cross-habit already: about 11 alcohol or AA
  sources and 9 smoking ones, against 16 porn or sexual ones. The old lesson text in `core.js`, `lessons-more.ts` and
  `lesson-beats.ts` BOOK is no longer shown.
- Setup: about 30 lines (the questions, the Brief Pornography Screen and its kind word, the loop and curve pages, the goal).
- SOS, tools, reminders, badges: no porn words at all. About 30 lines assume a phone in bed at night, which fits gambling.
- Get help: SAA, SLAA, SA, Stop It Now, the adult-content filter steps, two scripts and a therapist check.
- Public pages: about 160 lines (about.html, 12 guide pages, llms.txt). The store subtitle is "Quit porn, live your potential".
  These stay about porn, by the owner's choice.

**What the science carries to (research, November 8, 2026).** The tools Daybook is built on (relapse prevention, if-then
plans, self-monitoring, shame-free lapses, identity change) carry over to gambling well; abstinence is the clinical norm there.
Gambling carries the highest suicide risk on the list (lifetime ideation about 32%, Kristensen 2024), so its crisis line sits
first in Get help, and money tools matter (blocks, the bank, self-exclusion). Alcohol and daily drugs can bring dangerous
withdrawal, so "another habit" says to see a doctor before stopping, in setup and in Get help, and the "no withdrawal" line
from the porn trial is shown for porn only. Nicotine and cannabis fit well and are safe to stop. Phone, gaming and shopping
need "less", not zero, and binge eating should never get an abstinence frame; none of these is named.

**What was built.**

- Core `habit.ts`: `habitOf` (porn when nothing is kept), the setup choices, `habitSay` for fixed phrases ("Quit porn",
  "struggling with porn", "compulsive porn use"), the safety net's device steps per habit, and the doctor line. The answer
  lives in `settings.onb.a.habit` like the faith answer; `normOnb` keeps only the three values, so old saves read as porn
  and nothing needs mapping in `normSettings`.
- Setup asks "What do you want to quit?" right after How it works. The questions after it name the habit; the five porn
  statements and their kind word are skipped for another habit; the goal says "Quit gambling" or "Quit this habit".
- Settings has "What I am quitting" beside Faith.
- Lessons: `PORN_ONLY` (16 lessons and 9 God lessons whose live words name porn or sex, or rest on a porn study) leave the
  path, Learn, the checkpoints and every lesson link for another habit, the way the faith lessons leave for a No. 33 lessons
  stay. A lesson finished before stays finished, counted and worth its points; a test checks that points, level and badges
  match. A test also fails if a lesson off the list names porn or sex. Two steps of the path empty out for another habit
  (Make it right, Keep a daily practice) and are passed by.
- Get help: the National Problem Gambling Helpline (1-800-MY-RESET, NCPG since January 2026; 1-800-GAMBLER is no longer the
  national number), Gamblers Anonymous and Gam-Anon, BetBlocker, Gamban, a bank block, state self-exclusion; for another habit
  AA, NA, Marijuana Anonymous, Nicotine Anonymous and the doctor line. The porn groups and filters show for porn only.
- The five questions a month on (the Brief Pornography Screen) are for porn only; answers kept from before stay on Pattern.
- Alcohol (the owner, November 9, 2026) is its own choice: "Quit drinking", "struggling with drinking", "Drink" in the loop.
  Stopping heavy drinking all at once can bring seizures, so the doctor line (`ALCOHOL_MEDICAL`) is the flame's first words on
  the years question, and it sits in Settings and in Get help beside SAMHSA. Its groups are AA and Al-Anon; its safety net and
  phone page are about distance from a drink (none at home, the drink picked before going out, no delivery apps). It gets the
  same 33 lessons as gambling. "Another habit" keeps its doctor line for drugs.
- Found on the way: the faith picked in setup (`creed`) was never kept, so everyone heard the plain voice until Settings. It
  is in `OB_KEYS` now.

**Left for later.**

- Alcohol lessons: drinking is mostly social, so a script for turning down a drink, a lesson on the evening routine it
  filled, and sleep in the first weeks. The 33 kept lessons already lean on alcohol and AA research for much of their science.
- Gambling lessons (high): chasing losses, near misses and "due" thinking, money access, debt and shame about money, a big win
  as a risk, telling someone. Then gambling versions of the 21 one-card lessons, as a `vo`-style overlay per habit
  (lesson-turns.ts already does this for the faith voices). Roughly 2 to 3 sessions for the first 8 gambling lessons.
- A gambling check in place of the Brief Pornography Screen (for example the 3-question Brief Biosocial Gambling Screen).
- An anonymous count of which habit people pick (`habit_gambling`, `habit_other`): a new count needs the owner's yes and the
  privacy page.
- Named habits beyond gambling (nicotine, cannabis, alcohol with its screen), once "another habit" shows who comes.

Effort: medium for the setup, words, Get help and the lesson filter (a display filter on the existing faith mechanism; nothing
earned is read or written differently). High for any later change that touches points or the record.

## The turn cards, redone (the owner, November 9, 2026: the flash cards were "really bad"; merged November 9, 2026 after the owner looked on the simulator)

Every turned lesson has one turn card (core `lesson-turns.ts`, `flip`): the old thought on the front, another way to see it on the
back. Pictures, before and after: `docs/shots/turn-card`.

**What was weak.** The person did nothing but press Turn it over, so nothing made them think. The card was a school index card: ruled
lines that did not line up with the words, a red margin rule, a stack under it and a lip, with a small label over each side ("You may
think", "Look again"), which "The look" does not allow. The back was a pale sticky note with a green rule, which read as "right
answer" and so as "you were wrong". The flame sat under it and said nothing, and half the card was empty lines.

**What the research says** (a subagent's search, November 9, 2026). A guess about this very item, made before the answer, helps it stay
(pretesting; St. Hilaire and others 2023, g = 0.54 for the item guessed). Rating how much you believe a thought, before and after, is
how a thought record in CBT works. Telling people a belief they hold is wrong invites pushback, so nothing is marked right or wrong.
A given reframe the person weighs works better than asking them to write one from nothing.

**The new card** (medium effort, built):

- The front is the old thought on white paper, set a little crooked, with a big coral quote mark: something said, not a label.
- The flame asks, in its bubble: "How true does this feel to you?" Three answers in one row at the bottom: Very true, Partly, Not
  really (`FLIP_FEEL`). There is no Turn it over button.
- The answer turns the card: it lifts, turns over and lands straight, sun yellow (the answer is the sun, as everywhere in a lesson),
  with a light tap, then the success buzz and the flame's pulse as it lands. Then the flame answers what was picked (Very true: "Most
  people start right there. Now hold it next to this.").
- After that a tap on the card turns it back to the old thought, and again, to compare. More and Next sit at the bottom.
- With Reduce Motion on, the back simply shows.

**Asked of the owner:** whether to add the second half of the thought record later: after the turn, "And now?" with the same three
answers, and the flame showing the move ("Very true, then Partly"). It costs one more tap; left out for now to keep the card fast.

## The fire burns lower when you stop doing your part (the owner, November 8, 2026; merged November 9, 2026 after the owner looked on the simulator)

The owner: when the person drifts, the flame burns lower, as if water were poured on it, and when they come back it flares up again; "make the
animation look really good". It is the first piece of "Hope is not softness: there are stakes" (CLAUDE.md). Effort: medium (screens, words, a small
rule that never touches what was earned).

The owner's calls, November 8 (each the recommended option):

- **Drifting is days with no part done:** nothing that earns points (a lesson, a check-in, an urge ridden out, an honest log, a calm move...), no tool,
  talk-through or feeling named. Opening the app is not doing your part. A slip logged honestly is, so honesty never dims the fire.
- **Never fully out.** Two whole days with nothing done: "You are dimming your fire". Three or four: "Your fire is smouldering ... It goes lower
  each day." Five or more: "Your fire is down to embers ... One ember still glows." Today does not count until it is over.
- **One action, full re-light,** with the big moment.
- **The words:** one firm line at the top of the sky, and the step open now on Your day says "This lights your fire again".

The owner's second round, the same day, after "most of the time when they're logging into the app ... they're doing something", so the stakes
have to reach people before they act (each the recommended option):

- **A warning the day before it dims** (nothing done yesterday, nothing yet today): one quieter line on Today, "Nothing done yesterday. Do one
  thing today, or your fire burns lower tomorrow.", while the flame still burns fully, and the day's lesson note (or its first note) says "Your
  fire burns lower tomorrow".
- **The come-back notes:** the first (2 days after the app was last open) says how low the fire burns by then, and a new one comes on the day it is
  down to embers (day 5). The 7 and 30 day notes keep their words ("Everything is kept"). Words only, no picture (the owner, October 25). Never
  after a slip or a heavy week (the tender words stay), and nothing on the lock screen says what Daybook is for.
- **Pace by the day:** first 2, 3 and 5 days. The owner found it too slow (November 9, 2026): now one day with nothing done is a warning, two burn lower, three or more are down to embers. While it burns low the face is sad; the words say why and what lights it again; the color drains to ash, not red. The screen-time animation dimming went to the screen-time session.
- **Notes like Duolingo's (November 9, 2026):** while the fire is low the come-back notes run on days 2, 3, 5, 7, 14 and 30 in the flame's voice, the last a back-off ("I will stop these for now"); an 8 PM last call the evening before it burns lower. The words on Today are big: a 28pt line, then the cost, with the way back in the one warm color.
- **A widget later,** as its own piece: a home-screen and lock-screen widget showing the flame as it burns now (a native widget extension and a
  new App Store build).

Hard lines kept: only the glow changes (level, form, points, badges and the count never move; core `fireLow` reads the log and writes nothing),
never in the 72 hours after a slip, and the words are about the next choice, never about who the person is.

The look (core `flame-low.ts`, components `big-flame.tsx`, `fire-layer(.native).tsx`, `hero.tsx`): the fire, the body and the face sink together
toward a deep ember (one color map, the same on the phone's Skia layer and the drawn layers); the tips draw back toward the body; it sputters (a
slow sag with a quick drop and catch); smoke rises from the top, more and thicker the lower it burns, lighter on a night sky; one ember breathes in
its heart; the glow fades. The first time Today is seen that day it burns fully for half a second and then goes down over two seconds, with four
fading ticks and a soft knock. When the person does something and comes back to Today, it is lit again in front of them: a soft knock, the heart
catches with a light one, the fire climbs back and leaps with a firm one, sparks fly out of the heart, the smoke clears, the bloom and ring go
through it, and the success knock; "You lit your fire again" for a few seconds. Reduce Motion: drawn as low as it burns, re-lit at once with one
knock.

Does it help Daybook earn or grow: it gives a reason to come back daily, which is what every ask and every rating rides on; nothing is locked.

Merged November 9, 2026, after the owner looked on the simulator. Left for later: the widget. The dimming on the Screen Time wait screen is built on `claude/screen-time-f8b40b`.

## The editor's pass: the whole journey as one app (November 3, 2026; built on `claude/editor-pass-f4b474`, on main)

Today, Pattern, Days, Weeks and the lessons were each redesigned alone this week. This pass looked at them together. The tool for it stays:
`npm run journey` takes a picture of every main screen of a seeded three-week person, light and dark, and docs/craft-checklist.md
section 10 says how Sonnet critics try to prove each screen generic or out of step (six ran here, in parallel).

Fixed, as clear seams (medium):

- Pattern spoke of "clean days" and "Longest stretch"; Days, Today and My numbers say "days in a row with no slip" and "Longest run". Pattern now does too.
- Weeks said "with no slip" in its label and again in the sentence under the number. The sentence is now "21 days in 4 weeks. They stay yours."
- Days' "No-slip days in all" broke onto two lines under SOS; it is "No-slip days".

The owner's answers (November 8, 2026):

1. **The days before Day 1.** Decided and built (the owner, November 8, 2026): once Day 1 has come, Pattern's first card, Weeks and the
   Sunday review's week strip count no-slip days from Day 1, as Days and Today do; a week all before Day 1 leaves Weeks.
2. **Slip color across the app.** Decided (the owner, November 8, 2026): amber everywhere, violet only where orange means a no-slip day
   (the Days month, the Days log, Weeks). Recorded in docs/design-standards.md.
3. **Three kinds of week.** Built: the Days log groups by the Monday to Sunday weeks of Weeks and the Sunday review.
4. **A lesson beat that read as a fact about the reader.** Built: lesson 4 opens "Say you slipped once this month...". Other openings
   still state a slip as fact ("You slipped last night...", "You slipped again, the same week you prayed..."); they can follow if wanted.
5. **"Paused 10 min 0% of the time".** Built: the pause share shows only once a pause has been used (golden fixtures updated by hand).

What the critics raised that is not a seam (kept as is, by earlier choices): Today and Learn open on a picture while Pattern and More open on
a big title (each screen's layout comes from its job); each SOS tool ends its own way (built tool by tool with the owner); the setup's SOS
pill and urge row (care in reach before setup); points on a slip day for logging it honestly.

## Your nights from Apple Health (the owner, November 8, 2026; planned, not built)

**The ask.** Read Apple Health (Apple Watch) and maybe Oura, so body signals can show how the person was doing before a slip
and in their hard hours, and later help notice when they are struggling. Helps the person: it shows them one true thing about
their own slips without their typing it. Helps Daybook: it gives Pattern a real reason to pay, and the store page a line
("works with Apple Health") that people search for.

### What the evidence supports (four research passes, November 8)

- **Short sleep makes craving a little stronger the next day. Moderate.** Within-person diary studies find it: Graupensperger
  2022 (409 young adults, alcohol and cannabis, about 1 percent more craving per hour of sleep lost) and Freeman and
  Gottfredson 2018 (122 people in treatment, poorer sleep, more craving next day; craving also worsened sleep). Neither found
  that one short night predicts use that day. No study tests porn and sleep this way; the few that exist are cross-sectional or
  found nothing.
- **Heart rate or HRV predicting an urge in real time. Weak, and not for a consumer app.** The best wrist study (Carreiro 2020,
  30 people, 4 days) reached about 80 percent accuracy in a lab-style analysis that was not tested on new people or live. Heart
  rate rises with arousal itself, a walk, coffee, alcohol and a hot room, so a raised pulse in the hard hours cannot be read as
  an urge. What a person says predicts use better than sensors do (Preston 2018: self-rated craving rose over the five hours
  before use).
- **Slow breathing lowers craving. Moderate, and Daybook already has it.** HRV biofeedback cut craving and use days in early
  recovery (Eddie 2025, JAMA Psychiatry, 115 people, no placebo arm). It works as a tool for everyone, with or without a watch.
- **Watches measure sleep time well and sleep stages and "stress" poorly.** Total sleep is reasonably good; stage agreement is
  mediocre (Robbins 2024, Oura 0.65, Apple Watch 0.60 kappa). Consumer stress scores have no strong validation.
- **One person's log is small.** With 5 to 10 slips, any link is fragile, and checking several signals at once will find one by
  chance. Late-night scrolling can cause both the short night and the slip.

So Daybook can honestly say: "Your slips so far came more often after short nights", and show the nights. It must never say a
heart reading means an urge, that a bad night means a slip is coming, or that sleep caused anything.

### What Apple Health and Oura give

- **Apple Health.** `@kingstinct/react-native-healthkit` (16.2, October 2026, Nitro modules, its own config plugin, fits
  SDK 58 and RN 0.88). Expo has no health module of its own; `react-native-health` is no longer kept up. Read only: pass
  `NSHealthUpdateUsageDescription: false` and `background: false`. It needs a new native build and HealthKit on the App ID.
  Apple never says whether reading was denied: no data and "no" look the same, so the words say "nothing from Health yet", never
  "you said no". Watch data arrives through the phone's Health store; no watch app is needed.
- **Oura (and Whoop, Garmin) already write sleep and heart rate into Apple Health,** but not HRV, resting heart rate or their
  scores. So reading Apple Health covers most ring and band owners on iPhone.
- **Oura directly** can be done with no server (its short-lived client-side login, a fresh sign-in every 30 days), but it needs
  an Oura membership, its new terms need Oura's written consent to charge for anything built on its data, and it gives only HRV
  and readiness beyond what Apple Health already has. Not worth it now.
- **Android** (Health Connect) is a separate library and a Play review of about two weeks. Later, if Android users ask.
- **App Review:** guideline 5.1.3 forbids ads, data mining and keeping health data in iCloud, and wants the privacy policy to
  name it. Using it to show the person their own pattern is allowed.

### How others show "you against your own range"

Apple Vitals, Oura and Whoop share the patterns that work: a soft band for "your usual" with one mark for the night, a
"still learning" state until there are enough nights (Apple 7, Oura 15), saying nothing about one odd night, and never red and
green. Bearable compares days with a factor against days without it, from 3 days each, and states uncertainty only in words.
Avoid a single 0 to 100 score (it is chased, and sleep trackers already cause sleep worry in some people: "orthosomnia").

### The design: sleep only, on the card that already exists

Daybook already has nearly all of it. The check-in has an optional "sleep last night" row (`checkin.h`, folded under More),
the Sunday sleep goal reads it, and Pattern's "What is different on hard days?" card (core `patLeads`, `Pairs` chart) already
compares sleep before slip days with other nights, once there are 5 check-in days on each side. Few people open More to type
hours, so the card is mostly empty. Apple Health fills it.

1. **One ask, at a good moment.** On Pattern, where the hard-days card would be, a quiet row: "Add your nights from Apple
   Health" (iPhone only, never on web or Android). One tap brings Apple's own sheet, asking for sleep only. Never in setup,
   never after a slip or an SOS. Also in More.
2. **Read on open, on the phone.** Asleep minutes per night (asleep, core, deep and REM; never in bed or awake; overlaps from
   phone and watch merged), keyed to the day it ends on, for the last 90 nights. No background delivery.
3. **Kept on this phone only.** Nights from Health live in their own store on the device, never in `Day`, so they are never
   synced, backed up to the safe copy, counted in the anonymous counts, or sent anywhere. What the person types in the check-in
   still wins over Health for that night. The privacy page says this in the same change.
   **Health answers the sleep question (the owner, November 8, 2026: "we won't ask them about it").** Since November 8 the
   check-in asks "How long did you sleep last night?" as its own step. Once Health is connected, that step is left out
   whenever Health has the night, so the check-in is back to three numbers; it is asked only on a night Health missed (the
   watch was off, or charging). The night's hours from Health are not shown or copied into the check-in, so nothing from
   Health reaches the synced log.
4. **The picture.** The hard-days card draws the nights as a field of small moons, one per night, its fill the hours slept;
   the nights before a slip are the ones with a small flame under them. Two moons side by side lead the card, the usual night
   and the night before a slip, sized by hours: the picture reads in two seconds, and the line under it is the existing one
   ("You slept less before slip days: 5.9 hours, against 7.1"). It speaks only with 5 slips that have a night on record and a
   difference of 45 minutes or more (today's rules); until then the card says nothing about sleep. The thresholds stay as they
   are. Sleep less before slips is the only direction it names as useful: if the person slept more, the line says so plainly
   and leaves it.
5. **Turned into hope, not a warning.** The card ends on what to do with it, in Daybook's voice: a short night is a night to go
   easy and keep the plan close. Nothing on Today changes, no heads-up fires from a short night, and the word "risk" is never
   used about sleep.

**Left out, and why:** heart rate in the hard hours (the pulse cannot tell an urge from a walk, and showing it invites reading
meaning into noise); HRV and resting heart rate (weak evidence, and rings and bands do not write them to Apple Health); sleep
stages and stress scores (poorly measured); any alert that the person is struggling (no study supports it, and a wrong one
would cost hope). Revisit "noticing when struggling" only if a later study shows it works for the individual.

### Free or Pattern

Reading Health and filling the nights is free: it makes the check-in and the Sunday sleep goal easier, and taking typing away is
care. The sleep line on the hard-days card goes with the rest of "the deeper pattern" in Daybook Pattern, once `PATTERN_FROM` is
set (until then it shows to everyone, like the other cards). It sells honestly: a true line from the person's own log, the kind
`patPreview` leads with. The Hard hours card and every care tool stay free; nothing here moves them. Never Oura-derived data
behind the paywall without Oura's consent.

### Should it be built now

Not yet, in my view. With about 7 people, we do not know how many wear a watch or a ring, and the card needs 5 slips with nights
on record before it says anything, so a new person sees nothing from it for weeks. It also means a new App Store build with a
new permission and a health-data review in a porn-recovery app, which is worth doing once, carefully. Build it when there are
enough people that some have a watch (say 50), or sooner if the owner wants "works with Apple Health" for the store page.
Meanwhile, one cheap step helps everyone now: move "sleep last night" out of the folded More row into the check-in itself, as
one quick choice, so the card fills for people with no watch too.

### The steps, with the effort each needs

**Status (November 9, 2026):** every step is built on `claude/health-sync-710277`, on main.
Seen on the simulator (a release build with a made-up log): Apple's sheet asks for Sleep only, read only, with Daybook's
words; Settings shows "Apple Health · On · 61 nights of sleep"; the hard-days card draws two moons (7.4 h before days with no
slip, 5.7 h before slip days) with the nights counted under them. Not checked against nights a real watch recorded, and the
check-in leaving out its sleep step was checked only by its rule, not tapped through. The App Store label does not change (the
nights never leave the phone); docs/launch.md has the review note.

1. Sleep as a quick choice in the check-in, out of More (medium: a screen and its words). Can be done now, alone.
2. Core: a device-only `nights` store, the rule that a typed night wins, and `patLeads` reading both (high: data, and it must
   never reach sync or the safe copy). Unit tests, including that `Day` and the sync payload never hold a Health night.
3. The library, the config plugin (read only, no background), a `health.ts` with a web and Android stub, and reading 90 nights
   on open (high: native build, permissions).
4. The ask on Pattern and in More, the check-in leaving out the sleep step when Health has the night, and the moons on the hard-days card (medium: screens), shown on the simulator before it
   merges.
5. The privacy page, the App Store privacy label (Health and Fitness, not linked, not tracking) and the review notes (medium).

## Solid analytics: what people do, and whether reminders work (the owner, November 4, 2026; merged November 4, 2026 after the owner's privacy choices)

**The ask.** "I want to see what they do when they use it, if notifications have effects etc... just have solid analytics so we
can see how the app's getting used and what to improve." Built on the anonymous counts, with no analytics SDK and no device id.
Helps the person: it shows which parts help (SOS, reminders, lessons) so those get better. Helps Daybook: it shows where setup
loses people, who comes back, and whether the tip and account asks land.

**The questions, and the counts that answer them** (all fixed names, small numbers, totals per day; core `pulse.ts`):

- Do reminders work? Per kind (lesson, check-in, wind-down, Sunday, hard hours, come-back, plan): `nt_<kind>` arrived,
  `nt_<kind>_tap` opened from it, `nt_<kind>_did` what it was for done that day (core `nudgeCounts`, `nudgeTapKind`), and `rem_on`
  (reminders allowed) once a day. Arrivals are known only on a later open, so the come-back note's rate reads high.
- Where does setup lose people? `setup_<page>` as before, now sent the same day (below).
- Who comes back? `act_*` as before, and `ret_7`, `ret_30` once for each phone (opened again 7 or 30 or more days after the first).
- What is used and finished? `tool_<id>_open` beside `tool_<id>`; `lesson_open` beside `lesson_done`, and `ld_<id>` for which
  lesson (never the faith lessons); `tab_learn`, `tab_pattern`, `tab_more` once a day.
- Does SOS help? `sos_rode`, `sos_slip` beside `sos`.
- Comebacks after a slip: `back_*` as before.
- Do the asks land? `ask_tip` (once a day), `tip_open`, `acct_open`, `acct_made`. A tip itself is never counted (Apple and Stripe
  report it, and counting it would add Purchases data).

**One-time openers are counted now.** As the app goes to the background, today's counts so far go once a day (core
`pulseBatch` early), so someone who opens Daybook once still shows, setup included. What comes later that day goes after it is
over. A batch now takes off only what it carried, so nothing counted while it is on its way is lost.

**The report.** `scripts/stats-pulse.mjs` (the Stats workflow) shows phones by day, coming back, the setup funnel with its
biggest drop, reminders per kind, SOS, tools and lessons opened against finished, slips and comebacks, the asks, and a short
"What this suggests" list, said only once the numbers behind a line reach 10.

**The owner's privacy choices (November 4, "Yes, all three"):** no device id; every count goes without asking, with Off kept
in More; the App Store label keeps the same category (Usage Data, Product Interaction, not linked). The app side reaches people
only with the next App Store build.

Effort: high (data and privacy) for the counts and the send; medium for the report and the words.

## When it keeps coming: a companion for the whole battle, hours or days (the owner, November 3, 2026; approved, built and on main from `keeps-coming`)

**The ask, in the owner's words.** After a slip: "My emotions are going crazy, my heart's pumping, I'm charged up, my body's
like we need dopamine. I lasted about 3 hours and then I broke. That's my main problem with apps: at the end of the day, they
can't help you." On walks: "While I was walking, I was like, I can't wait to break." On time: "This happens anytime. It can happen
for days. It surges, but it's still coming." On SOS: "Most of the time I really fight it out. I might grab SOS once, but it's just a
never-ending battle." On notifications: "You work really hard, then you lose, then it's hard to get motivated, and notifications
just piss you off." And the goal: "Look through all of the other programs and take what's working. A lot of it can be learning,
education, visuals, assistance. If you can read my mind, describe what I'm thinking, help me think it out loud and say it out
loud, and understand what is going on with my brain and how I can beat this." Free, like all care: this is the moment people
give up on apps, so it is also what earns ratings, word of mouth and tips.

### What the research found (eleven passes, November 3)

Almost nothing tests a porn craving that lasts hours or days. Most of this comes from smoking, alcohol and food, and each finding
carries its strength.

- **Why the walk did not help.** Craving follows whether use is still possible (moderate to strong). Craving rose step by step as
  the chance of smoking went from 0 to 100 percent; flight attendants craved most near landing whatever the flight's length;
  Sabbath-keeping smokers craved less on the Sabbath than on a workday without cigarettes (Dar 2005, 2010; Wertz and Sayette 2001).
  "I can't wait to break" is the expectation itself. And a walk spent rehearsing the payoff is desire thinking, which feeds the
  craving (Caselli and Spada, moderate). Movement helps only when attention goes somewhere else.
- **What the brain is doing** (strong unless marked). Dopamine fires at the cue and the expectation, not the act (Schultz).
  Wanting and liking are separate systems, and wanting can grow while liking stays flat (Berridge and Robinson), so "this would be
  amazing" is a forecast, and it oversells. Porn users with a problem show this at the cue, not the image (Gola 2017, moderate).
  Stress takes the planning brain offline (Arnsten). Craving lives on vivid pictures of the payoff, and a competing picture or a
  visual task takes their place (Kavanagh, Andrade and May; Tetris, Skorka-Brown). Background urges fade over months (Ussher,
  smokers), but cue surges can grow for weeks 3 to 5 before they fade (Bedi 2011, moderate). Each urge ridden out lays new learning
  over the old; the old can wake on a hard day (Bouton). A slip does not erase it; what happens next decides (Witkiewitz).
- **What changes the moment.** Defusion and urge surfing: the only porn trial, ACT, cut viewing 93 percent against 21 (Crosby and
  Twohig 2016, 28 men). Smokers taught urge surfing had urges as strong but smoked less: the goal is not fewer urges, it is that an
  urge stops being an order (Bowen and Marlatt). Talking to yourself by name calms fast, without effort (Kross, moderate; temptation
  preliminary). Thinking of the long run cut craving a third (Kober 2010). Calm people underestimate how strong a craving will be,
  so the answers must be written on a calm day (Sayette, the empathy gap). A thought you expected and already answered lands softer
  (inoculation, strong elsewhere, untested here). If-then plans made ahead (d = .65). Contact with a person before acting
  (Cochrane 2020 for 12-step, alcohol; Venniro 2018, social reward beat heroin in rats).
- **The line on saying it out loud.** Say it once, about the craving, then turn to a move ("this is the wanting system firing").
  Saying it from inside the craving, over and over, in its own words ("it would be so good") feeds it. Pushing the thought away
  backfires too (Erskine 2010).
- **The fight, lose, low, restart cycle.** Blaming a slip on something fixed and total predicts a full relapse (the abstinence
  violation effect); self-compassion after a failure raises the drive to improve (Breines and Chen 2012).
- **What the programs teach** (their best parts, compiled):
  - the slide: the fight starts rungs before the edge (Pure Desire's FASTER scale; Candeo's BLAST: bored, lonely, anxious,
    stressed, tired; Carnes's ritual chain; the ladder used by an LDS men's program, whose founder Daybook must never name, credit or
    link: charged in 2023, no-contest pleas in 2026, and the Church told leaders to stop referring to him);
  - name the voice and refuse it (ACT, SMART's DISARM, Rational Recovery's "it, not I", Candeo's responder and director);
  - allow the wave, do not fight it (ACT, Sara Brewer, MBRP);
  - play the movie to the end (Candeo, Allen Carr, SMART's cost-benefit);
  - call before, not after (SA, SAA, ARP step 1, Candeo's two lifelines rehearsed weekly);
  - your own voice: truth statements recorded in your own voice and played back (Candeo); your own reasons said aloud (motivational
    interviewing; arguing for the habit is what predicts worse outcomes);
  - fire drills: rehearse the hard moment on a calm day (Kevin Skinner's emergency drills, Candeo, SMART role-play);
  - the student chair, not the convict chair: study the game film after a loss (Brewer's Learn and Move On; Candeo's assess,
    adjust, keep going; ARP's daily accountability);
  - physiology, not morality: the urge is a body signal, values decide the act (Brewer; moral incongruence research, Grubbs).
- **Not used:** "dopamine detox", reboot timelines, brain-damage claims, "never, no allowance for a slip" (it breaks hope the first
  time someone slips), open chat feeds, partner surveillance.

### What Daybook already has, and the real gap

Daybook already teaches much of this: urges are waves (l2), thoughts are not orders (l16), permission thoughts (l18), wanting is
not liking (l33), the cue comes first (l34), crowd out the picture (l42), play it forward (l44), words from a calm day (l45);
Talk it through names the replay, the permission thought, the all-or-nothing cliff; SOS has Later, Say it fast, Your words and the
calm-day note with a voice note. Step 3 of the path is even called Close the door.

So the gap is not content. It is that:

1. the teaching sits in lessons read weeks ago, and nothing hands the right piece back at the right minute of a battle;
2. everything works for one SOS of a few minutes; nothing walks with a person through hours or days;
3. nothing predicts the next thought, so each one lands as a surprise;
4. nothing closes the door, which is the strongest lever there is;
5. nothing shows a person where they are on the slide, so the fight starts at the edge;
6. the notes cannot do anything (no action buttons exist), and nothing counts a battle fought outside SOS.

### The design: a map of the battle, and a companion that walks it

**1. The slide: one picture of the battle.** Five stops, from the programs and the science, each with what the mind says there,
what the brain is doing in one plain sentence, what to say out loud, and one move. Shown as a short line with a dot, "you are
here", readable in two seconds.

| Stop    | What the mind says                                                                    | What the brain is doing                            | Say it once                                             | The move                               |
| ------- | ------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------- | -------------------------------------- |
| Drift   | "I'm fine." (tired, lonely, stressed, bored, rushing)                                 | Stress turns the planner down                      | "I am running low."                                     | Meet the need; close the door early    |
| Spark   | "Huh." (a picture, a mood, being alone)                                               | The wanting system fires at a signal               | "That is a cue, not a need."                            | Change the setting                     |
| Preview | "This would be amazing."                                                              | A forecast, and it oversells; the picture feeds it | "[Name], that is the preview. It always promises more." | Change the picture; play it to the end |
| Case    | "I deserve it." "Just once." "It is going to happen anyway." "I can't wait to break." | Permission thoughts, while the door is open        | "That is the permission voice. It is not a decision."   | Close the door; call before, not after |
| Steps   | Small moves toward it: alone, phone in bed, just browsing                             | The ritual: each step is an exit                   | "This is a step. I can step off."                       | One exit, now                          |

A battle of days moves up and down these stops, with surges. The app keeps the dot where the person last put it.

**2. Reading the mind: "next it will say".** At each stop the app shows the line the craving will most likely use next, from the
person's own past (the thoughts they named in Talk it through, Say it fast, the slip comeback) and the common ones, with the
person's own answer under it, written on a calm day: "Next it will probably say: 'You fought all day. You earned it.' You said:
'Earning it is the oldest trick it has.'" A thought expected and already answered loses its surprise. This is the mind-reading
the owner asked for, and it is honest: it is the person's own pattern, read back.

**3. Saying it out loud.** One line, once, by the person's name, said aloud ("Say it out loud. Tap when you have."), then straight
to a move. Never an open "tell me about your craving", which would feed it. Their recorded calm-day voice can say it with them.

**4. The kit, made on calm days.** The battle uses what the person built when calm, because calm people underestimate cravings:

- their signs at each stop (the slide, made personal);
- the voice's lines and their answers (three to start, more as they learn);
- how the door closes ("my phone sleeps in the kitchen"; a person to hand it to; a place to go);
- their person, for a call before, not after;
- their freedom scene, a few lines in their own words, practiced a minute now and then;
- a name for the craving's voice, if they want one.
  Most of it is built by lesson practices (below); the rest lives in My plan as a chapter, "When it keeps coming". The fire drill: a
  60-second run of the battle on a calm day, so the first real use is not the first use.

**5. In the battle, at any hour.** One touch starts a stretch (an SOS, a strong urge logged, Planning a slip?, a strong check-in),
and it carries over days until a calm day ends it. Inside SOS, the ride gives way to the slide: the person taps where they are,
and gets that stop's line, its next thought with their answer, the say-it-once, and the move. The Case stop leads with closing the
door ("Not today": a Sabbath for today, not a vow forever) and the call. If the door cannot close, postpone in links ("Not before
3:40"). Body tools stay as a way to take the edge off, never as the answer. Planning a slip? opens on the Case stop; its existing
paths stay, with closing the door first.

**6. The notes carry the help, and follow the person's energy.** Each note is a move readable on the lock screen, with a button
that does it: Done (the door), Show me (the next thought and your answer), one line of your freedom scene, Send (your person, the
text ready), Not before 3:40 (the person sets the next note). No "still there?" buttons. At most one an hour and five a day unless
the person set a time; none after bed; every other Daybook note held during a stretch. Two unanswered and they stop for the day;
"Leave me be today" on every note. A slip ends the stretch and the app rests: no notes about the fight. The person restarts it,
never the app. It learns each person's dose, on the phone. (Needs notification categories, which Daybook does not use yet.)

**7. The brain, taught with pictures.** New lessons, short, each with one moving picture and one practice that builds the kit:

- _The slide_ (the five stops; catch it at Drift; practice: your signs at each stop);
- _Close the door_ (craving follows the open door: the flight, the Sabbath; practice: how your door closes) — the lesson Step 3
  is named after;
- _The preview_ (the forecast that oversells; why the walk did not help; practice: your freedom scene);
- _Its next line_ (predict the voice and answer it ahead; practice: three lines and your answers);
- _When it keeps coming_ (surges for hours or days; weeks 3 to 5 can be louder and that is a known pattern; each one ridden out
  stacks new learning; a slip does not erase it).
  Lesson 2 stops promising that every wave passes in ten minutes. The week 3 to 5 heads-up also comes as one quiet line on Today.

**8. Watching it work.** The app shows the person their own evidence over weeks, in a chart that reads in two seconds: battles
fought, hours held, and how high the dot got before it turned. Urges may stay; what changes is how far down the slide they get.
That is the truthful kind of progress (urges same, behavior different).

**9. After a loss: the student chair.** Rekindle stays first. Then, not as a duty: "You held three hours. That is real." Credit
for time held grows with the time ("Waited first" no longer stops at 20 minutes; points only go up). Then three taps to rewind the
film: the stop where it turned, what the voice said there, and one if-then for next time, which becomes a new answer in the kit.
The next battle starts smarter than the last.

### How it helps, in one paragraph for the owner

A craving wins by surprise, by an open door, by a picture, and by being alone inside your head. This answers each one: the voice
is predicted and answered by your calm self before it speaks; the door is closed for today so the forecast loses its fuel; another
picture takes the payoff's seat; you say once, out loud, what is happening, and call a person before, not after; and the app walks
with you for hours or days, quietly, at your pace. It will not make urges vanish. It makes them predictable, smaller, and not
orders, and every battle teaches the next one.

### The build, in parts (each on its own branch, shown on the simulator before it merges)

1. _The stretch_: detection, carrying over days, the notes with action buttons, pace and quiet rules, SOS on the slide with the
   Case stop and the door (high: runs while the app is closed and stores state).
2. _The mind_: the slide picture, "next it will say" with the person's answers, say it once by name, the kit chapter in My plan
   and the fire drill (medium for screens and words; high for the plan fields, since settings sync).
3. _The lessons_: the five lessons with their pictures and practices, the lesson 2 change, the week 3 to 5 line (medium).
4. _After_: credit for time held, the rewind, the evidence chart (high: touches points).

### Approved (the owner, November 3, 2026), and the visuals come first

The owner approved the design and asked for one thing above all: "I want it to be a repeatable set of actions, mental processes
that I can visualize, so it is more worldly. I get lost in my head. We need to spend a lot of time on how this looks; this has to be
one of the best parts of the app." So the order changes: before part 1 is built, the visual language is researched (other apps,
Daybook's own pictures, the science of drills a person can picture and repeat under stress) and shown to the owner as pictures.
Every stop becomes a place you can see and a drill you can do with your body, the same way every time. On the program flag: the
owner cares whether it works, not about legal risk. The app still names no program's founder; the ideas are credited to the
research behind them.

### The look: the trail (mockups in docs/keeps-review, November 3, 2026)

Three research passes (other apps, Daybook's own pictures, the science of drills) agreed on one shape. No quit app shows what is
happening inside a craving; they count days and offer a panic button, so this is where Daybook can be the best. A fixed routine
holds under pressure (sport routines, g = .70 under pressure, Rupprecht 2021; the content mattered less than having a fixed order),
an if-then plan resists derailing (d = .77), and picturing the steps beats picturing the outcome (Pham and Taylor 1999).

- _One world, the same everywhere._ The slide becomes **the trail**: one night landscape that runs downhill, with five places on
  it, each an object you can see with your eyes closed. Drift is a post of four lights with one low (hungry, angry, lonely, tired).
  Spark is a spark landing in dry grass. Preview is a frame that glows too bright. Case is a door with a knock at it. Steps is a
  stair down to the edge. Every place has a mint side path off the trail: the exit. The flame is the "you are here" dot.
  The same trail is the lessons' picture, SOS, the notes, the kit and the evidence chart, so it is learned once.
- _One drill per place, the same every time:_ a line said once, and one thing done with the body. Drift: "I am running low";
  find the low light and fill it. Spark: "That is a cue, not a need"; stand up, walk out, leave the phone. Preview: "That is the
  preview; it promises more"; slide your own picture over it, one long breath out. Case: "Not today"; hold to close the door,
  then turn the key. Steps: "This is a step; I can step off"; take the side path for ten minutes. If it surges again, go to
  the place it has reached; nothing is relearned mid-urge.
- _Screens_ (docs/keeps-review/2-screens.png): Where is it now? (touch the place), At the door (next it will say, your calm-day
  answer, hold to close, turn the key), Change the picture (slide your scene over the glow, the wave past its top), and a note on the lock
  screen whose buttons do the move.
- _Motion_ (for the build): the flame walks the trail to the place touched; the door's light narrows as the hold fills, then a
  soft heavy haptic as it shuts; the glow blurs and slides away under the person's picture; the light in Drift brightens when
  filled. Reduce Motion shows each end state. Night colors in either theme.
- _Avoid_ (from the research): brains, shields, rank badges, a wave that only says "it passes", red or broken motion at Case and
  Steps, any picture of the act, and arguing with the thought.

### The owner's changes to the trail (November 3, 2026)

The owner liked the look ("excellent, keep going, you are on the right track") and changed three things:

- _No reaching out in the drill._ "For me I do not want it to have reaching out as part of it." The trail asks nothing of another
  person: Case is now close the door, then turn the key (your own reason, in your words). The safe person stays where it already is
  in the app, but no move, note button or screen of the trail sends or suggests a message.
- _The exits lead somewhere._ The first picture felt unfinished ("I only see a couple dots"). Now every exit is a solid mint path
  down to a valley path, and the valley leads home: a small house with a lit window, trees and fireflies. Stepping off ends at Home
  (screen 7): "You stepped off at Preview. Two hours and forty minutes held today", with Done, and "It is back" to start again.
- _It fits the time you have._ Each drill comes in three lengths, chosen once on Where is it now? (10 seconds, 2 minutes, 10 or
  more) and remembered:

| Place   | 10 seconds                    | 2 minutes                                                    | 10 or more                                                 |
| ------- | ----------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| Drift   | Name the low light            | Fill it the fast way (water, food, rest)                     | Fill it properly (a meal, a shower, a nap)                 |
| Spark   | Stand up                      | Walk out of the room; the phone stays                        | Change the place: go outside with somewhere to go          |
| Preview | Say it, one long breath out   | Slide your picture over the glow; ride the wave past its top | Play your picture forward: the next hour, tomorrow morning |
| Case    | "Not today": close the door   | Read its next line and your answer; turn the key             | Write its case and your answer into the kit                |
| Steps   | Put the phone face down, away | Take the side path, one planned thing                        | The side path for ten minutes, with a timer                |

Screens: docs/keeps-review/1-trail.png (the world), 2-screens.png (Where is it now with the time, Drift's four lights, Spark's
walk out, Preview's picture), 3-screens.png (Case's door and key, Steps' side path with the timer, Home, the lock-screen note,
whose buttons are now Not today, Show me where I am, Not before, and Leave me be today).

### Part 1, built on `keeps-coming` (November 3, 2026; on main)

- Core `trail.ts`: the five places, each drill in three lengths, Drift's four lights and how to fill each, the lines the
  permission voice may say next with an answer, the person's own picture (Play it forward), key (note, reason, or who
  they are becoming) and side path (their urge plan), and the stretch kept in the SOS memory on the device, carried over
  hours and days and ended by half a day of quiet. Reaching home saves an urge ridden out, like SOS.
- The app: `app/trail.tsx` and `components/trail-art.tsx`. Where is it now (the map; the person's own flame walks to the
  place touched; the length chosen once and remembered), the five places with their pictures (the lights fill, the flame
  walks out the door, the picture slides over the glow while the wave passes, the door is held shut and the key turns, the
  flame takes the side path), and Home. Opened from SOS, More, "The trail".
- The notes: two at a time, an hour apart, never at night (10 PM to 5 AM), no more than five a day, resting after a slip,
  with the buttons Not today (opens the door), Show me where I am, Not for an hour, and Leave me be today. Two unanswered
  are the last until the app is opened. The privacy page says what the trail keeps on the phone.
- Not yet: the person's own lines and answers (the kit, part 2), the lessons (part 3), credit and the rewind (part 4), a
  way in from Today, and holding other reminders while a stretch is open.

### Open questions for the owner

- Locking the phone: Guided Access is free and the person turns it on; a real web block needs Apple's Family Controls permission.
  Worth applying for?
- Meetings in the Case stop: a neutral list (SMART, 12-step, and the Church's Addiction Recovery Program for those who said faith
  plays a part), linking to each group's own schedule, or leave them out.
- The person's name in "say it once": ask for a first name in setup (stays on the phone), or use "you".
- The five stops' names: Drift, Spark, Preview, Case, Steps.
  Kept by the owner (November 3, 2026), after being told they are a compilation of proven programs (FASTER, BLAST, Carnes's
  ritual chain, the therapy model's permission-giving thoughts) with names of our own. Each place shows what it means in plain
  words on the map, and the thought heard there on its screen, because the pictures alone did not say where a person was.
- The places teach in beats, like a lesson, without the lessons' campfire or flip card (the owner, November 3, 2026: "it got
  my attention, and then it did nothing with it"): the thought it whispers, what it really is, then the line to say once and
  the move. At 2 minutes the move is a real two minutes: how strong it is, eight cues of fifteen seconds that go on by
  themselves while the place's picture acts them out and the wave rises and falls, then how strong it is now, said back
  ("From strong to a little. That was you."; if not lower, "Two more minutes"). Basis: a picture held in the mind's eye
  crowds out a craving's picture (elaborated intrusion theory; Skorka-Brown 2015). Steps' thought is the one a person who
  knows the habit has: "I know where this is going, and I am going anyway", and its picture shows a way off every stair.
- The 2 minutes work on what the person writes (the owner, November 4, 2026: "have me write down what I'm thinking"; "it's
  in the right direction, but … not good enough"). After how strong it is, two short questions, each skippable: "What is it
  pushing you to do?" and "What is it showing you?" The cues say those words back and work on them (naming a craving in
  words takes some of its pull: affect labeling, Lieberman 2007). Cue 7 is a mirror, by the owner's choice over a warning
  about escape theory: the front camera shows their face, nothing recorded, "Is this who you want to be?", and the last cue
  answers with hope. Very strong opens SOS first, with "Walk it here instead"; still strong after walks it through again,
  SOS under it. Tired in the day is not sent to bed, and no cue asks a person to put away the phone the guide is on. What is
  written stays on the screen only; saving it to the log for the pattern pages is a later choice (high effort).

## The trail, fifth design: Walk it through, then Look back (the owner, November 4, 2026; Walk it through built on `keeps-coming`, on main)

The ask: "I want it to actually teach, walk me through the steps, the science, what's going on … interactive, challenge me to
write and think and explain"; a blend of a faith-based attack analysis (God, the attack has a pattern and science behind it,
you are not evil) and a calm coach's "this is not overwhelming, notice it and handle it"; "both" during and after; "a mix"
of taps and writing, the way a therapist would talk someone through it. Research: side-session notes trail-research-programs,
-science, -therapists (four agents). The best evidence: ACT for porn (Crosby and Twohig 2016: 93% less viewing, nearly all
participants Latter-day Saints), DBT chain analysis (Rizvi), urge surfing, defusion, implementation intentions, and MI
scaling questions.

Rules that came out of it: never ask what does not vary (the act is always the same; ask the line, the body, the feeling
underneath, the place, the time); tap first, write at two moments; say their words back, then add one fact; every brain
fact ends with what changes it (biology alone raises hopelessness); no "15 minutes" promise, show their own numbers; day
and night versions of every action; no war or chemistry pseudo-science; faith lines only with faith on, in their voice.

**Walk it through (during, about four minutes).** The map becomes a result, not a question: the person never has to know
which place they are at.

1. Nothing has gone wrong: urges come back, this one has a pattern, notice it and handle it. (Faith: an urge is not a sin.)
2. How strong, 0 to 10. 8 and up: SOS first. Then "Why a 6, and not a 9?" (what is already holding it down), said back.
3. Notice it: where in the body, what it is like, "What is so bad about that?"; then the alarm, and how alarms unlearn.
4. The line: "What is it telling you?" (just once, I deserve it, nobody will know, I already blew it, I cannot focus until
   I do, too tired to fight, own words); the true answer to that line; "I am having the thought that …"; then they write
   their own answer.
5. Underneath: what it is trying to fix (bored, lonely, stressed, tired, angry, sad, just habit); the fact for that need and
   the move for it, by the time of day.
6. "Where are you with it?" (just noticed, picturing it, arguing with it, already reaching): the flame lands on the place,
   and the map shows how far from the edge.
7. Ride it: two minutes of room, guided with their own words, while the place's picture acts.
8. Explain it back: one line in their words, then the chain built from their taps.
9. How strong now; down is "That was you", still loud walks it through again from "What brought it back?"
10. It may come back: when, and "then I will …", saved. An urge ridden out feeds the flame.

**Look back (after the trail, or after a slip; the LBA idea).** No verdict; where it started on the trail; why today; the
first small yes and what they told themselves; after a slip, what it gave them for a minute; the chain said back; where to
cut it next time, and the if-then in their words, saved to the log and the plan. Ends on hope; nothing earned is lost.

**It takes the place of Planning a slip (the owner, November 4, 2026: "Planning a slip just doesn't work that well so we're
switching to this; you can pull the best parts from planning a slip into this").** The owner also kept the trail: "the issue is in
delivery". So the trail now opens on the walk, and "I know where I am" opens the map as before. Today's second button, the
check-in's door, SOS's More and a lesson's link now say Walk it through and open the trail. Kept from Planning a slip: its
permission thoughts and their research (now the lines, each with a true answer and a fact), the need underneath with Daybook's
own moves and "Held 3 of 4 times" tags, the person's own reasons ("why a 6, not a 9?"), the body words, and the plan: a walk
is saved as a talk-through (p.tt, so it syncs) with a change plan, so Today's "Your plan" and the next morning's "Did your plan
hold?" work as they did. What only a walk keeps is `wk` (strength before and after, the line, their answer, their explanation,
the need, the place), checked by `normWalk`. Left out on my judgment: the eyes-open go-ahead and decide-later paths (they
plan around a slip rather than through the urge); old talk-throughs still open at /talk, so nothing earned or written is lost.

**Built (core `walk.ts`, test/walk.test.ts; app `components/walk.tsx`):** all ten parts, faith lines only for people of faith,
SOS first at 8 and up, never bed by day, nothing that reaches out to anyone, the two minutes saying back the line and the
person's answer at every place. Checked on the web end to end, and on a release build on the simulator.

**Steps (Opus effort):** the script and its tests (medium, done); the screens (medium, done); the walk saved as a plan with the
morning look back (high, done); Look back after a slip, linked from Already happened, writing the chain and the next if-then
(high, next); the owner's look on the simulator before merging.

## Haptics: the breath by touch, and the moments still missing one (the owner, November 2, 2026; built on `haptics`, on main)

The ask: make the phone guide the breath by touch, so a person could follow it with eyes closed, then find where else a haptic
would make a moment feel finished. Effort: medium (screens and small rules; nothing touches what a person earned).

**What the research supports.** Slow breathing near six breaths a minute calms the body well (mostly studied with a picture or a
sound as the pacer). Pacing it by touch is promising but early: the Stanford PIV studies found a pacer with a plain, strong
breath out helped under stress (a small effect, d = .33), and Apple Watch Breathe guides with taps. No app publishes its exact
pattern, so the spacing below is our own design. It is offered as a way to breathe with eyes closed, never as a treatment.

**The pattern** (core `breath-touch.ts`). A breath in: a run of taps that come a little closer and a little firmer as the lungs
fill (calm's 4 seconds: six taps, soft to firm, gaps 770 down to 560 ms). A hold: still. A breath out: one firm tap so the turn
is plain, then fewer taps, wider apart and softer (calm's 6 seconds: five taps, gaps 950 up to 1,750 ms). The sigh's second
sip keeps rising. Taps are never closer than 250 ms, and each step ends a third of a second before the next one starts, so it
never feels like a buzz. `useBreathTouch` (lib/breath) plans each round from the real clock the shape uses, so they stay together.

**Where it plays:** the Breathe tool (every pattern, for its whole time), the SOS sun's three breaths (in place of the one
tap a breath), and setup's thirty seconds of breathing. Not on the 10-minute pause's beat: that is a wait, often with the phone
put down, and ten minutes of taps would be a buzz in the pocket.

**The phone's own setting wins.** iOS gives no haptics when System Haptics is off. On Android every buzz now goes through the
system's haptic feedback (`performAndroidHapticsAsync`) instead of the vibrator, so it stays silent when touch feedback is off
and feels like the phone's own clicks. Nothing plays on the web. There is no separate switch in the app: the phone's switch is it.

**The rest of the app, mapped.** Almost every moment already has one: lesson answers, a lesson's end, the flame leveling up
(celebrate), Rekindle's hold, saving a log, the setup picks, the sliders, the day and time wheels, each SOS tool's end. Built:
a faint tick on the day stepper (Settings, Mode), like a wheel passing a day. Left alone on purpose: What is new (a page to read;
a buzz on arrival would be noise), navigation, links and sheets opening (Apple's own advice: haptics for results, not for every
tap).

**Checked:** typecheck, tests (core `breath-touch.test.ts`), and the screens on the iOS simulator. The simulator cannot vibrate,
so the feel itself (strength, spacing, Android) is checked only in the code until the owner feels it on a phone in TestFlight.

## Every switch in Change shows on Your day (the owner, November 2, 2026; merged November 2, 2026, after the simulator look)

The owner: "it asks if i want calm move on or off but when i switch it nothing happens", and for the journal: "it should be a toggle
then it would be a box on the home screen i could press". Calm move and Reached out were parts of the routine (daily wins) with no stop,
so their switches changed only the count behind the scenes.

**High, done:** Journal is a part of the routine (`ROUTINE` in core.js, off at first; the golden fixtures' normalized routine gained
`journal: false` by hand, the one intended change). It is never a daily win, so no ring, points or level change (tested). `stopTiles`
adds the any-time stops after the lesson: Calm move (done by a calm move today), Reached out (`reachMark` marks today, the same
reach the wins count, one way, since earned stays earned), Journal (done with an entry today; `stopTiles` takes the journal as a fifth argument). They say "Any time", are
never the big card, a done one stays when switched off, and on the night of a slip only done ones stay. Tests: `routine-stops.test.ts`.

**Medium, done:** in `your-day.tsx`, Calm move opens Learn on the tools, Reach out marks today with a tap (`reachMark`; done, it
says Reached out and stays), Journal opens the journal, and `snap.journal` is passed to `stopTiles`. Journal has the heart icon. The
line measures its rows again when its stops change (on the web a row that only moves did not report its new place). The Change sheet
and Settings list Journal from `ROUTINE` with no change. Merged once the owner had seen it on the simulator.

**Then (the owner, November 2, 2026):** "remove calm move, that's part of SOS, and the journal should take them right into the emotion
picker". Calm move is no longer a switch (`ROUTINE_SHOWN` in day.ts, used by Change and Settings) or a stop; it still counts as a daily
win when done, so nothing earned moves, and an old choice about it is left in place and not counted as a change. The Journal stop opens
`/journal?new=1`, the four colors of a new entry.

## Ideas and feedback, straight to the owner's inbox (the owner, November 2, 2026; merged November 2, 2026 on the owner's word)

The owner asked for an app feedback page at the top left, inviting any idea or change, sent straight to their email, and
how to see the reviews the app already gets.

**What was already there:** a feedback sheet (`app/feedback.tsx`), reached only from More and one link in setup. It sends
to the pulse function, which keeps each note 180 days; the owner reads them on Stats. Nothing reached an inbox.
`SUPPORT_EMAIL` was already the owner's address.

**Decided (the owner chose every recommendation):**

- Delivery by an SNS email topic, not SES. SES would have to send "from" a gmail.com address through Amazon, which Gmail
  treats as spoofed; SNS sends from AWS's own address. About $0 (the first 1,000 emails a month are free). The topic, the
  owner's email on it and `sns:Publish` for the pulse role are in `infra/bootstrap`; the function gets the topic's ARN
  from `infra/app`. The pulse function (not sync) carries it, since it already is the open feedback door with a role that
  cannot reach anyone's log. Helps the person (their idea is read and acted on); helps Daybook (ideas and goodwill, and
  people who feel heard rate and tip).
- At most 30 emails a day (`DAILY_MAIL`); past that a note is still kept and shows on Stats. The email holds only the words,
  the reply address if typed, the platform and the app version.
- The page, like a lesson (the owner's second ask, the same day): a full-screen page on the warm sun sky, the box near the
  top, and the person's own flame below it saying the invitation in a bubble ("the person who made me" will do their very
  best), leaping when the note is sent; an optional email to hear back; Send low.
- An Ideas pill at the top left of Today's sky, in the same glass as Support at the top right, always shown.
- No weekly review digest for now. Reviews are read in App Store Connect, Apps, Daybook, Ratings and Reviews (or the App
  Store Connect app), and answered with Reply there.

**Steps:** the API and tests (high, done); bootstrap topic and permission (high, done; applied by the owner's sign-in);
the sheet's words and the Ideas button (medium); the privacy page, testers page and README (low, done); a test note end
to end after the owner confirms the subscription.

## What's new after an update (the owner, November 2, 2026; merged November 2, 2026 on the owner's word, after the simulator look)

The owner: "when people update we need a what's new one page visual that briefly tells them what was added", and it shows
only once, only to people updating, and then never again.

**The rules (core `whats-new.ts`, checked by test/whats-new.test.ts):** the last version seen is kept on the device
(`daybook.seenVersion`, never synced, never in a backup). After an update it opens once, on an open where nothing else comes
first, in the first seconds of that open, with Today in front. It is kept as seen the moment it opens. A new install and
anyone before or during setup get the version kept as seen, so they never see it. Someone with a log and no version kept
updated from 1.3.0. It waits for a later open in the 3 hours after an SOS, for the rest of a day with a slip, on the day
the person came back, and while a page, a sheet, a celebration, Welcome back or graduation is up. Several versions
skipped: only what is new since the last one seen, newest first, three at most. A build with no entry shows nothing.
The day-feel question does not come on the same open.

**The words (1.3.1), by the owner's correction:** the first page speaks to people coming from 1.2.1, the version live
in the store, so it leads with what 1.3.0 changed: the redesigned home page, the new charts and the glass tab bar
("that's the main stuff i wanna say"). Today, built around your flame. New charts on Pattern. A glass bar at the bottom
(iPhone only: Android and the web draw their own bar, so there the Sunday review that reads your week takes its place).
Your plan for next time, in your words, stands next in line. Left out on purpose: the new setup (people updating already did
it) and the Obsidian journal (not marketed, by the owner's word above).

**The page (`app/whats-new.tsx`):** the person's own flame, big, says "I learned three new things." in its bubble and
leaps once; the three things rise in under it one by one, each with a small drawing of its part (the week's bars, the
person's sentence, the turning wheel); Continue at the bottom, and the X. No Not now.

**The release step:** docs/launch.md, step 5, now says to write the entry for the build's exact version first.

Pictures: `docs/whats-new/web-light.jpg` (web, light, where the Sunday review stands in for the glass bar), `docs/whats-new/iphone.png` (a release build on the Daybook Craft
simulator, after setting the version seen back to 1.3.0).

**Steps (Opus effort):** rules and tests (medium, done), the page (medium, done), the release step (low, done), the web and
simulator look (done). Merged once the owner had seen it. The entry is numbered 1.3.1: if the next build is another number,
the entry is renamed with it. Check main again before merging, in case Today or the lessons land first and earn a place.

## The end of a lesson: a real celebration, then the path (the owner, November 2, 2026; planned, not built)

The owner: "instead of forcing them into the next lesson after they finish have a big celebration genuinely make it really nice and satisfying (research how duolingo does this and use them heavily for inspiration) haptics, visuals movement etc... then it should drop them in the lessons screen and move them to the next lesson and they can press start if they'd like exactly like duoling". The research is in the side-session notes folder (lesson-finish-research.md). No source gave Duolingo's exact timings, sounds or haptics, so the timings below are a starting point to tune on a phone.

**What Duolingo does:** "Lesson complete!" with three stat cards that pop in one after another while their numbers count up, a burst, and a full-width Continue at the bottom. On the first lesson of the day the streak screen follows: a full-screen flame and a counter ticking up. Then the path, with the finished node turned gold and the next one bobbing with a Start bubble; a tap opens a small card with Start. Its sound team treats sound, haptics and motion as one instrument played together. Duolingo also chains daily goal, league and chest screens, which people find tiring; Daybook leaves that out.

**The sequence for Daybook** (about 6 seconds if watched; any tap moves on; nothing moves on by itself):

1. The last card fades out over a warm sky, with one light haptic.
2. The flame alone, big and centered, breathes in and glows, with a soft chime: "Lesson done." and one line in the flame's voice about who the person is becoming.
3. The lessons-this-week ring sweeps to its new fill, one tick haptic for each part, a fuller one and a bloom if it closes; the points roll up. A new level is the one long, rare moment: the flame grows into its next form.
4. One small rise of embers (no confetti rain). A badge, if one was earned, slides up as one card.
5. Continue fades in, full width, at the bottom.
6. Continue lands on Learn with the path already at the next lesson: the finished lesson fills in with a small pop and a light haptic, the next one breathes, and a Start bubble shows. A tap on it opens its card with Start. Leaving is fine.

**Guardrails:** Reduce Motion gets fades only; no sound on a silent phone; a quieter version on the day of a slip; no "come back tomorrow" pressure, no streak-loss words, no tip or account ask in this flow, no random prizes. It reuses the celebration host, the week ring, points and levels.

**Steps** (effort): 1. Map the lesson's finish, the celebration host and the Learn path today (low, a subagent). 2. The celebration screen with motion, haptics and sound (high: it is the peak of the app's daily loop). 3. Landing on Learn at the next lesson, the fill and the Start bubble (high). 4. Check on the iPhone simulator at real speed, Reduce Motion and the short iPhone, and show the owner a release build (medium).

## My plan, rebuilt from the ground up (the owner, November 2, 2026; merged November 2, 2026, once the owner had seen it on the simulator)

The owner: "our goals and plan screen i don't like i think it needs a whole session and alot of thought to make it better use the rest of the app (onboarding, lessons, journal, how we feel) as inspiration". They like gradients, color and rich themes.

**The purpose.** My plan is the page a person reads on a hard night, and it helps them not slip; on a calm day it is where they rehearse and change it. It also says who they are becoming, so every visit grows that identity. Today it reads like a settings list: four tabs (Why, Plans, Lists, Learned), the same heading-and-white-card on every part, twelve if-then lines given equal weight, and the flame nowhere on it.

**What the research supports** (full notes in the side-session notes folder, plan-research-science.md and plan-research-design.md):

- If-then plans work (Gollwitzer and Sheeran 2006, d = .65 over 94 tests), less strongly for stopping a habit than starting one (Adriaanse 2011). They work because the cue is specific and the plan lives in memory, so the page's real job is rehearsal on calm days and a short read on hard ones.
- Craving narrows attention: in a hot moment show one or two lines, not twelve. Pick them by the hour (the person's hard hours), keep the rest one tap away. That fewer lines work better is reasoning, not a measured result.
- Identity in "I am" form, backed by one true line from the person's own log (identity grows from acts; "I do not" beats "I cannot").
- The person's own reasons, shown big, with their own words; generic reasons do less.
- A short, calm slip plan that ends in action and kindness is what fights the "I blew it" spiral (Marlatt's abstinence violation effect).
- From How We Feel, Headspace and Duolingo: one sentence huge on a living color field; the mascot holds the page; one color per meaning; tap the sentence to change it, in a sheet of the same color; nothing scored or counted down. Quit-porn apps keep their "why" pages as plain lists, so a beautiful one is open ground.

**Three directions** (mockups from the real flame, not the app yet):

- **A. One sky, read like a letter** (`docs/plan-review/a-one-sky.png`). One page on a sky that follows the clock and warms from night to dawn as you scroll, like a lesson. The flame stands big at the top with who you are becoming and one proof line from the log; under it, the two lines for this hour ("Tonight, 10 PM to 1 AM"), then All my lines. Below: Why I am doing this (reasons in big type, the note in the flame's cream bubble with the voice note), If I slip, my safe person, the words that steady me, calm moves and the wind-down, and at the end Getting ready (the safety net and next small steps). No tabs, no cards; tap a sentence and it opens in a sheet.
- **B. Colored chapters** (`docs/plan-review/b-colored-chapters.png`). A night hero with the flame and the becoming line, then each part as a chapter in its own color (When it hits ember and biggest, Why gold, If I slip sea green, My people rose), each showing its best line; tap one and it opens full screen in its color. The most color, but it is a stack of gradient cards, which "The look" warns against, and the flame shrinks to a corner.
- **C. Read it like a lesson** (`docs/plan-review/c-read-like-a-lesson.png`). My plan opens as a short deck of full-screen cards on the lesson sky, one thought each, with the flame gliding card to card; "Change my plan" opens an edit page. Best for the hot moment, but the deck is the lesson's pattern again (sameness) and editing lives on a second, plainer page.

**Recommendation: A**, with B's colors: each part keeps its own color on the sky (If in sun, then in mint, slip numbers in sun, people on the rose of the dawn) and its sheet takes that color. It is one page that is both the hard-night read and the place to change things, the flame is the biggest thing on it, and a sky that turns to dawn as you read is a picture of the point of the page. By day the sky is Today's day sky and the label names the next hard hours; with no hard hours known yet it shows the first two lines.

**Questions for the owner** (each with a recommendation):

1. Which direction? Recommended: A.
2. What I learned (finished lessons' takeaways and the checkpoint writing): move it to Learn, where it is made? Recommended: yes; old links that open it go there.
3. Calm moves, the wind-down and the words that steady me: fold each into the part it serves on the one page, instead of a Lists tab? Recommended: yes.
4. My own check-in answers (removing an answer you added): move to Settings? Recommended: yes; it is upkeep, not the plan.

**The owner's pick (November 2, 2026):** first "oh i like b but i want them to read it like a lesson", then "i actualy want just b it should be colored chapters". So My plan is B alone: a night top with the big flame and who I am becoming, then the chapters, each in its own color (When it hits, Why, If I slip, My people, Getting ready), each showing its best line. When it hits shows tonight's two lines (core `planTonight`, shared with Today). A chapter opens full screen in its color, with every line big; tap a line to change it. Read my plan (the lesson-style reading) was built and then taken out on that word.

- The three smaller questions had no answer, so I took the recommendations: What I learned moves to Learn, the lists go into the chapter they serve (calm moves and the wind-down in When it hits, the words that steady me in Why), and my own check-in answers move to Settings. Each is easy to undo.

**Built and merged (November 2, 2026):**

- `app/plan/index.tsx`: the flame's own sky (`FlameSky`, the person's level) with who I am becoming and one true line from the log; then the chapters in their colors (`lib/plan-look.ts`): When it hits with tonight's two lines and the hard hours, Why and If I slip side by side, My people, Getting ready.
- `app/plan/[part].tsx`: a chapter opened, the page in its color with the cards as a soft glass of it. The editors are the ones that worked before (if-then lines, reasons, the slip steps, the safe person, the lists, the checklists).
- Core `planTonight` is shared with Today. Today merged first, so this branch keeps main's copy; both `test/plan.test.ts` and `test/today-below.test.ts` pass on it. What I learned is `app/learned.tsx`, reached from Learn; my own check-in answers are in Settings. Every old link (`pane`, `sub`, `to`, `fresh`, `add`, `book`, `help/playbook`) lands in the right place.
- Checked on the web, light and dark, and in a release build on the iPhone 17 Pro simulator: `docs/plan-review/iphone-my-plan.png`.

**Data:** nothing in the settings changes shape. `plan` stays a list of `{ when, then }`, and `reasons`, `becoming`, `why`, `goal`, `loop`, `rule`, `note`, `slipPlan`, `safety`, `help`, `menu`, `wind` and `words` stay as they are, so no `normSettings` change. The "lines for tonight" pick should be one core function shared with Today, which shows the same two lines.

**Steps once the owner picks** (effort):

1. Core: the lines-for-now pick and the proof line, with tests (medium).
2. The page: sky, flame, becoming, tonight's lines, the parts in order, sheets to change each part (medium).
3. Moves: Learned to Learn and own answers to Settings, with every old link (`pane`, `sub`, `to`, `fresh`, `add`) still landing in the right place (medium).
4. Check on the web and the iOS simulator in light, dark, by day and night, Reduce Motion and large text; craft checklist on pictures; a release build for the owner (medium).

## Today under Your day (the owner, November 2, 2026; built on `claude/today-below`, on main)

The owner: the top of Today is fine, and what goes under it must be really useful, not extra space. After rounds of mockups (on
`claude/gifted-chaum-b1e538`, docs/today-review there), the owner picked all three of these, then the Tonight look "hours inside the
arc" with the plan in bubbles, and asked that it say hard hours. What is built:

- **Today so far:** each entry logged today, with a shape like a badge (mint scallop and a wave for an urge ridden out). It opens the
  entry. "1 logged today" left the quiet line under Your day, since this shows it.
- **Tonight** (`components/tonight-card.tsx`): a dusk card that warms to an ember, a night card in both themes. The hard hours sit
  inside a small arc of the evening (6 PM to 2 AM), gold with a glow, a dot for now, "Hard hours · in an hour" or "· now" over them.
  Under it the two lines of the urge plan that fit tonight (core `planTonight`: the bed or late line when the hours are late, then the
  trigger that comes most, slips counting three times) in the lessons' cream bubbles. At the bottom, "Make a plan for tonight" (Talk it
  through, ready for tonight) from two hours before while there is none, otherwise "Your whole plan". Before the hard hours are known,
  the same dusk with a moon and "If it gets hard tonight"; with no plan, one bubble to make one. The hard-hours line under the lesson
  (`risk-card.tsx`) is gone; this card says it.
- **Who you are becoming:** the sentence from setup, big in the flame's gold, and under it one true line from the log (core
  `rodeProof`: "You rode out an urge Tuesday at 9:30 PM. 8 times now."). Without a sentence, "Write it in one sentence", into My plan.

Earns and grows: nothing here is locked or asks for anything; it makes the free side feel generous and makes Today worth opening in
the evening. My plan itself is being redesigned in its own session; it may use `planTonight` too. Picture:
docs/today-review/today-built.png. Light theme checked. Merged November 2, 2026, once the owner had seen it on the simulator.

## The Sunday review fits the week (the owner, November 2, 2026; merged November 2, 2026, once the owner had seen it on the simulator)

The owner: a week with slips on 4 of 5 days got "one missed day barely matters", so it said the same thing every week and did not push them to do better. **The bug:** `storyTeach('days')` gave the "missing a single day" line (Lally) to any week with a slip, and nothing else on the review changed with the shape of the week. The slips screen also always said "how one slip stays one slip". Now covered by `test/sunday-read.test.ts`, "never says one missed day barely matters on a week with a slip on 4 of 5 days".

**What it said before, for every week:** the seven days showed the days with no slip (or the days logged, when none), the days, and the longest stretch inside the week. The science under it was the 66 days line on a clean week and "One missed day barely matters" on every other week. The slips screen always said "one slip stays one slip". Only the long view's trend line changed with the week (best, up, same, or "A harder week, and ... Hard weeks are part of every climb"). The longer card changed with the hardest pattern. There was no step: the goal page offered goals from "What to change", in the same order every time.

**Now (core `sunday-read.ts`, `weekRead`):** each week is read as one kind, and the seven days screen says it in plain numbers, with what held under it. The science line fits the kind. A new last screen, "Next week", gives one step from the person's own pattern, with one tap to keep it as the week's if-then plan (it then shows on Today and in SOS, and the done page has them say it once). The goals that fit the step come first on the goal page.

| The week                                           | The line                                      | What held (the quiet line under it)                                                                                                                       | Science on the days screen                                                                                                                               |
| -------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Clean                                              | Not one slip all week.                        | You rode out 3 urges to get here. / Last week had 2 days with a slip. / This is what free looks like, one day at a time.                                  | 66 days (Lally)                                                                                                                                          |
| Quiet (no slips, almost nothing logged)            | No slips logged, and not much else.           | 2 of 7 days have anything in the log.                                                                                                                     | 66 days; the longer card is "Why looking back works", not "clean"                                                                                        |
| First slip after 7 days or more (1 or 2 slip days) | 1 of 7 days had a slip, the first in 23 days. | Those 23 days happened, and nothing takes them back. (The in-week "longest stretch" is hidden here, since it would undersell the run.)                    | One missed day barely matters (Lally)                                                                                                                    |
| One slip                                           | 1 of 7 days had a slip. The other 6 did not.  | One slip is one event, not the week. / You rode out 5 urges too.                                                                                          | One missed day barely matters (Lally)                                                                                                                    |
| A few (under half the days)                        | 3 of 7 days had a slip, and 4 did not.        | Down from 5 last week. That is the direction. / Up from 1 last week. Next week gets one clear change.                                                     | Slips gather around a few hours and feelings; a plan for those changes the next week (Larimer)                                                           |
| Most (half or more)                                | 4 of 5 days had a slip. A hard week.          | You rode out 1 urge and logged every slip honestly. Next week can be different. / Still fewer than last week's 7. Keep going.                             | Those whose confidence dropped after a slip slipped again sooner. A hard week is a reason to change one thing, not to stop believing you can. (Kirchner) |
| Every day                                          | Every day this week had a slip.               | And you rode out 1 urge. That skill is real, and next week can be different. / You opened Daybook and told the truth anyway. That is where change starts. | the same as most                                                                                                                                         |
| A first week                                       | (by its slips, as above)                      | Your first week, and it is clean. / Your first week, logged honestly. Now you can see the pattern, and that is where change starts.                       | by its slips                                                                                                                                             |

On most and every day, the slips screen says: "After a slip, “I already blew it” is the thought that brings the next one. Seeing each slip as one event, not a verdict, is how a run of them stops."

**The step ("Next week"):** titled "Keep what worked" on a clean week, "One thing to change" on most and every day, and "One thing for next week" otherwise. When: the hard hours, if half or more of this week's slips fell in them; else what set the slips off (half or more); else the weekend; else "an urge hits". Then: the phone in another room on late nights with slips while the phone was mostly in reach; else the tool that worked (twice or more, or every time); for loneliness, the safe person by name; else the move that fits; else breathing. Under it, what the log saw, in numbers. Examples: "When it gets to 10 PM, open SOS and start Breathe." with "All 4 slips this week came between 10 PM and midnight." and "Breathe worked the time you used it." / "When you feel stressed, open SOS and start Breathe." / "When you feel lonely or low, text Sam." / "When the weekend comes, plan your day the night before." / on a quiet week, "Check in each night, even on a quiet day."

**Hope and honesty, checked against CLAUDE.md:** a hard week is named, never waved off, and never called a failure or a reset (a test checks every line for "fail", "reset", "blew", "start over"). Nothing that was earned is shown as lost; the long stretch before a slip is named as kept. The push is one step, not guilt. No case broke the rules, so there was nothing to push back on. One choice made for the owner: the step is a new screen at the end, which makes the review one screen longer. It could instead sit on the goal page; the new screen was chosen because the push should be seen before the person picks a goal, and "One thing to know" then "One thing to change" read as a pair.

**Does it help Daybook:** a review that sees the person's real week is a reason to keep coming back on Sundays, and a plan kept from it brings them back to SOS during the week. Nothing is locked.

Pictures (web, made-up logs): `docs/weekly-review/hard-week-and-long-stretch.png` (4 of 5 days, its step, and the first slip in 23 days), `docs/weekly-review/clean-week.png`, `docs/weekly-review/hard-week-dark.png`, and on the iPhone 17 Pro simulator (a release build, a made-up week with slips on 5 of 7 days): `docs/weekly-review/iphone-hard-week.png`.

**Steps (Opus effort):** week kinds, words and step in core, with tests (medium, done). The seven days screen and the Next week screen (medium, done). Web check, and saving the step as the plan (done: it shows on the done page as "When it gets to 10 PM, I will open SOS and start Breathe."). Simulator check (done). Merge once the owner has seen it, since the words change.

## The journal in Obsidian (the owner, November 1, 2026; merged November 2, 2026 on the owner's word)

The owner has started using Obsidian, synced by iCloud, and will not journal in Daybook unless entries reach it. It helps the person only when they keep a vault, and it costs everyone else nothing: it is off until a folder is picked, it is one row in Settings called Obsidian, on an iPhone only, and it is free with no count. It is not marketed: nothing in the store listing, the site or What's New (the owner, November 1, 2026). It does not help Daybook earn; it keeps the owner writing in the app. The one change everybody gets is changing when a journal entry happened.

**What the owner decided:** one note per entry. They pick the exact folder inside the iCloud vault they built, and notes land directly in it (no `Daybook/` subfolder). The tags on every note start as `daybook` and `journal`, and they can be changed; a change reaches every entry and every note, so they stay the same across all of them. Extra tags per entry are one tap once used, and renaming one renames it everywhere. It syncs both ways (the owner, November 1, 2026): a note written in Obsidian with the tag comes into the journal, and a change on either side reaches the other.

**What this session chose for the sync, for the owner to overrule:** the note needs the first tag on the list (`#daybook`), not any of them, so a vault's other `#journal` notes do not land in a recovery app. Only the picked folder is read, not its subfolders. A note with no feeling comes in under the word "Note", and a tap names one; no feeling is made up. When both sides changed, the entry keeps its words and the file moves aside to `... (edited).md`, which never comes in. A note deleted or moved in Obsidian leaves its entry in the journal and is not written back, because the two look the same to Daybook and moving a note must not delete a journal entry; an entry is deleted from Daybook, and that deletes its note. A note carrying the tag gets one `daybook_id` line, so it is known after a rename or on a new phone. Notes come in when the app opens or comes back, since iOS gives an app no way to hear of them sooner.

**Markdown (the owner, November 1, 2026):** with Obsidian on, an entry reads formatted, the way Obsidian's reading view does: headings, bold, italic, strikethrough, highlight, code, quotes and callouts, lists, tasks that tick, tables, rules, links and tags, with comments hidden. A tap on a line starts writing there, with every mark still showing, faint, and the words taking their look as they are typed. Return carries a list, a task or a quote on, and return on an empty item ends it. Unlike Obsidian's Live Preview, the marks do not hide on other lines while writing: a phone's text box cannot hide them without the caret going wrong. `[[links]]` are colored and do not open anything, and an embedded picture shows only its name. With Obsidian off, nothing changes. Core `markdown.ts`, and a test that showing the words never changes a character of them.

**A warning given to the owner:** the vault on the work Mac is a git repository that syncs through a work GitHub account. A recovery journal must never land there. The folder is picked on the iPhone, in a personal iCloud vault.

**The look:** the page belongs to the journal, so it has the journal's night and the light of the newest entry's feeling. Its one thing is the person's newest entry, shown as the note Obsidian will show, and the tags below change it as they change. A tag is edited where it stands, so no button sits behind the keyboard. The file name, links and tags are real.

**How it works:**

- Core `journal-notes.ts`, tested with a folder in memory: `jnNote`, `jnNotePlan`, `runNotePlan`. A file is named `2026-10-30 0915 k3f9.md`, sorted by time and the same when the words or feeling change; changing when it happened renames it. Frontmatter holds the tags (with `feeling/calm`), the date, the time, the feeling and the id. The body links `[[Calm]]` and `[[2026-10-30]]`, which finds the Daily Note by name.
- Core `journal-notes-in.ts`, tested with a folder in memory: `parseNote`, `pullNotes`, `applyNotePull`. Each round reads only files whose modified time changed, and at most 100 unread files, so a large vault is not pulled down from iCloud in one go. A note too long for an entry stays out rather than come in cut short.
- Words are never lost: a file changed when its entry changed too moves aside to `... (edited).md` before Daybook writes, and is kept rather than deleted. More than five entries gone at once (a log replaced, or everything erased) leaves every note there, and they do not come back in until they change. Frontmatter keys Daybook does not know stay in the file. The native module lists and takes only plain file names ending in `.md`.
- `apps/mobile/modules/note-folder` is a small iOS module: a security-scoped bookmark, because `expo-file-system` picks a folder but loses access when the app closes, and coordinated file calls with a 20 second limit, because iCloud can hold a file. It needs a full binary, not an over-the-air update. On the web, on Android and on an older install the module is absent, and nothing shows. Android can come later if anyone asks.
- `JEntry.tags` rides in the same `journal/<id>` record, and `Settings.jnTags` in the settings record. An empty list means taken off, and a missing one means an older app dropped it, so `mergeRemote` keeps this device's and sends it back.
- **Account:** nothing new on the server. Records are in DynamoDB; S3 only holds the website. But the sync function cleans records with core, so the function must be deployed with this change or it strips tags: merge with `[deploy]`.
- **Changing when it happened:** the time at the top of an entry opens `WhenSheet`, the same sheet as logging an urge, rather than a second picker. No count or award depends on a journal entry's day, so moving one takes nothing away.

**Steps (Opus effort):** core rules and tests (high, done). Native module (high, done). Sheet and journal page (medium, done). The way back: rules, module, app (high, done). Markdown: rules and reading (medium, done). Typing with Markdown on the simulator (medium, done; autocorrect and dictation wait for the iPhone, since the simulator does not autocorrect). Simulator check (medium, done). Merged with `[deploy]` on the owner's word, November 2, 2026. The owner's iPhone test is still to come.

**Not tested until the owner's iPhone:** real iCloud Drive, a real vault, files away in iCloud, Obsidian picking up a new note, a note written on the Mac reaching the phone, autocorrect and dictation while Markdown colors the words. The simulator has no iCloud account in this setup.

## Setup as good as a lesson, and nothing around it (the owner, November 2, 2026; merged once the owner had seen it on the simulator)

**What the owner asked for:** setup should be as good an experience as the lessons: the flame talking and coaching, the constant
movement, the same look. A person who forces their way past it should be blocked from everything until it is done.

**What the owner decided:** the block leaves SOS open (never lock care); setup keeps every page and question, since it is "a really nice
combo of learning and questions", and only the design changes; the flame says "I", sparingly. Work at Opus medium, all of it.

**What the research held up** (two cheap agents, November 2): nothing proves a long setup hurts if every screen answers the person (Finch
and Noom run 30 or more screens; a Finch critique is that later questions never reflect earlier ones). If-then plans have the best evidence
(d = .65 over 94 tests). The account ask belongs after value (Duolingo's sign-up moved later, about 20% more daily users, by their own
account). Apple's guidelines say nothing against a required setup that asks for no login and lets every question be skipped (5.1.1 v and x).

**What was built (medium):**

- The lesson player's frame, progress line, question and answers moved to `components/lesson-parts.tsx`; the lesson and the setup both use
  them. Setup is one sky from night to day across its three acts, one flame that glides from page to page, a dash for each act at the top.
- The flame talks: what the small line under a question used to say is now its bubble, in its own voice (core `obSay`), and it answers
  every one-tap pick (core `obReply`: aim, years, faith, tried). Picks on those pages no longer move on by themselves, so the answer can be
  read; the five self-check statements still do.
- Answers are the lesson's paper, green when picked. The hours are the violet card; the kind word after the self-check, the slip page and
  the finish are the sun. The finish uses the same flame, at its biggest.
- Before setup there are no tabs: the page before setup is the setup's night sky with the flame, Keep going (or Start setup), sign in, a
  backup, and SOS. Any other page goes back to it (`SetupGate`). SOS, its tools, Talk it through, Rekindle, good night, signing in, the
  privacy page and feedback stay open; closing SOS brings setup back.
- Fixed on the way: Rekindle's own-trigger save made a person look set up before setup; the setup lost its place after a back gesture.

**After the owner's first look (November 2):** setup suggests the tracking week to everyone except "Take back my nights" (which still
starts with nights); "Quit, starting tomorrow" stays one tap away, and how days count is unchanged (gentle, or step down when it is daily).
The screens-off time and the check-in time are set on Rekindle's hour, minute and AM/PM wheels (`ClockWheels` in `components/when.tsx`),
in five-minute steps, with no 24-hour typing. To share the wheels, `claude/rekindle-plan-when` is merged into this branch, so merging
this branch to main brought Rekindle's Next time page and day and time control with it. Both went to main together once the owner had
seen both, after two fixes from the owner's look at the control: the days run in calendar order with today at the right end (core
`whenDays`), and on the web a wheel turned by a quick pick lands on the right row.

**Not done:** the account and reminder pages show only on a phone (not checked on the web).

**The rest of the app against the lesson look (an audit of every main screen, light and dark, November 2).** Nothing small was worth
changing in this work: the small items the audit raised were either by design (the review's "tap the right side" line explains something
the page cannot show) or already fine (the wind-down's quiet button). The real gap is one structural thing, for the owner to decide:
the full-screen flows still run on `SceneFrame` with the older pastel skies, no talking flame and their own answer cards, while lessons and
setup now share `lesson-parts`. In order of how much it shows:

1. **The evening check-in** (`app/checkin.tsx`): a pastel sky with no flame at all; the 0 to 10 page is an empty dashed circle until the
   slider moves. The flame could ask the question in its bubble, on the lesson sky. _Medium._
2. **Talk it through and Already happened** (`app/talk.tsx`, `app/log.tsx`, `ChoiceRows` in `components/slip.tsx`): white cards with an icon
   in a shape and an empty checkbox, not the paper answers; the flame is a small medallion. The Rekindle session is changing these pages
   now, so this waits for it. _Medium, after that work lands._
3. **The Sunday review start** (`app/review.tsx`): a small flame in a circle on a pastel sky. _Medium._
4. **Points, Growth and a badge** (`app/points.tsx`, `app/growth.tsx`, `app/badge/[id].tsx`): the flame shrunk to a medallion on cream, the
   opposite of "the flame gets bigger". _Medium._
5. **The wind-down** is already a night sky with a big flame; unifying its sky with the lesson sky is optional. _Low priority._

## Lessons that teach people how to quit (the owner, November 1, 2026)

**The ask, close to the owner's words:** "I really want these lessons to actually teach people how to quit." The review question comes out: "It's like fishing for an answer." The lessons' own questions "could definitely use some work." The look stays: "I really love it." "Maybe just make sure the flame matches the level they're on, only if that looks good." "Make sure that we have a ton." "I just want to integrate God more. I really like the 12-step program because it just focuses. You genuinely have to do all 12 of these steps." "We cannot make the app more complicated." "I don't want it to just be lessons for the sake of lessons."

**Where it is:** research and this plan are done. The full research, with sources and how strong each one is, is in `docs/lessons-research/`. The review question removal and one flame fix are on branch `lessons-no-review`, on main. A release build of it is on the iPhone 16 Pro simulator, waiting for the owner to look. Nothing else is built. The owner answered five questions on November 2, 2026: God goes deep for those who choose it, the God lessons follow the owner's own faith as a Latter-day Saint, other Christians get a Bible-only version, the path never locks on a deed but asks once more, and the lessons move to the twelve steps. What the Church teaches, its recovery program, what may be quoted and the research on Latter-day Saints are in `docs/lessons-research/latter-day-saint.md`. Question 5 is below, and step 7 waits on it. The high steps, 3 (the path) and 4 (the deeds), are built on branch `lessons-steps`, which sits on top of `lessons-no-review`, on main; a release build is on the iPhone 16 Pro simulator for the owner to see. A preview of the question rewrite is below, before the steps.

### The honest read of the 49 lessons

The lessons are good reading, and the science and the voice hold up. They are not yet a way of quitting, for four reasons.

1. **Finishing a lesson means reading it.** A lesson counts as done at the Done card, before Put it to work, and Put it to work can be skipped. Of the 49 practice steps, 8 ask the person to write anything. The rest offer a ready-made line to tap. Nothing on the path ever asks whether the person did the thing.
2. **The questions test whether you noticed the lesson's words, not whether you can do it.** There are 147: 49 review, 48 "Check it", 47 "Make a guess", 2 sliders and 1 open pick. The owner is right about them, and it can be measured. With four answers, the right one would be the longest about 1 time in 4 by chance. On the review question it is the longest **43 times out of 49**. On "Check it" it is 29 of 48. A person can pass by tapping the longest, calmest answer, and the wrong ones often answer themselves ("Think about how weak you are", "Throw the phone across the room", "Decide I am bad at this"). "Good guess" appears 47 times, on a guess about a study the person has never heard of.
3. **The tools that matter most come late.** At a lesson a day, tell one person is day 28, the if-then plan is day 32, change the setting is day 33, the first link in the chain is day 36, and what therapy is like is day 48. Across 93 popular mental health apps, median use after 30 days is 3.3 percent (Baumel 2019). Most people who leave will leave before they reach these. Setup does build a first if-then and a screens-off time, so it is not nothing, but the teaching comes a month after the need.
4. **God is talked about, not talked to.** The four faith lessons sit together as their own land at 22 to 25, and they are written from outside, by a researcher describing religion: "More AA involvement went with more spiritual practice." Forgiveness is argued from a study of students who put off studying. No lesson says God is not done with you. The note behind them says they "are not religious teaching." That is what the owner feels is missing, and the owner is right.

**Strongest, because a person can use them tonight:** Urges are waves (l2), If this, then that (l9), Thoughts are not orders (l16), The first link in the chain (l17), Thoughts that give permission (l18), Crowd out the picture (l42), Come back to the room (l43), Play it forward (l44), Secrets are heavy (l7), Your partner and the truth (l47), Sex after porn (l48), When values and habits clash (l22), Guilt, shame, and God (l31), Day 30, 60, 90 (l49). The last three of those carry something few apps will say.

**Weakest, because they describe and do not teach:** SMART Recovery (l26) and Mindfulness and relapse prevention (l27) are reports on programs, and their tools repeat what lessons already teach; SOBER is the fifth way of pausing in the path. The 12 steps in plain words (l25) describes the very thing the owner wants the path to be. What to call it (l11) and What getting better looks like (l12) quote definitions. Wanting to be loved (l8) is kind and true but asks for little. Missing a day (l21) is mostly about the app's own check-in. Catch the autopilot (l35) and Your log is your evidence (l40) repeat their neighbors. What getting free feels like (l46) is good, but its guess is about a therapy trial, not about flat days.

**Questions that already work, to copy:** which if-then would hold at 1 AM (l9, because the person learns what makes a plan good), the slip your partner has no way of knowing about (l47), the phone back by the bed on day 75 (l49), "better check with porn that everything still works" (l48), close your eyes or look around (l43), crushing guilt but rare use (l22), and the open pick in Secrets are heavy (l7), which has no wrong answer and hands over the words to use. The surprises in Why it is hard to stop (the signal, not the picture) and Fewer fights (strong people resist less) are worth keeping too.

### What the research supports, and how strongly

Strength: Strong means several trials or a meta-analysis; Moderate, a few trials or good follow-up studies; Weak, pilots or surveys. **The honest headline: research on quitting porn is thin** (Antons 2022: 24 studies, 4 randomized, about 95 percent men, mostly low quality). So what follows mostly borrows from smoking, alcohol and general habit work. Daybook should keep teaching it with confidence, and should never promise a result.

| Finding                                                                                                                                                                                                                                                                                                    | Strength                                                    | What it means for the lessons                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Long self-help programs lose people: Hands-off, the closest thing to Daybook, about 12 percent reached module 6 (Bőthe 2021).                                                                                                                                                                              | Weak, and it matches every app                              | Put what matters most first.                                                                                                        |
| If-then plans help follow-through: d = .65 across 94 tests, likely smaller; g about .31 for alcohol and tobacco. One plan beat three, and paper beat online.                                                                                                                                               | Moderate                                                    | Make it early. One rehearsed plan, in their own words.                                                                              |
| Changing the setting works before any urge appears. Strong self-control looks like fewer fights (Hofmann 2012, Duckworth 2016).                                                                                                                                                                            | Moderate as an idea, no porn trial                          | Teach it in the first two weeks, with a deed that same night.                                                                       |
| Riding an urge: the urge does not shrink, but what people do changes (Bowen and Marlatt 2009).                                                                                                                                                                                                             | Weak to Moderate                                            | Say so plainly. l2 already does.                                                                                                    |
| ACT, noticing thoughts and acting on values: viewing down 93 percent against 21 percent (Crosby and Twohig 2016, 28 men, nearly all Latter-day Saints). Beliefs were not challenged.                                                                                                                       | Weak to Moderate, and the only therapy trial on porn itself | Values work is the missing half. Faith-friendly by its nature.                                                                      |
| What decides the next lapse is a drop in confidence, not guilt (Kirchner 2012).                                                                                                                                                                                                                            | Moderate, smoking                                           | Plan for the slip before the first slip. Build confidence from the record.                                                          |
| A broken streak lowers later effort, more so with self-blame (Silverman and Barasch 2023).                                                                                                                                                                                                                 | Moderate, not addiction                                     | Keep the slip lessons early.                                                                                                        |
| Other people carry most of the effect in 12-step: social ties and confidence do the work, spirituality a real but partial share (Kelly 2011: 14 to 28 percent; Kelly 2017). Facilitated AA beat CBT on staying abstinent at a year (Cochrane 2020, alcohol only, that result rests on 2 studies).          | Strong for alcohol, no trial for porn                       | Tell one person is the step that matters most and the one an app cannot do.                                                         |
| **Nothing shows a person must finish all twelve steps.** The evidence is about attendance, a sponsor, service and who you spend time with. One small survey links more steps done to less negative feeling (Wnuk 2023, 80 people).                                                                         | Weak                                                        | The real lesson of the steps: recovery is things you do, in order, with other people, that cost something. Reading is not recovery. |
| Moral incongruence: in religious people, feeling addicted tracks moral disapproval more than hours of use, and feeling addicted predicts later struggle with God (Grubbs 2017, 2019). Seeing God as punishing goes with worse adjustment (Ano 2005; Bockrath 2021). No study has tested grace against law. | Moderate                                                    | **The biggest risk in bringing God in.** Done with a frown, it can make people worse. Grace comes first, and it must be real.       |
| Therapy adapted to a person's faith works as well as standard therapy for distress and better for spiritual well-being (Captari 2018).                                                                                                                                                                     | Moderate                                                    | Faith is safe to bring in when it is the person's choice.                                                                           |
| Good questions: multiple choice only teaches when the wrong answers are real competitors (Little and Bjork 2014). Feedback nearly doubles the effect of testing (Rowland 2014: .73 against .39). Guess first helps only when the true answer follows (Richland 2009).                                      | Strong for memory, Weak for behavior                        | The owner's complaint has a name. "Walk outside or watch porn" retrieves nothing.                                                   |
| A question with one acceptable answer invites pushback: confrontation raised resistance, and resistance predicted worse outcomes a year later (Miller 1993, small trial). People are moved more by reasons they say themselves (Magill 2018).                                                              | Moderate, and applying it to quiz questions is my inference | Ask what only they can answer. Get their words.                                                                                     |
| Seeing your own record helps: d = .40 (Harkin 2016). Tailoring to the person helps a little, and more when it keeps updating (Noar 2007, Krebs 2010).                                                                                                                                                      | Strong, small effects                                       | Use the log in questions.                                                                                                           |
| Good apps: one obvious next step, each unit named for what you can do after it, review built into the path, each lesson ending in one act, slips as a topic. Nobody has compared 49 lessons with 100 or 365.                                                                                               | Company reports, Baumel 2019                                | 50 to 90 lessons, if each teaches something different.                                                                              |
| Not supported, so never taught as fact: a number of days to rewire the brain, "shame causes relapse" as settled, suppression always backfires, the noun trick for identity (failed to replicate), porn causing erection problems, a flatline as a normal stage.                                            |                                                             | Worth checking new lessons against.                                                                                                 |

### My recommendations

**The review question goes, all of it.** The learning science does favor spaced recall, but for remembering facts, and what has to stick here is the person's own reason, plan and cue, which that question never touches. Nothing earned depends on it: it gave no points and no record, and it was only ever held in the screen's memory. It comes out of both places, the start of a lesson and the welcome back. If recall comes back at all, it is one form only: "Last week you wrote: phone on the kitchen counter. Did you get to do it?" That is the deed check below, and it is not a quiz.

**The flame already matches.** Every lesson card draws the person's own form at their own level, the same as Today. I looked at all twelve forms on the cover, a question, the sun card and the Done card (`docs/lessons-review/flame-forms-a.png`, `-b`, `-c`). So there is nothing to build, and eight of the twelve look good untouched. I found three small things: the Torch's handle and the Beacon's tower run through the words on the Done card, the Beacon only at iPhone size (fixed on the branch; those three pictures are from before the fix); Constellation (level 51) is drawn smaller than the Full Sun before it, on Today as well; and the North Star (level 56) fades into the yellow answer card. The last two are about a year in for most people, so they wait.

**What a good question is here.** Six rules:

1. Ask only what the person cannot already answer, or what only they can answer. If the right answer is obvious, delete the question.
2. Every answer is something a real person would pick at 11 PM. No straw answers. Two or three are enough.
3. The comment names what each choice costs and what it gives. No "Not quite" and no "Good guess".
4. Guess first only when the real answer follows and would change what they do. A fact that changes nothing is lesson text, not a question.
5. Use their own record and their own words whenever there are any. "I do not know yet" is always a fair answer.
6. On values and choices, there is no right answer. Show what follows.

All of this fits the question card as it is: it already takes an open pick with no right answer, and the slider. No new design.

| Lesson                  | Today                                                                       | Rewritten                                                                                                                                                                                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Urges are waves         | An urge hits hard while you are home alone. What gives you the best chance? | Ten minutes into riding it out, the urge is stronger than when you started. What is going on? "This is not working for me" / "It has not peaked yet" / "I should get out of this room now". The comment says it rises before it falls, and leaving the room is good at any point. |
| Why one slip snowballs  | You slipped last night. What best keeps it from snowballing?                | You slipped Friday night. Saturday a friend asks you to dinner. "Stay in and get back on track" / "Go, and say nothing" / "Go, and tell them it was a hard week". Each comment says what that choice costs and gives.                                                             |
| Late and low            | It is 12:40 AM. What helps most?                                            | Think of your last hard night. Which was louder? Tired / Alone / Both / Something else. The answer puts the matching line on their plan, and their log shows beside it.                                                                                                           |
| Why groups help         | You are nervous about your first group. What is the best way to start?      | What would stop you from going once this month? "Someone might see me" / "I do not know where to find one" / "My problem is not bad enough" / "I would not know what to say". No wrong answer, and each one gets the real fix.                                                    |
| Who you are becoming    | You have gone two weeks but still think, "I am an addict." What fits best?  | In a group, everyone says "I am an addict." It helps them. It does not sit right with you. "Say it anyway" / "Leave the group" / "Stay, in my own words".                                                                                                                         |
| God and a plan          | You prayed, and the urge is still there. What is the best next step?        | You prayed, and it came back an hour later. What do you think that means? "God did not hear me" / "I did not mean it enough" / "God wants me to suffer through this" / "Being tempted is not the same as falling". Each is met with grace and with the next move.                 |
| Thoughts are not orders | At midnight you think, "Just this once." What is the best response?         | Write the thought that shows up first, word for word. The flame says it back: "I am having the thought that \_\_\_."                                                                                                                                                              |

**The path: twelve steps, each ending in something done.** This is the heart of the plan. The owner's instinct is right about what makes the steps powerful. It is not the number. The steps are deeds, in order, and they cost something. I would keep twelve because it gives the path the shape the owner wants, and it falls out naturally. Here is where I disagree: **the app must not say a person has to do all twelve to truly recover.** The evidence does not show it, and it would make a skipped step feel like failure, against "hope first". What the app says is plainer and just as firm: these are what getting free is made of.

Nothing new to manage. The map on Learn stays. Its ten lands become twelve steps. The cover and Today say "Step 4, Close the door" where they say the section now. Lessons move, and each step's last lesson ends with its deed.

| Step                          | In a sentence                                                        | The deed, done in real life                                                 | Lessons there now                      | New lessons                                                                          | Closest in the 12 steps |
| ----------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------- |
| 1. Tell the truth             | What it gives me, what it costs, what I want.                        | Write those three lines.                                                    | l1, l2, l3, l22                        | What it gave, what it took. Draw your line (red, yellow, green).                     | 1                       |
| 2. Stop counting on willpower | It was never going to be enough. Here is why, and that is good news. | Name what you lean on: God, a person, a plan.                               | l33, l34, l20, l46                     | Why pushing it away brings it back                                                   | 2                       |
| 3. Close the door             | Do not win the fight. Have fewer of them.                            | Phone out of the bedroom tonight. Filter on, and someone else has the code. | l10, l9, l4                            | Clean it out. A filter that holds. The side doors (reels, feeds).                    | Every program           |
| 4. Decide                     | Who I am becoming.                                                   | Write the sentence, and say it out loud.                                    | l37, l38, l39                          | What you stand for (values)                                                          | 3                       |
| 5. Know your pattern          | The honest inventory, strengths included. Never a sin list.          | Walk one slip back, and write the chain and what you did right.             | l17, l18, l19, l35, l41                | Good days are risky too. Walk it back.                                               | 4                       |
| 6. Tell one person            | The one step an app cannot do, and it says so.                       | Send the sentence to a real person.                                         | l7, l8, l28, l11                       | Who to tell. If it goes badly.                                                       | 5                       |
| 7. Get up faster              | Coming back is the skill.                                            | Write your first hour after a slip, in your words.                          | l5, l6, l21, l40, l12                  | The first hour. When slips come close together.                                      | 10                      |
| 8. Ride it better             | The tools, each tried on a real urge.                                | Use one on a real urge and log it.                                          | l13, l14, l15, l16, l42, l43, l44, l45 | See the obstacle first (WOOP).                                                       | none                    |
| 9. Fill the empty hour        | Meet the need the habit was meeting.                                 | Put one real thing in your hardest hour, and do it.                         | l23, l36, l24                          | Wants and shoulds. Sleep as a plan. A friend, on purpose. What to do with anger.     | 6, 7                    |
| 10. Make it right             | Repair, with care, and never where it would hurt someone.            | Make one repair.                                                            | l47, l48                               | Who did it touch. One repair.                                                        | 8, 9                    |
| 11. Keep a daily practice     | Honest each night, quiet each morning.                               | Seven nights of honest looking back.                                        | l25 (reworked)                         | Five minutes at night. A morning minute. When you were wrong, say so today.          | 10, 11                  |
| 12. Give it away              | You keep it by handing it on.                                        | Do one real thing for someone else.                                         | l49                                    | Helping helps the helper. Your story, when you are ready. What to do on a good year. | 12                      |

The order takes the research's order (reason, pattern, setting, plan, urge, slip plan before the first slip) and the 12-step order, and where they disagree it puts first what helps soonest. The first eight free lessons then hold the wave, the slip, what it costs and why it is hard. Change the setting moves from day 33 to about day 12, and the if-then plan from day 32 to about day 13. Tell one person stays near day 28, since the inventory comes first as it does in the 12 steps, but now it has a deed. Why one slip snowballs stays at lesson 3, so the slip plan comes before the first slip for most people. This changes the owner's order of October 30 (first week How it works and Why it is hard to stop), so it is a question below.

l26 and l27 leave the path but stay in Learn, finished and counted, the same way faith lessons do for someone who said No. No lesson is deleted.

**How a deed works, kept simple.** The last lesson of a step ends with its deed, on the same Put it to work page. Two choices: "I did it" and "Not yet, I will come back." The first lights the land on the map and is the biggest thing the flame gets from a lesson (every win shows on the flame). The second lets the path go on, and the next step's first lesson asks once more: "You were going to tell one person. Did you get to?" It never asks after a slip, and it never asks a third time on its own. Nothing is locked: SOS, Already happened, the plan and the lessons all stay open. A locked path loses people, and "hope first" rules it out.

**How many lessons.** Not "a ton" for its own sake, and here is my pushback. Most people leave early whatever the count, and a lesson that repeats another makes the path feel like reading again. A lesson stays only if it names one skill, ends in one act, adds something new, and leaves a gap if taken out. Those rules give about **73 lessons, or 85 with God lessons: about twelve weeks at a lesson a day**, a step a week. That is real depth, about 27 new ones. If people finish the path and want more, that is the moment to write more, and a yearly walk through the steps again is free.

**God.** I recommend it goes deep for those who choose it, and stays out of the way for those who do not. A Yes in setup should change the path, not one line. Each of the twelve steps gets its own God lesson, written to God's person and not about them, and the four faith lessons move to the steps where they belong (God and a plan to Close the door, Guilt, shame and God to Tell one person, Forgiveness to Get up faster, A pause for prayer to Ride it better), so faith stops being a land you pass through. A short closing line ends each lesson, a prayer to say or a verse tied to that lesson's skill. A prayer can go on their words that steady them, so it shows up in SOS's Your words with nothing new built.

**God lessons from Latter-day Saint beliefs (the owner, November 2, 2026: "I'm a latter day saint so off of my beliefs").** The lessons speak of Heavenly Father, Jesus Christ and His Atonement, repentance as turning to Christ again, and each person's divine identity. They stay true to what the Church itself teaches on pornography, and that teaching already agrees with Daybook's rules: the Church says to measure success "by how consistently we turn to Christ" rather than by days in a row, to keep guilt ("I did a bad thing") and drop shame ("I am a bad person"), and that calling oneself addicted "can be harmful and misleading if it isn't true". The Church's own recovery program, Healing through the Savior, has twelve principles, and eleven of them land on Daybook's twelve steps (its two amends principles share step 10, and it has no step for riding an urge), so each God lesson takes the principle of its step:

| Step                         | The program's principle                           | The God lesson                                                    | Scripture (to be checked against the text when written) |
| ---------------------------- | ------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------- |
| 1 Tell the truth             | Honesty                                           | Come as you are: He already knows, and still calls you His        | Psalm 139:1-3                                           |
| 2 Stop counting on willpower | Hope                                              | Weakness made strong                                              | Ether 12:27                                             |
| 3 Close the door             | Trust in God                                      | A way out is always made                                          | 1 Corinthians 10:13                                     |
| 4 Decide                     | Change of Heart                                   | A mighty change, one day at a time                                | Mosiah 5:2                                              |
| 5 Know your pattern          | Truth                                             | Search me, instead of a list of sins                              | Psalm 139:23-24                                         |
| 6 Tell one person            | Confession                                        | Bring it into the light; a bishop is there to help, not to punish | James 5:16                                              |
| 7 Get up faster              | Humility                                          | As often as they repented, they were forgiven                     | Moroni 6:8, D&C 58:42                                   |
| 8 Ride it better             | None: the program has no step for the urge itself | Being tempted is not falling: He knows it from the inside         | Alma 7:11-12, Hebrews 4:15                              |
| 9 Fill the empty hour        | Personal Revelation                               | Feast on the words of Christ                                      | 2 Nephi 32:3                                            |
| 10 Make it right             | Prepare to Make Amends, Make Amends               | Leave your gift at the altar                                      | Matthew 5:23-24                                         |
| 11 Keep a daily practice     | Daily Accountability                              | Pray always, and come off the conqueror                           | D&C 10:5                                                |
| 12 Give it away              | Service                                           | Mourn with those who mourn, comfort those who need it             | Mosiah 18:9, 2 Corinthians 1:4                          |

Three things only a Latter-day Saint gets, because they are real parts of that life: the bishop named as one of the people to tell at step 6 (encouraged, the Church's own handbook says counseling is usually enough for pornography, so the app never says it is required or that a council follows); the weekly sacrament as a fresh start in step 7; and the Church's free recovery meetings (open to anyone, in person and online, with meetings for spouses) as a deed at step 6 or 12, with a link to the meeting finder. Linking out to real people is the strongest thing the 12-step research found, and Daybook builds no group of its own.

Quoting, kept safe (not legal advice). Scripture in short verses only, from the King James Bible and the early public-domain text of the Book of Mormon and Doctrine and Covenants, never the Church's headings or footnotes. Church manuals, the program guide and conference talks are for personal, noncommercial use, so they are put in Daybook's own words and named, never quoted, unless the owner asks the Church for permission (about 45 days). The app says "Latter-day Saint" and "The Church of Jesus Christ of Latter-day Saints", never "Mormon" or "LDS", uses no Church logo, and says plainly that Daybook is not made by the Church.

The biggest risk is the one this faith knows best. Among people who attend worship often, including a Latter-day Saint sample, viewing feels compulsive at lower amounts, and shame drives the feeling of addiction. So l22 stays early and comes first, and the Church's own levels (turning away from what you happened to see is not sin; occasional is not compulsive) are taught plainly. The best trial on porn there is, Crosby and Twohig's, was done with Latter-day Saint men, and it worked by acceptance, not by fighting harder: that is the voice of these lessons.

The rules that keep it from hurting anyone. God is never disappointed in them on the screen, and a slip is never a spiritual failure. Being tempted is not a fall. Never "pray harder". No prayer streak, no points for prayer, no verse of the day that has nothing to do with what they just did. l22 stays early, so the person who rarely watches and is crushed by guilt hears that it is a different problem. It does not tell them what is right or wrong. And no AI sponsor, ever.

Setup needs one small change. The question stays where it is, with the same answers. Its line "It only changes which lessons come up" becomes true to what it now does. One row in Settings lets a person change the answer later. Yes gets the God lessons and the closing line. Somewhat gets the God lessons only. No gets none, and nothing else changes: every care tool is the same for everyone. Daybook does not become a faith app. For someone who said No, the deed at Step 2 is simply "a person, a plan, or what you stand for".

**Does this help Daybook earn and grow?** Yes, three ways. A path that does something for people is what brings ratings and tips, and each finished step is a moment of earned value, the right time for the warm ask (never after a slip). The first eight free lessons become the ones that help most, which is what makes people stay. And one app with a real choice about God is rare: the research found the usual pattern is two separate products. That is worth saying in the listing.

### Questions for the owner

1. **How central should God be?** Answered (the owner, November 2, 2026): **deep, by choice.** Yes in setup gets a God lesson in every step and a closing line on each lesson; Somewhat gets the God lessons only; No gets none, and every care tool is the same for all. The options were: (a) Deep for those who choose it, as above: one question, then God in every step (recommended). (b) For everyone, so Daybook openly becomes a faith-rooted app. It would mean more to believers, and it would turn away many others and risks the moral-conflict harm above. (c) Keep it light: just rewrite the four faith lessons.
2. **Which God, in words?** Answered (the owner, November 2, 2026): from the owner's own faith, as a Latter-day Saint (see above). The options were: (a) Christian by name, Jesus and Scripture, for those who choose it, if that is the owner's faith and the owner stands behind it. "Yes" would then get one follow-up: Christian, or another faith, which gets the plain "God" version with no Scripture (recommended). (b) Plain "God" for everyone, no Scripture and no Jesus. It covers more people and means less to each. I cannot choose this one for the owner.
3. **Does the path wait for the deed?** Answered (the owner, November 2, 2026): **no lock, it asks once more.** The options were: (a) No lock: "I did it" or "Not yet", and it asks once more (recommended). (b) A real gate: the next step opens only after "I did it", which is closer to the 12 steps and will stop some people for good at Tell one person. (c) No asking at all.
4. **May I change the order you set on October 30?** Answered (the owner, November 2, 2026): **yes, to the twelve steps.** The options were: (a) Yes, to the twelve steps above, so the first two weeks hold what helps soonest (recommended). (b) Keep your order, and only rename the sections.
5. **About 73 lessons (85 with God), or more?** (a) That count, and more only after people finish the path (recommended). (b) Keep writing until 150 or more, knowing some will repeat.
6. **What does a Christian who is not a Latter-day Saint, or someone of another faith, see?** Answered (the owner, November 2, 2026): **a Bible-only version.** Yes or Somewhat in setup gets one more question: Latter-day Saint, another Christian faith, or another faith. The options were: (a) Yes in setup gets one more question: Latter-day Saint, another Christian faith, or another faith. Latter-day Saints get everything above. Other Christians get the same lessons with Bible verses only and without the bishop, the sacrament and the Church's meetings. Another faith gets a plain "God" version with no Scripture. The lessons are written once, with a few lines marked for each (recommended). (b) Everyone who says Yes gets the Latter-day Saint lessons. (c) Only Latter-day Saints get God lessons; everyone else gets the plain version.

### A preview of the question rewrite (for the owner, November 2, 2026)

**The owner approved this approach (November 2, 2026):** "that looks good just make sure it's insightful i like this aproach where it's not phishing for answers its asking questions that provoke thought and improve engagement throughout the lesson." So step 2 rewrites every question this way, and the bar for each one is: does it make the person think about their own life, and would they want to answer it? A question that only checks whether they read the card is cut or rewritten.

The owner asked to see some rewrites before step 2 starts. Seven, from the lessons people meet first, and one God lesson in the
Latter-day Saint voice. Each follows the six rules above; the comment is what the flame says when that answer is picked.

**Lesson 1, You do not need to feel ready. The guess.** Today: "What do you think mixed feelings about quitting usually mean?"
The right answer is the one that sounds like the lesson. Rewritten, a question only they can answer, with no right answer:

> Part of you does not want to quit. What is that part holding on to?
>
> - **My one way to unwind.** That is a real need. Step 9 is about meeting it another way, so you do not lose it.
> - **Something that is only mine.** Then the goal is a life you do not have to hide, and that can be yours too.
> - **A way to not feel alone.** Then people are part of the answer, not only stopping. Step 6 is built for this.
> - **I do not know yet.** That is honest. Your log will start to show it within a couple of weeks.

**Lesson 1. Check it.** Today: "What is the best next move?", with "Take one small step, even while unsure" as the right one.
Rewritten, three real choices, each with what it costs and what it gives:

> It is day three, and part of you still is not sure. What do you do tonight?
>
> - **Wait until I feel sure.** It feels safer, and it costs the very days that build the sureness. Ready usually comes after starting.
> - **One small thing, still unsure.** This is how most people start. Tonight it costs five minutes, and it counts.
> - **Promise myself: never again.** It feels strong tonight. A promise that big is hard to keep while you are unsure, and breaking it hurts. A small step is easier to repeat.

**Lesson 3, Why one slip snowballs. Check it.** Today: "What best keeps it from snowballing?" Rewritten as a real Saturday:

> You slipped Friday night. On Saturday a friend asks you to dinner.
>
> - **Stay in and get back on track.** It feels responsible. But home alone is where "why bother" grows, and it costs the evening that would help most.
> - **Go, and say nothing.** This works. Being with someone quiets the "why bother" thought, even if they never know.
> - **Go, and tell them it was a hard week.** The strongest of the three, if they are safe. It costs one hard sentence, and you leave with someone on your side.

**Lesson 4, When values and habits clash. Check it.** Today the right answer is the longest one ("Look at the values clash,
with someone calm"). Rewritten, the person names their own weight:

> After you watch, what weighs on you most?
>
> - **That I could not stop.** That is about control. Steps 3 and 8 are built for it.
> - **That it goes against what I believe.** That is a values clash, and for many people it hurts more than the habit. A calm talk with someone you trust, or a faith leader, helps most.
> - **Both, about the same.** Many people feel both. Each needs its own help: tools for control, care for the clash.
> - **I do not know yet.** That is fair. Notice it next time, and write one line.

**Lesson 5, Wanting is not liking. The guess.** Today: "Why can the pull be strong when the pleasure is small?" Rewritten with
the slider the app already has, from their own life:

> Last time you gave in, how good did it actually feel? (0 to 10)
>
> After: "Now think of how strong the pull was just before. If the pull was the bigger number, that gap is wanting. It is a
> signal, and it is not a need."

**Lesson 9, Change the setting. Check it.** Today: a made-up person whose slips happen in bed. Rewritten from their own log
(it needs one small piece of code: their busiest hour and place, which the app already works out):

> Your log says your hardest hour is 11 PM to 1 AM, in bed. What will you change there tonight?
>
> - **My phone charges outside the bedroom.** This changes the exact place the habit leans on. It costs a little comfort, and it does the most. (It is also step 3's deed.)
> - **I move to another room after 11.** Good, if that room is hard to slip in. Pick one without a screen.
> - **I put a filter on.** It adds a pause, and alone it is easy to get around. Pair it with the phone leaving the room.
> - **Something else.** Write it on your plan, so it is there tonight.

**God and a plan, in the Latter-day Saint voice. Check it.** Today: "You prayed for help tonight, and the urge is still
there. What is the best next step?" Rewritten:

> You prayed, and it came back an hour later. What do you think that means?
>
> - **Heavenly Father did not hear me.** He heard you. The Savior knows temptation from the inside (Alma 7:11-12). The pull coming back is not His answer.
> - **I did not mean it enough.** You meant it. Prayer is not a test you pass by trying harder. Pray again, then do one thing: leave the room, or text someone.
> - **Being tempted is not the same as falling.** Yes. The pull is not a sin. What you do in the next ten minutes is yours, and you are not doing it alone.

The Bible-only version names Hebrews 4:15 instead of Alma.

### The steps, with the effort each needs

Each merges only after the owner has seen it on the simulator, as `CLAUDE.md` says for a rebuild.

1. **Medium, built and on main.** The review question comes out of the start of a lesson and the welcome back. The Torch's handle and the Beacon's tower no longer run through the words on the Done card. The recall words stay in the lesson data for now: some are the best scenarios to reuse in step 2, which then removes them. Branch `lessons-no-review`.
2. **Medium. Built on branch `lessons-steps`, on main (November 2, 2026).** Rewrite every question to the six rules, keeping the ones listed above. `craft.test.ts` learns what a machine can check: no "Good guess" or "Not quite", and the right answer is the longest no more than about 1 time in 3. Words only, nothing else moves. The faith lessons wait for step 6. As built: 87 questions on the 45 lessons outside the faith lessons (core `lesson-questions.ts`), 56 open and 31 with one best answer; an open pick is outlined, never marked right; a rewritten question waits for an answer. Written by four agents in parallel from one brief, then read and corrected. The old review words (`rc`) are still in the lesson data, unused.
3. **High. Built on branch `lessons-steps`, on main (November 2, 2026).** The path (questions 3 and 4 are answered: no lock, and the twelve steps). A written list of lesson ids replaces `UNIT_ORDER`, and the sections become the twelve steps, each with a name and a land (two new pictures in `section-art.ts`). `LESSONS` itself stays in its order, because checkpoints and saved records lean on it. `lessonsEarly` must honor every order the path has ever had, or people mid-path would be sent back. Tests walk a person from each old order: nothing finished drops, no points, level or badge moves, and the first eight stay right for `accounts.ts`. As built: the steps live in core `steps.ts` (their lessons, deed, words and picture); the first eight are l1, l2, l3, l22, l33, l34, l20, l46; change the setting is lesson 9 and the if-then plan lesson 10; the four faith lessons sit inside steps 3, 6, 7 and 8, never last, so a step ends the same for everyone; the path has 47 lessons. Both past orders still count, tested from every point along each. Checkpoints keep their pairs and writing; several pairs now sit in different steps, so one is due once both its lessons are reached. Two new pictures: a door shut for the night (step 3) and one candle lighting another (step 12). The golden fixtures changed by hand in one way: the lesson numbers and 49 to 47.
4. **High. Built on branch `lessons-steps`, on main (November 2, 2026).** The deed (question 3 is answered: no lock, it asks once more): a record in `settings.learn`, saved and synced like `prac`, points that only ever add, the land lit on the map, and the one question back at the next step, never after a slip. As built: `settings.learn.did`, `later` and `asked` by step id; a deed is worth 30 points (a lesson is 10), counted in the total like quests, so it never moves; sync keeps the earlier day. The deed shows after the last lesson of a step (after Put it to work, or in its place), on two paper answers; the signpost on the map says "Step 3 · You did it". The ask back opens before the next step's first lesson, never on the day of a slip or the day after. Rereading a step's last lesson offers the deed again, which is how someone who said Not yet twice can still record it.
5. **Medium. Built on branch `lessons-steps`, on main (November 2, 2026).** God's plumbing (questions 1, 2 and 6 are answered: deep, by choice, from Latter-day Saint beliefs, with a Bible-only version for other Christians and a plain "God" one for another faith): the setup line and the follow-up, the row in Settings, the closing line shown by the answer, and the note in `srcNote` reworded. The privacy page does not change, since nothing leaves the phone. As built: core `faith.ts` (the voice: lds, christian, plain), the setup page "Which faith is yours?" after a Yes or a Somewhat, a Settings section, Faith in the lessons, and the privacy page. The closing line and the Learn note wait for step 6.
6. **Medium. Written on branch `god-lessons`, not on the path yet (November 2, 2026).** All twelve, g1 to g12, are in core `lesson-turns-god-a.ts` and `-b.ts` (`GOD`), in three voices, each ending in a short prayer, with `lesson-turns-god.test.ts` holding every voice to the limits and to what fits that faith. The four faith lessons were already turned. **On the path (high, same branch):** for Yes or Somewhat, each step ends in its God lesson (steps.ts `god`), so the step's deed comes after its prayer; a skipped answer and No get none. Someone already further on is never sent back: a God lesson behind them opens in full and counts once read (lessons.ts `godPassed`). The God lessons of steps 1 and 2 are free with the first eight. Each reads in the person's voice (lesson-beats.ts `lessonVoiced`), each has its Put it to work step, and an older app never drops a finished one from the record (sync.ts `keepNewer`). Waits for the owner's look on the simulator. Was: two lessons drafted for the owner to read (below). Rewrite the four faith lessons in God's voice and write the twelve God lessons from Latter-day Saint beliefs, with their beats, their prayers and the lines marked for each answer: the Book of Mormon, Doctrine and Covenants, the bishop, the sacrament and the Church's meetings for Latter-day Saints only; Bible verses for other Christians; no Scripture for another faith. Each verse is checked against the text. Before they ship: a lawyer's read on the Book of Mormon and Doctrine and Covenants text, or the Church's permission. These need the owner's eye more than anything else here, and the owner knows this faith better than any source. The voice is the part that most needs the owner, so two are drafted first; the other ten, the four rewrites and the code that shows each voice follow once the owner says the voice is right.
7. **Medium.** Write the new lessons, a step at a time, each with its beats and its act, and rework the weakest ones (l8, l12, l21, l25, l35, l40, l46). `docs/lessons-research/` has what each can stand on.

### Two God lessons, drafted for the owner to read first (November 2, 2026)

Before all twelve are built into the app, these two show the voice. Each is written in the Latter-day Saint voice; lines in
_[Bible-only: ...]_ are what another Christian sees instead, and _[Plain: ...]_ is what someone of another faith sees. Scripture
is quoted in short verses only, from the King James Bible and the Book of Mormon (each verse to be checked against the text
before it ships). Church teaching is put in Daybook's own words and named, never quoted. The questions follow the approved
rules: no right answer where it is about the person.

#### Step 1, Tell the truth: Come as you are

1. **Sound familiar?** You have prayed about this so many times that you feel ashamed to bring it up again.
2. **A question.** When you think of praying about this tonight, what do you expect?
   - _That He is tired of hearing it._ That is shame talking. He has never once been tired of you.
   - _That I have to clean up first._ Then you would never come. He asks you to come as you are, now.
   - _Some relief, honestly._ Hold on to that. It is closer to the truth than the fear is.
   - _I do not know yet._ That is fair. You can find out tonight, in one plain sentence.
3. **The answer.** Heavenly Father already knows all of it, and He is not keeping a count against you. You are His child, before
   this and after it. _[Bible-only: God already knows all of it ... You are His child.]_ _[Plain: God already knows all of it,
   and does not turn away.]_
4. **Scripture.** "O Lord, thou hast searched me, and known me ... thou understandest my thought afar off." (Psalm 139:1-2) He
   knew this before you said a word. Telling Him is not news to Him. It is how you stop carrying it alone.
   _[Plain: Many faiths teach that God knows a person fully. Telling the truth is how you stop carrying it alone.]_
5. **What the Church teaches.** The Church's own guidance on pornography draws a line between guilt and shame. Guilt says "I did
   something wrong," and it can lead you home. Shame says "I am bad," and it makes you hide. Your divine identity does not change
   with what you did last night. _[Bible-only: The son who came home (Luke 15:20): "when he was yet a great way off, his father
   saw him, and had compassion." He ran to him before a word was said.]_ _[Plain: Guilt says "I did something wrong" and can lead
   you back. Shame says "I am bad" and makes you hide. The first is worth listening to. The second is not true.]_
6. **What to do.** Tonight, pray plainly. Tell Him exactly what happened, with no cleaning up. Then do one small thing.
7. **Check it.** You slipped an hour ago. Which prayer sounds most like you?
   - _"I am sorry. I will never do it again."_ Sincere, and a promise that big is heavy to carry. Tonight, just tell Him the truth.
   - _"Here I am. Help me with the next hour."_ Honest and small. That is a prayer you can say again tomorrow.
   - _Nothing. I feel too far away._ That feeling is real, and it is not where He is. One sentence is enough.
8. **Put it to work.** Write one honest sentence you could say to Him tonight. It stays on your phone.
9. **The closing line.** "Father, here I am, as I am. Help me take the next small step." _[Plain: "God, here I am, as I am. Help
   me take the next small step."]_

#### Step 7, Get up faster: As often as they repented

1. **Sound familiar?** You slipped again, the same week you had prayed for help. It feels like you have used up your chances.
2. **A question.** After a slip, how long does it usually take you to turn back to God?
   - _Right away, the same night._ That is a strength. Keep it plain: tell Him, and do the next small thing.
   - _A few days, once I feel worthy._ Waiting to feel worthy keeps you away when you need Him most.
   - _Until I have a clean streak again._ Then the count decides when you may come. It was never meant to.
   - _I do not know yet._ That is fair. Notice it after the next hard night.
3. **The answer.** There is no limit on coming back. Repentance is turning toward Christ again, as many times as it takes, and the
   Atonement of Jesus Christ is there each time. _[Bible-only: There is no limit on coming back. His mercy is new each time you
   turn.]_ _[Plain: There is no limit on coming back to God.]_
4. **Scripture.** "As oft as they repented and sought forgiveness, with real intent, they were forgiven." (Moroni 6:8) And: "He
   who has repented of his sins, the same is forgiven, and I, the Lord, remember them no more." (Doctrine and Covenants 58:42)
   _[Bible-only: "His compassions fail not. They are new every morning." (Lamentations 3:22-23)]_ _[Plain: Many faiths teach that
   mercy is new each morning.]_
5. **What the Church teaches.** The Church's own guidance says to measure your progress by how consistently you turn to Christ,
   not by a count of days in a row. Each Sunday, the sacrament is a time to renew your covenants and begin again.
   _[Bible-only: What counts is turning back, and turning back again.]_ _[Plain: What counts is turning back, and turning back
   again.]_
6. **What to do.** In the first hour after a slip: pray one sentence, log it honestly, and do the next small thing from your plan.
   If it is a pattern, talk with your bishop; he is there to help you, not to punish you. _[Bible-only and Plain: If it is a
   pattern, talk with someone you trust.]_
7. **Check it.** It is Saturday night, and you slipped. Tomorrow is Sunday. What do you do?
   - _Stay home tomorrow. I am not worthy._ It feels honest, and it keeps you from the very help you need.
   - _Go, and keep my head down._ Going is the turn. You do not have to feel ready to be there.
   - _Go, and talk with my bishop soon._ The strongest of the three, if it has become a pattern. One hard talk, and help.
8. **Put it to work.** Write your first hour after a slip, with the one sentence you will pray first.
9. **The closing line.** "Father, I am turning back again. Thank you that the way is open." _[Plain: "God, I am turning back
   again. Thank you that the way is open."]_

### Every lesson turns something over (the owner, November 2, 2026)

The owner read the two God lessons and said they were good but "just saying stuff i already know": a lesson should change how
a person sees the problem, the way David A. Bednar or Jordan Peterson come at a familiar thing from a new side. The redrafts
(Where art thou?, and Built for coming back) were approved, and so was the standard for all lessons: rewrite every one in
place, with visuals where they help, a flip card, lines back to earlier lessons as a natural part of the thought (never a
review at the start), and a true line from the person's own log. More lessons will be added later, so the shape is a format,
not a one-off.

**The shape** (core `lesson-turns.ts`): a moment the person knows, a question only they can answer, the turn (a card that
turns over from "You may think" to "Look again", and the night sky becomes the sun), one or more cards behind it with a
picture, a line from their own log (counted on the phone), what to do, and a check. A turned lesson replaces the old one in
place, so its id, section and place on the path stay and nothing done or earned moves. Its questions are written the
thinking way from the start.

**Built on `lessons-steps` as a pilot, for the owner to see first:** lessons 1, 2 and 3. The turns: feeling ready follows the
first steps, not the other way round (self-perception); a strong urge means a well-practiced habit, not a real want (wanting
and liking, Berridge and Robinson); the slip does not wreck the day, "I already blew it" does (the milkshake study, Herman and
Mack, and Marlatt). Three new pictures: steps that fill up feeling ready, wanting climbing past liking, twelve days with one
slip that read 11 of 12. Lesson 3 builds on lesson 2's wave. Pictures in `docs/lessons-review/turn-*.png`.

**The rest, once the owner has seen the pilot** (medium): the other 44 lessons and the 12 God lessons, in the order of the
path. Sonnet agents find each lesson's turn (the belief, the surprising fact or distinction, and its source); the writing is
done on Opus, since the voice is what makes it work. New picture kinds only where a lesson's turn needs one, each shown to
the owner before it is reused.

**Done on `lessons-steps` (November 2, 2026): all 49 lessons are turned.** Lesson 2 moved to the white bear study (pushing a
thought away brings it back), since wanting and liking is lesson 33's. Lessons 4 to 49 were researched four batches at a time
on Sonnet, written on Opus, and read one by one before they went in; no two lessons share a turn or a study. Two titles
changed: lesson 31 is "Come back as you are", lesson 41 "The picture and what it gives". The own-log line can now also show
the busiest hours, the most common reason, and the days that held in the last 30. Eight new pictures, waiting for the
owner's yes (pictures in `docs/lessons-review/new-picture-*.png`): a path that dips one missed day and climbs on (21),
what memory keeps against what the log keeps (40), blocks filling the picture screen (42), two rooms with the habit left
behind (10), "I cannot" argued with against "I do not" (38), closeness built in turns (8), the father running down the road
(31), and the way on past a side gate (49). Still to do: the owner sees it on the simulator before it merges; the 12 God
lessons, with the faith voices, after a legal read or the Church's permission.

### Not verified

The research agents could not open every source, and those are marked in the files in `docs/lessons-research/`. Numbers for new lessons get read from the source when the lesson is written. Almost all the porn research is on Western men, so the new lessons should not assume a reader's sex. The word counts above (73, 85, 27) are estimates until the steps are written. The twelve forms were looked at on the web build. On the simulator, in a release build, I walked two lessons as someone at level 25: lesson 2 opens on its own first card, and the Beacon is clear of the words. The Torch's fix and the welcome back were seen on the web only, and nothing on Android.

## New charts on Pattern, one card at a time (the owner, November 1, 2026; on main)

The owner asked for new charts, with How We Feel's insights page as inspiration for the look and not something to copy, then asked for research: are these good and worth it, or are they shoved down people's throats? Then, looking at them: the goal is to see "if I'm getting better, if I'm getting worse, how I'm doing, if I'm stable, and to inspire me", but not every chart has to show a trend, and "I just don't think they look as good as they could". So there were three rounds of research: whether charts help people change, how accurately each form reads, and how the books and the best apps make a chart look good. Twelve cards became at most eight, and six for most people.

**The second try (same day).** The owner looked at the first set on the simulator: "they look like thrown together AI charts". That was right, and the reason was plain side by side: one template six times (small label, bold line, sentence, a thin flat chart floating on the same purple card), each chart correct and none of them made on purpose. So every card was drawn again, as a scene of its own. Of that second set the owner called the hill, the sky and the mosaic good, the calendar and the flame of flames bad, and the feelings middling, so those three were drawn a third time. What they liked has atmosphere and light and fills the card; what they did not was flat shapes on black. This section describes what stands now. The research below still holds for what each card says; it was too timid about how a card looks.

**How it works:** one big card at a time, swiped sideways, with the edge of the next one showing and a small ruler under them. Week, Month and All sit under the cards, where the thumb is. Each card opens with its answer in a few big words ("Getting better"), a plain line under that, and one picture that runs out to the card's edges. Each card has its own night sky, in light mode too, because saturated color only glows on the dark (How We Feel's real secret, more than its shapes). A card with nothing behind it is left out. No new reminder or nudge points here: the tab waits to be opened.

**The cards, and why each is free or paid.** The free ones show a person changing, which keeps hope going and makes the free side generous. The paid ones explain why, which is the deeper insight worth charging for. The Hard hours card on Today, the heads-ups and every care tool stay free.

| Card                            | Free or paid    | The picture                                                                                                                                                                                                                                                                    | Why                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How you are doing               | Free, and first | A hill you walked over: its height is how many of the last 7 days had no slip (30 on a long log). The person's own flame stands at today and lights the ground. A star for each day with a win in it: no slip, or a hard moment ridden out. The period before is a dotted line | The owner's question, at a glance: climbing, holding or a harder stretch. A slip is a dip that fills back in, the measure CLAUDE.md asks for over a count that resets. The ground never falls away, so someone slipping every day still has a hill for the flame to stand on and stars for what they rode out, and the card never says "0 of the last 30". It says "You keep showing up" |
| How your days felt              | Free            | Bands of color running across the range, one for each answer, Great at the top: a band widens as days like it come more often                                                                                                                                                  | Replaces a calendar of shapes, which the owner did not like; the Days tab already has a calendar. "More good days" is now something you can see. Reads the check-in's mood, then the morning question, so it works for nearly everyone and slip days count. A day with no answer leaves no hole                                                                                          |
| Riding it out                   | Free            | The person's flame, big, with a plain row under it of how many they rode out in each stretch of days, the count over each. Slips are left to the numbers under the card                                                                                                        | The owner's pick, after the sun (could not be read), a row of flames (clip art) and fireflies (hard to read: lights have no height to compare). The flame keeps the soul and the row keeps the count the owner liked. A few moments do not fill the row: the scale starts at 5                                                                                                           |
| What you have felt              | Free            | The whole field of feelings as soft dots, with what was named swelled into a glowing circle where it lives, its word inside                                                                                                                                                    | The owner called the shapes version middling. Naming feelings more finely goes with less drinking (Kashdan 2010, in alcohol, not porn). Waits for 5 named feelings. Shows the 14 most named; all are in the numbers under the card                                                                                                                                                       |
| When does it happen?            | Paid            | The day from 6 AM as a sky, from dawn through midday and dusk to midnight, with the entries standing in it and the hard hours marked. The days of the week only when one truly stands out                                                                                      | The sky says what time it is before any word does, and a row reads better than a clock (Waldner 2019)                                                                                                                                                                                                                                                                                    |
| What sets it off?               | Paid            | A mosaic in sunset colors: what comes up most takes up the most room, with its words inside                                                                                                                                                                                    | The separate needs card merges in. Fills the card and reads at a glance. A block never goes under 7% so its words fit; the note in it has the true number                                                                                                                                                                                                                                |
| What is different on hard days? | Paid            | A pair of bars for each answer, days with no slip beside slip days, each pair to its own scale. The answer that differs most leads                                                                                                                                             | Only sleep, screens off and reaching out, with 5 check-in days on each side                                                                                                                                                                                                                                                                                                              |
| What helps you                  | Paid            | The same mosaic, in the cool colors of a morning                                                                                                                                                                                                                               | Same data as before                                                                                                                                                                                                                                                                                                                                                                      |

**What makes them look made on purpose (the checklist for any new card):**

- **No two cards share a form.** Sameness was the whole problem.
- **The picture fills the card and runs to its edges.** A chart floating in a box of empty space is the look of a chart kit.
- **Light and depth.** Shapes are lit from above, the fire glows and breathes, the hill is lit by the flame. No flat fills on a flat card, and no gradient that means nothing.
- **Marks are big.** Thin bars and 8 point lines were the research's advice and they looked timid. A phone held in one hand wants something you can read from your lap.
- **Built from the app's own things:** the flame, the feeling colors, the colors of the day's answers, the sky.
- **Words on the picture, a key only where words cannot go.**
- **A slip is quiet everywhere:** a dip, a dim ring, a pale cap. Never amber or red.

**Cut or changed because of the research (these still hold):**

- **The 24-hour clock is gone,** here and in the weekly review. The strongest result: a plain row of hours was the most accurate, fastest and best liked in a study of 92 people, and a 12-hour radial chart was worst (Waldner 2019). The row starts at 6 AM so a night is never cut in two.
- **The streak and gap bars are gone, by the owner's call.** The longest stretch stays as a line of words, and the gaps stay in the numbers under the card.
- **A trend line through the day's marks was tried and removed,** by the owner: not every chart has to show a trend.
- **The check-ins sparklines are cut.** No claim, no scale, and mood now lives in How your days felt. Urges and stress over time stay on each week and day.
- **Hard days no longer shows mood, stress or urges.** A slip moves those too, so the log cannot say which came first. **This goes partly against the research,** which said to cut the card. It stays, narrowed, because sleep and screens can be acted on and it is part of what Daybook Pattern sells.
- **Nothing claims a pattern from too little.** A hardest weekday needs 28 days and 4 slips (or 6 entries) that make up two in five. The same rule guards the line the Daybook Pattern ask leads with. A few answers say "4 days answered" and never "mostly".
- **No "log more to unlock" lines.** They make logging a chore.

**Where this goes against the research, on purpose:** area and shape read less exactly than a bar or a line (Cleveland and McGill), and the feelings and the mosaic lean on them. They stay because each has its count in words and a table under the card, and the first round proved that the most accurate form is not what makes a person want to look. The hill's height and the height of the bars are fair readings. For someone slipping on most days, the hill barely moves as they improve; a fairer measure for them is an open question for the owner (hours between slips is the leading idea).

**How sure this is:** no study tests charts in a porn-quitting app, and the research passes read mostly abstracts and summaries; the books themselves (Tufte, Few, Knaflic) were not read in full. Logging with feedback is well backed (Harkin 2016, 138 trials, mostly health goals; Michie 2009). Reading accuracy by chart shape is well replicated (Cleveland and McGill, Heer and Bostock). The thresholds and sizes above are our judgment. Mood tracking has reported harms in depression and bipolar (JMIR Mental Health 2025), which is a reason not to push this page at anyone. A calendar of shapes and a field of feelings read less exactly than bars; they stay because each has its counts in words beside it, and they are what make these look like Daybook. The store pictures are polished marketing, not real logs.

**How this helps Daybook earn or grow:** the free cards are why a person keeps logging and speaks well of the app, and the flames and the field are the pictures worth showing in the store. The paid cards show their own chart faded with the ask under it, and the ask is not made in the hours after a slip or an SOS.

**Steps, with effort:**

1. New rules in `packages/core/src/pattern-cards.ts`, with tests. _Medium._ Done.
2. The deck and the charts. _Medium._ Done.
3. A look on the web: full log, thin log, first week, locked, slips getting closer, slip today, Week and All, light and dark. _Medium._ Done.
4. A look on the iOS simulator in a release build, then shown to the owner. _Medium._ First set: not good enough. Second set: cards 1, 5 and 6 good. Third pass at 2, 3 and 4: 2 and 4 good; 3 liked in idea but could not be read; a row of flames looked like clip art; the owner picked fireflies from sketches. All six merged November 1, 2026 with fireflies; on seeing it in use the owner did not like it, so card 3 is being replaced by the flame with counts. Done.
5. Merge once the owner says so. _Low._ Done, November 1, 2026.
6. Open, for the owner: the hill for someone slipping on most days stays as it is unless the owner picks another measure (hours between slips is the leading idea).

## Today's sky, cleared (the owner, November 1, 2026)

The owner, looking at the store picture: too much text, it covers the flame, and the flame sits too high. Gone from the sky: the date, the "I am ..." line, "Pull for journal", "Still Saturday's log" and the ring of seven. Kept: Support, the count, the level. The flame is about a tenth bigger on a tall iPhone, the torch and the beacon stand lower, between the number and the level, and a short message now sits right under the clock, above the flame.

Where the rest went: the journal still opens by pulling Today down, and from More; the lessons ring is a row on Learn; who I am becoming is at the top of My plan, in the weekly review and on Good night. What got harder to find: nothing on Today now teaches the pull to the journal, and nothing says a day before the rollover hour is still logged as yesterday.

**Where it is (November 1, 2026):** merged and live on the web. Version 1.3.0 with build 8 was submitted to App Review on the night of November 1, by the owner's word, and shows Waiting for Review. It carries the autumn icon, a What's New that names the new Pattern, the new `ios63` and `ios69` pictures and the new search picture, and the review note now says the first eight lessons. The header picture stays as it was, and the Duo pictures are held. Release is set to automatic after approval, as 1.2.1 was, though `docs/launch.md` says manual, so it goes live when Apple approves it.

## The listing: few people see it, and few tap (the owner, November 1, 2026)

The owner: "Quit Without Shame" makes a person feel the shame it names, and the listing should say Daybook is science-based. Asked whether "porn" should go in the name: "Keep porn out of it", so it stays off the purchase list. **Decided:**

- **Name:** `Daybook: Master Yourself` (was `Daybook: Quit and Stay Free` until 1.3.1, the owner, November 2, 2026). The home screen still says Daybook.
- **Subtitle:** `Quit porn, live your potential` (the owner wanted it about reaching their fullest potential; 30 letters is the limit), so the search card still says what the app is for. App Review 2.3.7 bars unverifiable claims in a subtitle.
- **First picture:** `Quit and stay free`, with `Built on research. No ads.` under it. "Built on research" is true of the lessons and the tools; nothing has tested Daybook itself.
- **Search picture:** `Quit and stay free`, with `private help built on research` under it. It used to say "changing a habit".
- **"Without shame" leaves the listing and the public pages:** the description's first line, About, the guides, support and the testers page. The app keeps treating people that way.

**The numbers (App Analytics, October 2 to 31):** 137 impressions, 126 of them from search, down from about 60 on October 26 to about 10 a day. 11 page views. 3 first-time downloads and 1 redownload, some of them the owner's. So 8% of impressions tap (exact 95% range 4% to 14%), about 1 in 4 who open the page download (6% to 61%), and 2.2% of impressions download (0.5% to 6.3%). A vendor figure of about 3.8% for impressions to downloads is inside that range. Apple's own benchmark says it has too little data.

**What that means.** The sample cannot show the listing is failing. The clearest problem is traffic: at 10 impressions a day, even 10% is one download a day. The name is the heaviest search field by vendor consensus, and "porn" stays out of it by the owner's choice, so the words people search for rest on the subtitle and keywords. Traffic stays the thing to watch after this ships. No study tests shame words in a store listing: dropping them is a judgment, supported by research on shame as a barrier to seeking help. Telling 1% from 4% between two listings takes about 425 impressions each. Apple's page tests cover icons and pictures, not the name.

**Still to check.** Whether impressions come from people looking for something else: `journal`, `sober`, `clean` and `habit` are in the keywords. Apple shows no per-keyword numbers. Competitors' exact wording on a phone, since research could not open their listing pages. Google Play's listing still has to change when it is next touched: `docs/launch.md` has the new words.

## Version 1.3.0: the QA before the new build (November 1, 2026)

The owner approved the build and the submission, with one QA session first. Walked on a release build as a new person, someone on the day of a slip, a mid-way log, a long log with a tip and a full log, in both themes, with one read of the code since build 7.

**Found and fixed:** the rings on the Sunday review's foundations page were squeezed on top of each other; the first card could say "0 of the last 7 days" when the week before was better, against its own rule; slips a person said they had while away, and days away that Daybook does not know, counted as no-slip days on the first card, and unknown days could read as a harder stretch; "Longest stretch" on the hill could differ from "Longest run" lower on the page; a sentence about riding out opened the wrong card; "No reason picked" showed for a stretch with no entries, and "chose something else 0 times" on What helps you; the review's hours chart ran past its card in a wide browser; "Hard hours" could run off the screen for morning hours; a log of exactly 7 days labeled its first day "7 days ago" and not Day 1; someone who sleeps by day lost their lesson and check-in to the night rules through their waking hours.

**Left as it is:** the hill's left label says "7 days ago" and "30 days ago" when the first day shown is 6 or 29 days back, which reads naturally and matches the store picture. "0 of 1 slips" in My numbers stays, because the golden tests freeze those words.

**Merged by the owner's word for this build:** Riding it out as the flame with a plain row of counts. **Not in this build:** Obsidian, which waits for the owner's iPhone test.

## Version 1.3.0: the final walkthrough (October 31, 2026)

The new look of the lessons, the fire that moves at its tips, the wind-down rebuilt and the store pictures were merged together by the owner's word, and the public guides
were corrected and merged. Walked on a release build on two iPhone sizes as a new person, someone 40 days in, someone on the day of a slip and someone about to graduate.

**Found and fixed:** graduation came up blank on iPhone, because two saves undid each other forever (the store put its live copy back to the last rendered one after each
render); the cap covered the eyes or floated off the head on most forms; a first lesson's glow was cut in a straight line; an off button in a lesson showed its words twice;
"tap again" on the setup pledge stopped working after four seconds.

**Merged November 12, 2026 (the owner: "let's finish it you do it", WP18):** iPhone tips outside the United States, from `claude/clever-villani-6a3f09`, brought onto
Daybook Pattern. The storefront rule is core `tipWaysFor` and `webTipStorefront`; the tip sheet, the Daybook Pattern sheet and the sync card never mention paying on the
web off the US storefront. What the owner sets in App Store Connect is launch.md step 10. Follow-up before the UK, Australia and New Zealand: the crisis line for the
phone's region (988 is US and Canada only).

## Rekindle: the Next time page and the day and time control (the owner, November 1, 2026; merged with setup once the owner had seen it on the simulator)

The owner: the page that says "I will open SOS" "just looks like not well designed", and the control that changes when it happened "is kind of buggy. And it works well, but maybe we could improve the design a little bit."

**Next time, the design choice.** The big red button was the problem: it looked like an alarm on a page about hope, it pulled against That is my plan, and the page had no spirit. The purpose stays what it was (a plan already made, in one easy move). The page is now three things:

- The person's sentence, in two beats: the when quieter, "I will open SOS." in full ink, with SOS in its own color. Left, because it runs past two lines.
- The flame, big, in the open middle, saying in a cream bubble "I will remind you tomorrow night." That is the same promise as "Daybook brings it back", said by the one who keeps it. It says "tonight", "this evening" or "tomorrow" by the plan's hour (core `talkBackWhen`).
- That is my plan, with Choose another and Skip on one line under it.

SOS is one tap away in the top bar, where it is on the rest of Rekindle, and it comes back to this page. `SosBig` is gone. This changes the middle of step 5 in the section below; the plan and its words do not change.

**The control's bugs, reproduced on the simulator before the fix:**

1. Save while a wheel was still turning threw the turn away: the wheel was on :26, and it saved 11:22. A wheel only told the sheet when it stopped.
2. A slow drag let go with no flick stopped between two rows and stayed there.
3. A day picked far back was off the row when the sheet opened, so no day looked picked (the row had a scroll reference nothing used).
4. A time ahead of now was a dead end: a greyed button that read "Pick an earlier time". At 1 AM, reaching for 11:40 PM last night always landed there.
5. The dim slid up with the sheet as one hard edged block, and the handle on top dragged nothing.
6. The saved pill on the hold page left out the day after a slip moved to another one.

Seen in the code or the pictures as well, and fixed: after midnight the note said "counts for yesterday" about the very day Today is on; numbers jumped between sizes as they crossed the band; the day row was cut off inside the sheet's margin; a morning's four quick picks wrapped to two rows; "Just now" could lose its mark when the minute changed.

**The fix and the look:**

- The row in the band counts from the moment it gets there, so the moment at the top is always what Save saves. A wheel always comes to rest on a row, and the numbers grow into the band smoothly, on the native side. The wheels roll round like a phone's own clock (on the web they end, to stay light).
- Nothing is refused (core `whenPast`, tested). Just ahead of now, under an hour, is a slip of the finger, so it turns back to now. Further ahead today means the last time the clock said it: at 1 AM, 11:40 PM is yesterday, and the day row follows. A day tapped that would be ahead goes to now. The whole last month is offered to everyone, also before the person started (the owner, November 2, 2026, after trying it on a person who had finished setup that day: "it needs to let me log in the past"). That reverses "the day strip offers days before the person started", listed as a small fault in an earlier review. A log there does not change the gentle or strict count (Day 1 holds); on step down a slip there truly is the last slip, so its hours count from it.
- The note names the day ("After midnight, so it counts for Sunday."). The row goes back a month instead of two weeks, and the month is gone from it (the moment says it).
- Less on the sheet: the moment big at the top left with an X by it, as our other sheets have, no Cancel and no handle (the rule against a link that only closes). Quick picks are plain words in one row that scrolls sideways: Just now, 1, 2 and 3 hours ago, and Last night from the rollover to 6 PM (the owner, November 2: "quick options 1 hour two hours ago etc"). The days have no boxes, only the picked one is filled. The dim fades while the sheet rises. The pill has one icon and the same quiet fill as the saved pill.

**Choices made on the owner's behalf, to look at:** the hour's limit between "back to now" and "the last time it said that"; "Yesterday" at 1 AM for 11:40 PM (true by the calendar, even though Today is still on that log day); keeping quick picks at all (one tap under stress is worth the row); and a hand-built wheel over Apple's own (`@expo/ui` has one, but Android and the web would still need this one, and it would drop the app's type).

**Checked:** a release build on the iPhone 17 Pro simulator: Already happened, the hold's Change time and the entry sheet; light by day, dark by day and night; an earlier day, a time ahead, and 1:10 AM with the clock shifted. **The short iPhone:** a release build on the iPhone SE simulator (375 by 667): the sheet in light and dark fits with Save at the bottom, a time ahead rolls to yesterday, the saved pill names the day, and Next time keeps the flame big with both choices low. With Reduce Motion on, the sheet fades in instead of rising and works the same, and the flame's words on Next time are there at once. Not checked: Android, and haptics and speed on a real phone. Pictures: docs/rekindle-review/when-and-plan-before.png, when-after.png, plan-after.png, se-when-light.png, se-when-dark.png, se-plan.png.

**Business:** nothing locked and no ask nearby. It earns by keeping people, and a slip is when they leave.

## After a slip: every way in reaches Rekindle, and the plan names Daybook's own tools (the owner, October 31, 2026; built, and merged once the owner had seen it on the simulator)

The owner: planning a slip and coming back to say it happened skips Rekindle, "the most important" part; the app suggests a ton of
things that have nothing to do with it and never SOS or the journal; and "Next time, what will you do instead?" may not help at all.

**The purpose:** the person leaves believing they are still good, with the next hours and the next hard moment in Daybook's hands.

**What the research supports** (the notes are in the chat; almost all of it is smoking or alcohol, and nothing tests a last screen after a slip):

- Falling confidence and "feeling like giving up" speed up the next lapse (Shiffman 1996; Gwaltney 2005; Kirchner and others 2012). Guilt
  alone does not. So the hope comes before any question, on every path.
- Kindness after a failure raises the effort to improve (Breines and Chen 2012; Adams and Leary 2007). Observed shame predicted relapse (Randles and Tracy 2013).
- The next hours are the risky ones (lab and real-time smoking data; no numbers for porn). Today's last page looks only at a far-off "next time".
- One if-then plan works better than many (Verhoeven 2013), with a replacement and no "I will not" (Adriaanse 2011), from the person's own
  cue. It is lab evidence, and nothing tests a plan made right after a lapse.
- No study shows that "if the urge comes, open SOS" cuts lapses. That part is a judgment: it is one easy move, always the same, that Daybook can bring back and open with a tap.
- Of 170 porn-recovery apps, diaries were the best-rated feature, and only 4% had a panic button (PMC9614626). The quit apps found have a counter and a reset, and no comeback.

**The holes found:**

- The look back asks up to three questions and shows a chart before anything kind, then asks how they feel a second time, and skips the hold. Closing partway writes no slip.
- A new slip in the entry sheet skips the hold. Changing an entry to Slipped there reaches no Rekindle at all.
- A slip logged from Already happened after a go-ahead still gets "Did you go ahead?" on Today later.
- The last page offers five moves, none of them in the app, in the person's lowest moment.
- My plan says the slip plan shows on Today after a slip. Nothing shows it.

**The new flow,** one page per step, and the X keeps what was given:

1. The hold, from every way in: Already happened, SOS, the pause, the entry sheet (new, or changed to Slipped) and the look back.
2. How it feels now, and its answer.
3. After a go-ahead with a number: "You expected 8. What did it really give?", one page, with their own record. "What did it cost?" and the second feelings page go.
4. What was going on just before.
5. **Next time, as a plan already made:** the sentence is the page's heading, "When I feel lonely or low late at night, I will open SOS.", with the SOS button itself big in the middle (a tap opens it) and when Daybook brings it back under it. That is my plan, or Choose another: its own page with the tools that fit that situation (the journal, Reach a person, Breathe, Go to bed, Move), what held before first, and the person's own words.
6. The finish by the fire, "You came back.", with one door for the next hour chosen from how it feels: still pulled, SOS; like giving up, My reasons; ashamed or angry, the journal; late at night, Go to bed. Using it counts as the one small thing.

A plan comes back at its hour as it does today, and now a tap opens its tool. Today's after-a-slip card and the entry sheet offer the same door, with "I did something else".

Picture: docs/rekindle-review/mock-new-pages.png (the mock the owner approved; in the build the plan became the heading, because a heading above a quote said the same thing twice).

**Business:** nothing locked, no ask nearby. It earns by keeping people, and a slip is when they leave. It also teaches SOS as the one reflex, and the journal gets used. Points rules do not change, and nothing earned drops.

**Steps, with the effort each needs:**

- [x] **High.** Core and flow: the look back saves the slip at once and hands to the hold; its Undo puts everything back; a go-ahead is settled once the hold is done, so it is never asked twice; the entry sheet's two paths reach the hold, and changing an entry keeps what it earned. Tests.
- [x] **Medium.** The expected-against-real page, the new last page, Choose another, the finish's door, the Today card, the entry sheet, plans that open their tool. Tools first in Talk it through's moves.
- [x] **Medium.** The words: the slip plan's starting step (with `normSettings`, and the golden fixtures by hand), My plan's stale line, the Sunday story, the faith page's line, and the slip lines of lessons 3, 5, 6 and 32.
- [x] **Low.** docs/design-standards.md ("A slip always reaches the comeback"), the App Store image 03-slip.
- [x] **Medium.** Web and iOS simulator, light, dark, Reduce Motion; a release build shown to the owner. Not merged before that.

**Also changed while checking it:** the fire on the hold and the finish gives up height on a small phone, so the hold button stays on the screen at 320 by 568 (it had fallen under the fold); a sentence's last word stays with the one before it; Undo of an entry changed to Slipped says only "Changed back.", with no points notice; the entry sheet offers the next-hour door only on today's slip; a plan at its hour sits right under Already happened and Planning a slip?, and the hard-hours line then says "You have your plan."; the fire's glow reaches under the clock with no hard edge.

**Gone for good:** the chart of expected against real, "What did it cost?" and the second feelings page.

**Not checked yet:** VoiceOver and Android. A synced plan with the new `sos` or `journal` move on an older app version reads "do what I planned", since that version does not know those moves.

Left on purpose: what the SOS tools tell a person to do (walk, cold water, phone away: the tool is the app), and the roughly 24 lessons whose "What to do" card names something outside the app and not about a slip (the lessons chat is in those files).

## The shape of the day (the owner, October 31, 2026)

**Narrowed by the owner (October 31, 2026):** four hours after liking this, the owner said of the finished day, in another session: "none it's good as is" (see "When the day is finished"). Asked which parts still stand, the owner kept three, all _medium_, on a branch from main and shown on the simulator as a release build before any merge:

1. At night, Goodnight takes the big card instead of an unread lesson (`dayRhythm`, `stopTiles`).
2. On the night of a slip, the lesson and the check-in go quiet, leaving only the night's one step. Nothing earned changes.
3. A count of Goodnights finished, in `PULSE_KEYS` and on the privacy page in the same change. The server refuses a new name until the sync service is deployed, so it needs a deploy to count.

**Built and merged, November 1, 2026 (after 1.3.0 build 7, so it ships in the next build):** all three. Picture: `docs/today-review/day-night-rules.png`. A slip night whose Goodnight is done says "Rest well." and not "All done", since the lesson and check-in were set aside, not done. On the iPhone, the card sat under two rows and behind the tab bar on a normal night, so the owner chose (November 1, 2026) to order the line as what is done, then the card, then what is still open (core `lineOrder`). Still open: until the Sunday review is done on a Sunday night, it holds the big card and Wind-down stays a row.

The rest below is not being built: no sleeping flame on Today, no "Cannot sleep?" row, the stop keeps the name Wind-down, the check-in is unchanged, and no confidence question, day 50 or switch for turning a stop off. It stays as the record.

**Where it is:** the owner liked it as drawn (October 31, 2026), so the check-in stays earlier and ends in Done. Nothing built or merged. The pictures predate the updated tab bar, which is not part of this. Pictures: `docs/today-review/day-shape-1-the-day.png`, `day-shape-2-the-night.png` and `day-shape-3-hard-and-long.png`, from the real web app with a throwaway prototype, on top of the wind-down branch.

The owner: "Is that the right thing to have them do? Is that what's going to help them the most? Should we do something different?"

**The view:** three things a day is fine. What is wrong is what the day counts, what it pushes at night, what the check-in gives back, and what happens after day 49.

**What the code says:** the three stops are the same on day 1 and day 300. An unread lesson stays the big card at 11 PM. The check-in's numbers change nothing on Today. There are 49 lessons, then "Read again" for 5 points. Nothing records how many people reach Goodnight.

**What the research says** (no study tests this routine; nearly all of it is smoking and alcohol, read mostly from summaries): check-ins are not a treatment on their own (McCarthy 2015). Lower day-level confidence foreshadowed a next-day lapse, and daily stress did not (Shiffman, 305 smokers). More lessons did not mean more change (Rooke 2010). The one porn trial, Hands-off (Bothe 2022), lost 89% of its program group. Same-day coping after a lapse cut a second lapse that day (Kirchner, Shiffman).

**What is drawn:**

1. The lesson is the morning's card. The check-in is offered early and ends in Done, so bed holds only Goodnight.
2. A confidence question takes the place of stress, and the check-in gives back one true line from the person's own log.
3. An urge ridden out shows on the day's line.
4. From the wind-down hour, Goodnight takes the card, and an unread lesson "can wait for tomorrow".
5. After Goodnight there is no "All done": the flame sleeps on Today until morning, with "Cannot sleep?" under it. This is the "Asleep, and it asks" option in "When the day is finished" below.
6. The night of a slip: one door for the next hour and Goodnight. The lesson and the check-in are gone until tomorrow.
7. The morning after a low answer, a plan for tonight comes first, once. This is the first time an answer changes what Today offers.
8. When the lessons are finished, the person's own words take the card, and re-reads stay in Learn.

**Chosen over "Two stops" (below):** both end in the sleeping flame. Two stops puts the check-in straight before Goodnight, which is the shortest day. This one keeps it earlier, because for someone whose hard hours are at night, three numbers in bed with the phone in hand is the door to the danger. Its cost: a check-in not done by evening is more likely to be missed, and Pattern reads those numbers.

**Risks:** the owner turned down a merged Bedtime on October 25 without saying why. "A reason to open at night" may be harm, since the phone is the means. Stress stops being asked, so its charts stop growing; old days keep theirs. The numbers in the pictures are drawn, and the line that comes back needs a rule for when it is true and hopeful, and for what shows when it is not. A long-term flame like the sun sits in a daytime sky at 11 PM on Today, as it does now.

**Steps once chosen, in order:** the count for Goodnight and for switching a stop off, with the privacy page (_medium_). The wind-down merges, then the flame motion (_high_ for its points, already built). The rules on Today in `dayRhythm` and `stopTiles` (_medium_). The confidence question and the line that comes back (_high_: it touches what is stored and charted). Day 50 (_medium_). Each is shown on the simulator as a release build before any merge.

**Helps Daybook earn or grow:** the line that comes back is what `patPreview` can lead with. A day that gets lighter, and a sleeping flame, are worth a rating and a short video. No ask is added.

## The wind-down: put your flame to bed (the owner, October 31, 2026)

The owner: "look at wind down, is it contributing to the app, what does the app need, give me your ideas or do a redesign and have me
review it". **Where it is:** merged for 1.3.0 by the owner's word (October 31, 2026).

**What was wrong.** The one big daily moment in the app had no flame in it: a moon icon in a tinted circle, three cards the same size, "0 of 5
done" at the hardest hour of the day, a list that paid 10 points hidden in a fold while the act itself paid 5, the phone line buried first among five
ticks (and ticked with the phone in hand), and a Done that went back to a bright Today with the phone still in bed. It was a chore on the list.
Keep it, change its job: it is where the person does the one thing the research backs, and watches their flame rest.

**What the research says** (direct evidence on this habit at bedtime is thin, so these are mostly from sleep and habit work):

- The move is the phone out of reach, not a checklist. Bedtime use and a phone in the bedroom go with worse sleep (Carter 2016, a meta-analysis of
  observational studies, odds about 2). No phone for 30 minutes before bed gave faster sleep, less arousal and better mood (He 2020, a pilot trial, n=38,
  unblinded). Two weeks with no screens after 9 PM: earlier sleep (Perrault 2019, pre/post, n=569).
- End of the day is when most say they use (about 71% of 488 students, self-report: PMC7835260). No study with time stamps was found.
- Change the setting, do not resist in the moment: media desires had the highest rate of failed resistance (Hofmann 2012). If-then plans help, and the
  measured size is probably inflated (Gollwitzer and Sheeran 2006). No trial of them for this habit was found.
- Identity words beat action words in field trials (Bryan 2011, voting). Evidence for this habit: none. "Votes for your identity" is pop science.
- Myths not to build on: "willpower runs out by night" (Hagger 2016, 23 labs, about zero) and "blue light is the problem" (Duraccio 2021, a trial: Night
  Shift made no difference). So nothing here is a filter or a dim mode for its own sake.
- Crafted apps: Apple's Wind Down is one object on a dim screen, one tap in, and only offers actions that help sleep. Pokemon Sleep and Finch make the
  character going to sleep the nightly act. Not copied: Forest's tree that dies when you leave, Duolingo's guilt, any sleep score. No independent
  evidence was found that tucking in a character helps people keep at it; that part is a bet on soul.

**What was built:**

1. **Medium. One page, one act (`NightPage`, components/goodnight.tsx; app/wind.tsx).** "Put your flame to bed. Phone on its charger, away from your
   bed." The flame big, the check-in row only while it is open, Before bed and Thoughts loud? as two quiet ways in that open a sheet (nothing pushes the
   flame), and Goodnight. The hint and the "0 of 5" are gone.
2. **Medium. The flame falls asleep (components/night-flame.tsx, core `figAsleep`).** It blinks twice and its eyes close, where it stands. The light in
   the small house goes out, the moon rises, z's drift up, and it breathes in for 4 and out for 6 on the one breath curve. It never gets smaller. All 60
   levels have the same face, so this works for all of them. The Sunrise form, whose bottom fades, tucks behind the hill. With Reduce Motion, it is still.
3. **Medium. The words say who they are becoming (core `bedWords`, `phoneNights`).** "Down at 10:17 PM. That is 21 nights." (a count that only grows, and
   never "in a row"), then their own sentence from setup. After a slip today: "You came back to this tonight. That is the part that lasts."
4. **Medium. No Done, and it stays.** The screen dims after about 9 seconds and any touch brings it back, so a person who picks the phone up at 2 AM
   finds a sleeping flame and the plan for a loud night, not a bright Today. The X closes it. If the day turns over while it is open, the flame wakes on
   "Good morning" with Start the day, as its new form if Goodnight took it to a new level. Opened again the same night, it is already asleep.
5. **High (points). Goodnight is the wind-down (core `windCounts`, `phoneAway`).** It sets `p.wd`, on time or late, so Goodnight earns the 10 wind-down
   points, and the quest, badges and Sunday goal count it. A late night counts because that is when it matters most; an afternoon nap does not. A tick
   taken back later never takes it away. It only adds: nothing earned before changes, and no golden fixture changed. This changes what the owner saw on
   October 25 only in part; see below.
6. **Medium.** The check-in's last page has the same flame, and its Goodnight ends on the same page. SOS "Go to bed" ends there too.

**Not the October 25 Bedtime.** The owner turned down a merged Bedtime screen then ("nope i don't like it just put it back"; branch `bedtime-redesign`)
without saying why. That one merged the check-in into rows on one screen and guessed sleep. This one leaves the check-in as its own stop with its
sliders, and guesses nothing. If the owner's reason was something else, it may apply here too: ask.

**How it helps Daybook earn and grow.** A daily ending people want to see, a reason to open the app at night, and a picture worth showing: the flame
falling asleep is the best short video the app has, and it fits a store image. The strongest paid line it opens is below (4).

**Checked:** format, typecheck, all tests (3,024 core, 131 api), 14 of 14 story days. On the iPhone 17 Pro release build: the whole walk by hand (Today, Wind-down,
Thoughts loud?, Done, Goodnight, the words), levels 1, 30 and 33. On the web: the same, Before bed ticks, the small phone (375 by 667), Reduce Motion, a
slip day, the check-in's end, the morning. **Not checked:** a real phone, VoiceOver, Android.

**Ideas for after this, in the order I would do them (none built):**

1. **Plugging in is Goodnight.** _Medium; needs a real phone._ With `expo-battery`, the flame notices the charger: plug in, it settles, its eyes close. The
   physical act the research backs becomes the button. The simulator has no charger, so it cannot be shown there. No word leaves the phone.
2. **The flame asleep on Today until morning.** _Medium._ After Goodnight, Today's flame has its eyes closed, and it wakes on the first open of the new
   day. Wait for the flame motion work to land first; it touches `hero.tsx` and `big-flame.tsx`.
3. **The reminder offers the moment.** _Low._ The wind-down reminder is off by default and rarely seen. For someone whose hard hours are at night, offer it
   once, warmly, from the hard-hours line on Today. Words say nothing of what Daybook is for.
4. **Phone down, in Pattern.** _Medium; the paid line._ "On nights the phone went down, you logged 40% fewer urges the next day" from the person's own log,
   once there is enough of it. A true line to lead `patPreview` with: this is what Daybook Pattern sells. Never a promise, and never when it is not true.
5. **One line for tomorrow.** _Medium._ Five minutes writing a specific to-do list at bedtime meant falling asleep about 9 minutes faster (Scullin 2018, a
   sleep-lab trial, n=57). It is also hope. Held back: the owner said on October 25 there were too many things to fill out at night.

**Left for the merge (low):** words that still say checklist: `ROUTINE` "The checklist for the hour before screens go off." and the quest hint "Finish the
wind-down checklist on 3 nights." in `legacy/core.js`. The golden fixtures hold them, so they change by hand with the fixtures, in one commit. A line in
docs/design-standards.md, "Endings", for the night page. `FitArt` runs to its floor on a page with a Dock when anything overflows; the night page no longer
uses it, and other pages may still hit it.

## Lessons that do not look made by AI (the owner, October 30, 2026)

**Where it is:** merged for 1.3.0 by the owner's word (October 31, 2026). Pictures: `docs/lessons-review/`
(`lesson-combo.png` and `lesson-questions.png` are the choice; `lesson-A.png` and `lesson-C.png` are where it came from; `built-day.png`, `built-night.png` and `built-small-phone.png` are what was built).

**What the owner chose:** A and C together, with two cards kept from C.

- One thought at a time, on a sky that goes from night to day as the lesson goes on, with one flame that rises and glides between cards.
- The flame says the key lines in a cream bubble. No small labels and no icon blob. The cover is the flame, the title and Quick or Full. Next stays at the bottom.
- Kept from C: the full sun answer card (dark Next, flame) and the solid violet number card (giant sun yellow number, no sky, no flame, yellow Next).
- Questions: bright pressable answers with a lip, fixed in place. The flame sits between the question and the answers and says the comment. The right answer turns green and the rest go quiet. A wrong pick lets the person try another, and they can move on after any pick.
- At night the journey ends at a warm dawn, not bright day.
- How it is built: a palette override through `useTheme` (`PaletteOverride`, `lib/lesson-look.ts`), one flame that glides (`components/lesson-flame.tsx`), and short beats per lesson and card (core `lesson-beats.ts`), with the original words one tap away as More. "Behind this" notes stay as they are.
- Choices made while building: Back moved up beside the progress line, so Next is full width as in the pictures. More sits just above Next on a card, and in the flame's bubble on a question, so Next never moves. The Next after a wrong pick stays on, as the plan says (the picture greys it). The "Part 1 of 3" line on the cover is gone. A real picture (a chain, a wave, a loop) stays on its card. A safety line stays on its card and never moves to More.

**From the same walk:** what happens when the day is finished was looked at and left as it is: see "When the day is finished" below.

## When the day is finished (the owner, October 31, 2026)

**Decided (the owner, October 31, 2026): "none it's good as is."** The day stays Lesson, Check-in, Wind-down, and Today after a finished day stays as it is, with no asleep flame on Today and no new row. Nothing was built. This covers the idea of a sleeping flame on Today too, so it does not come back with the flame motion work without the owner asking. The wind-down rebuild is a separate review and is not settled by this. Everything below is the record of what was looked at, kept so it is not worked out again.

The first three options are in `docs/today-review/day-finished-options.png`; the newer ones are below.

**The owner on those options (October 31, 2026):** none is a clear yes. A is the closest but "doesn't really look that good", and the current screen looks bad. A separate home screen is also hard to justify: on the usual routine, a finished day means the wind-down is done, so anyone on this screen has already said Goodnight and picked the phone back up. The owner is open to changing the day itself: bring the journal in, swap stops, or remove the wind-down entirely.

**What the code says:** the wind-down counts as done once the phone-away time is set, and today runs until the rollover (4 AM by default). So the finished screen shows from Goodnight until 4 AM, unless the wind-down is switched off for that day. The check-in and the wind-down both end in the same Goodnight, so they are close to one stop already. The wind-down branch puts the flame to bed, big and asleep, with the person's own sentence (`bedWords`), so A's bigger flame and sentence would repeat it minutes later.

**The wind-down session finished (merged for 1.3.0).** It keeps the wind-down and changes its job: the flame falls asleep on Goodnight and the page stays, dim, so someone who picks up the phone at 2 AM finds that page. Today is reached only through its X, or on a new open if the app was closed. So the question moved from "what does a finished day show" to "what should the day be".

**What each option costs (code map):** the stops on the line are built for today only (`dayRhythm`, `stopTiles`). Points, badges and Sunday goals read the raw day records, so changing the line cannot change an old day or anything earned, and no golden fixture moves as long as `rhythm()` is left alone. Making the journal a stop costs more: its entries live outside the days and it counts toward nothing. The same is true of the wind-down's scoring: on `main` Goodnight sets only the phone-away time, and the wind-down branch makes it count.

**What the research says** (no trial of any of this exists for porn; full notes with links are outside the repo, in the session's notes folder as `day-stops-research.md`):

- A short daily check-in is safe and mildly useful, and long forms, not frequent ones, are what wear people down (Buu 2020, McCarthy 2015, Eisele 2022). Moderate.
- It works better when it feeds something back: monitoring with goals or feedback beat monitoring alone (Michie 2009, Harkin 2016). Moderate to strong, mostly outside addiction. Pattern is that feedback, and its comparisons need check-ins, so a daily check-in stays.
- Journaling helps a little on average, and the benefit faded by a month in addiction treatment (Frattaroli 2006, Meshberg-Cohen 2014). Writing more often did worse in one gratitude study (Lyubomirsky 2005). So it stays a choice, and is not a duty at night. Moderate that the effect is small.
- Fewer required things is a reasonable inference and no more: mental health apps keep very few people (Baumel 2019), a missed day barely hurts a habit (Lally 2010), and nothing compares one daily task with three. I Am Sober, the closest rival, has two bookends. No app found has three stops in a row. Weak.
- An intact streak raises later activity and a broken one lowers it, less so when it can be repaired (Silverman and Barasch 2023). Unfinished tasks nagging at people (Zeigarnik) is not supported (Ghibellini and Meier 2025). So a day should be finished by a small amount, and a miss should cost nothing.

**The options for the day** (`docs/today-review/day-stops-options.png`, drawn at 2 PM with the lesson done):

- **Two stops (recommended).** Lesson, then Goodnight. The Goodnight stop opens the check-in with its own sliders, one thing at a time, which already ends in bed. It is the shortest day that keeps Pattern fed and the one act the wind-down research backs. The journal is a quiet way in on the night page, for those who want it, with no points. **The risk:** the owner turned down a merged Bedtime on October 25 without saying why. That one put the check-in into rows on one screen and guessed sleep; this keeps the screens apart and joins only the stops on the line. If the reason was that these should be two things, this is wrong too.
- **Keep three.** Lesson, Check-in, Wind-down, with the new wind-down. The safest, and the most to do in a day.
- **The lesson is the day.** One stop, so the day is finished by the small minimum the research favors, and in daytime the finished screen makes sense. Tonight is offered in a quiet row. **The cost:** with no pull toward the evening, check-ins and nights will fall, and Pattern and the phone-down habit go with them.
- **Journal in.** Lesson, Journal, Goodnight. The owner's idea, and the warmest. Not recommended: it costs the sliders Pattern reads, needs the most code, and asks for writing at night, when the owner said on October 25 there was too much to fill out.

**The options for after Goodnight** (`docs/today-review/day-night-options.png`), which hold for any of the days above. The sleeping flame was drawn with the wind-down branch's art:

- **Asleep, and it asks (recommended).** The flame's eyes are closed and the page is dark until the first open of the new day, with one low row: "Cannot sleep?", to the plan for a loud night. The person here is awake with their phone, so this is the care they need, and a sleeping flame says "rest" without a word of shame.
- **Asleep on Today.** The same, with the day's line on its side in place of the row.
- **Nothing special.** Today stays as it is, with no words. Goodnight is the moment. The least to build, and it leaves a bright page at midnight.

All of these replace the "Flame takes the day" option above, which was the same screen zoomed in. Where a finished day is reached in daylight (the wind-down switched off), the words stay plain and the page light.

**The order it would have taken (not happening, see Decided above):** the wind-down merges first, then the flame motion, since both touch `big-flame.tsx` and `hero.tsx`. The stops are _medium_: `dayRhythm`, `stopTiles`, the words and the Goodnight stop. If the journal or a points rule changes, that part is _high_. Then a release build on the simulator for the owner, before any merge.

**What the owner said:** "the all done you need to do that differently it just hides everything underneath the stupid box", and "can we think of a different thing to do when they finish??"

**What the options are judged by:** a finished day is proof of who the person is becoming, and the flame getting stronger is the picture of it. It must not feel like a reward from a game. Already happened, Planning a slip? and SOS stay in plain reach, and nothing sits on top of anything.

- **A. The flame takes the day (recommended).** The line through the day lies on its side: the same marks and the same squiggle in one row under the two quiet buttons, each stop still one tap. The sky takes the room that frees, so the flame goes from 315 to 393 points wide on a 393-point iPhone. The person's own sentence grows on the sky, with "Today proved it." under it. There is no box and nothing to close. Coming back from the last stop, the flame swells to its new size and blooms once, in place.
- **B. A finish screen.** A full-screen moment, once a day, with a button to close it. Not recommended, though it was part of the first idea: the evening already ends in Goodnight (`goodnight.tsx`, the moon and the stars), so this is a second ending in a row, with one more tap at bedtime.
- **C. Tomorrow on the line.** Nothing folds, and a fourth stop names tomorrow's lesson. Hides the least and gives a pull back tomorrow, but the flame does not change, so a finished day looks like any other.

**Words chosen for A, to correct if wrong:** with a sentence, that sentence and then "Today proved it.", adding "Rest well." only at night. With no sentence, "You showed up today." and "That is who you are now." After a slip that day, "A hard day, and you finished it.", never "proved it".

**A risk in A:** the flame is back at its usual size the next morning, when the day's stops come back. It happens overnight with the app closed, so it should read as a new day, but it needs a look on the simulator.

**Helps Daybook earn or grow:** a home screen worth opening at the end of the day. No ask is added.

**The steps A would have taken (not happening):** the words as a rule in core with tests; the sizing in `today-size.ts`; the line on its side in `your-day.tsx`; the swell on return, with a still version for Reduce Motion. All _medium_. Then a release build on the simulator for the owner, before any merge.

## The home screen (the owner, October 30, 2026)

**Where it is:** merged to `main`, after the owner saw it on the simulator. The owner chose the "Now" drawing: the warm card and the line on
the left.

**Built:**

- Your day is on the home screen, with the two quiet buttons right under the flame.
- Hard hours are never a card. The next step in them is still the lesson or SOS (the owner: "maybe just let them know"), so the lesson stays
  the big card and one quiet line under it says the hours and offers a plan. The reminders strip is back under the two quiet buttons, and bigger.
- The iPhone uses Apple's own glass tab bar, with SOS in the separate glass circle iOS gives the search tab: the word in the app's letters and
  warm color, never selected, its press opens SOS. The bar never minimizes. Android and the web keep the bar the app draws, with a round SOS and
  a fade above the bar so nothing is cut in half.

- SOS is pushed on purpose: the word fills its circle, and "Feeling an urge? Tap SOS" sits on tinted glass just above it on Today until SOS has
  been opened once, and again around the hard hours (core `sosLead`). It gives way to the reminders strip. iPhone only for now.

**Open:**

- Whether real hard hours notifications should be Time Sensitive, so they get through Focus. That needs an Apple capability on the app.
- The glass bar has not been seen on a real iPhone, or on iOS older than 26, where it looks different.

## No AI slop: every screen reviewed (the owner, October 30, 2026)

**What the owner asked for:** research what separates a well-built app from AI slop, then go through everything and fix it ("nothing's off
limits"), with a review of every single screen, "doesn't mean every screen needs to be changed". The rules are now in
docs/design-standards.md ("The look"), docs/craft-checklist.md, CLAUDE.md and `packages/core/test/craft.test.ts`.

**Result:** 427 screens and steps reviewed, 308 changed, 105 left as they were, 14 read in code only, plus Today and the shared parts. Today
measured 14 font sizes before and 7 after, Pattern 26 pills before and 0 after. Today: the flame in a sky from edge to edge; SOS is the
round button (the big red one on the page went, the owner may correct this); Your day is one line through the day with the squiggle.

**Choices made for the owner, to correct back if wrong:** no points per day in the Pattern list, no tool count on Learn, every earned badge
shows, the if-then plan stays one tap from the Sunday review's end, Add my reasons on the empty reasons page outside SOS, setup no longer
says "no subscription", the reminders strip moved from above the flame to under the two quiet buttons (it keeps its sun color), the
Move tool's seat or feet switch is a quiet link, most lesson reading cards have no icon, and the stamp in Planning a slip? keeps its capitals.

**Open questions (owner decision):**

1. Planning a slip? runs up to 12 steps. Worth one pass together? _Medium._
2. Should today's day page send people to the full-screen check-in, with its form only for past days? _Medium._
3. SOS's More sheet is two columns of tools with a lip; the standard says one column of rows, which makes it twice as long. _Medium._
4. Should a Pattern page have a flame moment (a good week, say)? _Medium._
5. RiskCard's "Hard hours held" and TalkCard's waiting and plan states never draw: show them or remove them? _Medium._

**Known and not fixed:** a note covers the date and part of the flame while it shows; `useFitRoom` (fit.tsx) can over-shrink a picture when a
`Dock` fills the page; a person's Day 1 and the rest of the app were checked on the web with motion off, and only Today on the iPhone build.

## Whole-app analysis: how it connects, how it flows, and whether it helps (October 30, 2026)

**What the owner asked for:** a thorough look at how everything connects and flows, whether the app makes sense, has an
easy flow, and is genuinely positioned to help people. Analysis only, with questions. Nothing is fixed here.

**How it was done:** five Sonnet agents in parallel (the rules engine against CLAUDE.md, the navigation map, the words
and lessons, positioning and the market, the evidence behind each mechanic), while this session walked a fresh install
on the web at 390x844 (setup end to end, lesson 1, an SOS ride, a slip through Rekindle, Planning a slip, Learn, Pattern,
More), ran the story walk (14 of 14 days as expected, after a Playwright Chromium fix on this machine only), and checked
every claim below in the code. `npm run typecheck` and `npm test` pass (3,028 core tests, 121 API).

### The verdict

The bones are right, and better than the market. SOS, Rekindle and setup are the best-built parts: SOS starts doing
something on the first tap, Rekindle's words ("You did something. You are not something.") meet a person where they are,
and setup teaches the wave, a real breath and the slip-as-data idea in about eight minutes. The free side is genuinely
generous next to Quittr, Brainbuddy and Fortify, which lock nearly everything. The hope-first voice holds in the hard
moments.

Three things undermine it, and they are all fixable:

1. **The app asks before it has helped.** In the first ten minutes a new person meets the account ask (setup), the "Do you
   like Daybook so far?" rating ask (setup end), the Support button (top right of the very first Today), and then, after
   lesson 1, the first badge sheet carries "You earned that. A tip of $5 or more unlocks…". The tip card waits a week
   (`TIP_FIRST = 7`), but the badge and level lines (`tipMoment`) and the Support button (`tipButton`) have no such gate
   (core `support.ts`). A person who has quit many times and feels ashamed is being sold to before the app has helped once.
2. **Two progress systems run side by side, and the old one still resets.** The hero shows "days that hold" (no-slip days
   in a window, which never drops to zero). Under it the old run ledger (`runLedger`, core.js) still zeroes a run on an
   unsaved slip, and its words leak into the comeback: "Run saved. You came back." (seen in the story walk), "Keep
   counting from N, or start fresh?" (sunrise), "A second slip within a week cannot be saved, so a new run starts
   tomorrow" (rekindle.ts). The website promises "89 good days, one slip, all 89 kept". Both cannot be the message.
3. **The flame grows for using the app, not for the spine.** Points come mostly from logging and check-ins. The story's
   made-up person is level 14 (Campfire) with 0 of 45 lessons done. The daily lesson is gated at lesson 4 behind an
   account that earns nothing (only a tip opens sync), so the spine is the one thing a free person loses on day 4.

### What holds up (keep it)

- Setup: 30 pages on the web, every question skippable, the Brief Pornography Screen with a warm reply, the wave page, a
  real 30-second breath, "a slip is data" shown as a chart, and a hold-to-commit review. It ends knowing the plan.
- SOS: breath first, one move at a time, "It passed" always one tap away, the More sheet only if wanted, "I slipped" at
  the bottom of it, and the ending ("You rode it out", +15, what helped, what set it off) is warm.
- Rekindle: the hold, "This is a slip, and you can recover from it. Level 3, 50 points and 1 urge ridden out: all still
  yours", the feeling after with a kind answer each, the situation, one if-then plan. The honest-log badge comes in quiet.
- Today after a slip: the hero keeps the days ("Tonight is logged. Your 7 days stay yours."), the care card sits under
  SOS, every ask is off. The morning after looks like a calm day with one fewer day in the window. That is hope first.
- The words: almost no contractions or hedges anywhere, no "addict" as a label, and the best lines are very good.
- Talk it through: the three honest paths, with the research one tap away.

### The findings, ranked by how much they hurt a real person

Each carries the Opus effort it needs. **Owner decision** marks a choice that is the owner's.

**A. Trust and hope**

1. **Three asks in the first ten minutes** (above). Proposed: give `tipMoment` and `tipButton` the same week gate as the
   card; move "Do you like Daybook so far?" to the first comeback or the first week, not the end of setup; drop the tip
   bullet from the account page. **Owner decision:** the account ask at setup end stays (your rule); the rest. _Medium._
2. **The run ledger contradicts the promise.** Proposed: retire the run as a visible thing. Keep the days that hold as
   the only measure on Today, Journal and My numbers; remove "Run saved", "start fresh", "cannot be saved" and the
   Journal's "Next run starts tomorrow"; keep `longest` as a quiet Milestones fact. The comeback card then says only "You
   came back: N comebacks." **Owner decision**, since you chose keep-or-fresh on October 22. _High (counting)._
3. **Hours since the slip as the biggest number on Today** for 72 hours after a short-run slip, counting up from "Under
   an hour" (hero.ts). Your October 21 call, but it is a count that starts at zero on the screen that promises none.
   Proposed: the days that hold stay the number; hours become the chip. **Owner decision.** _Medium._
4. **The second slip gets the coldest path, and the evidence says it is the dangerous one.** Kirchner, Shiffman and
   Wileyto (2012, about 1,000 real-time lapses): the reaction to the first lapse did not predict relapse; falling
   confidence after repeated lapses did. Today a second slip within 7 days "cannot be saved", zeroes the run, and gets the
   same four pages. Proposed: the second slip in a week gets the most care, not the least: a shorter Rekindle, a line
   that names it ("Two in a week is where most people give up. You are still here."), and a plain door to a person (the
   safe person's text, 988 where it fits, and the "What therapy is like" lesson). _Medium, high where the run changes._
5. **The public pages break the owner's own rules.** `apps/mobile/public/llms.txt:44` still links the GitHub repository
   ("Never link to the code"; the October 23 commit took it off the pages but not this file). `about.html` says "Coming
   soon to the App Store" twice while docs/launch.md says 1.1.0 is live. `support.html` says the lessons are free;
   `about.html` says "No account needed" and "Never locks care behind a paywall"; the app locks lesson 4 behind an
   account. A brand that sells honesty loses more from one visible contradiction than a normal app would. _Low._
6. **Faith: setup says the answer "only changes which lessons come up", and nothing reads it.** `lessonPath()` has no
   filter; the flag only marks the four God lessons, which sit in everyone's path at about day 17. Proposed: filter them
   by the answer (and offer them in Learn), or change the sentence. _Medium._

**B. Flow**

7. **Rekindle has no SOS door** (log.tsx passes no top-right pill, unlike talk.tsx and setup.tsx). Right after a slip the
   urge is often not done; the only way to SOS is the "Still pulled" answer two pages in, which `router.replace`s
   Rekindle away, so the situation and the plan for next time are skipped and that SOS ends on a celebration. Proposed:
   the SOS pill in Rekindle's bar, and "Still pulled" pushes SOS over Rekindle instead of replacing it. _Medium._
8. **Two slip paths never reach Rekindle:** a slip added in the entry sheet (from a day page) and the slips counted on
   Welcome back. Proposed: the entry sheet's slip goes on to the feeling step, no hold; Welcome back stays as it is but
   offers "Talk through the last one". _Medium._
9. **Every open starts with something to dismiss.** In the story's 14 days, 11 opened on a level-up or badge sheet and 9
   closed the "How are you feeling today?" pop. Levels arrive every day or two (60 levels), so "Level up" stops meaning
   anything by week two. Proposed: celebrations only for a new form, a badge, or a comeback; levels inside the bar on
   the hero, no sheet; the day-feel pop only on days with no sheet. _Medium (high where points or levels change)._
10. **The lesson band and Your day duplicate the same stop with the same button** (both from `openTile`). The Fable
    review of October 22 asked for one owner of "next"; two Start buttons remain. _Medium._
11. **The thumb rule in SOS:** "It passed" and More are 36-point circles in the top bar, and "Which thought is loudest?"
    puts its seven chips in the top half with the bottom empty. Proposed: "It passed" as the Dock's main button, the
    thought chips low. **Owner decision** (the SOS passes of October 24 set the bar). _Medium._
12. **Compact Today on nearly every iPhone.** `ROOM_FULL = 832` points; a notched 390x844 iPhone has about 750 to 770, so
    the full layout is only for Pro Max and tablets. The pull-to-journal hint is then never seen; the journal is found
    only from More. _Low to decide, medium to change._
13. **Celebrations never show on the Pattern tab** (`TABS` in celebrate.tsx has no `pattern`), and can show over the
    journal. _Low._
14. **Small things seen on the walk:** the lesson's guess and check can be passed with Next and Finish without an answer
    (so the "one check" is not one); the rode-out page's "What helped?" chips are generic and do not name the SOS moves
    just used; the setup's screens-off page does not show on the web and the review says "Screens off 11:00 PM" as if
    chosen; the "Quit, starting tomorrow" goal gives two Day 1s on the first Today ("TRACKING Day 1" and "Day 1: Oct
    31"); two React DOM warnings in development (`transform-origin` in rekindle.tsx, hearth.tsx, flame.tsx, big-flame.tsx;
    `collapsable` on the talk research page). _Low._

**C. Content and the science**

15. **Lessons that are missing for this audience:** what recovery feels like and when it gets easier (the flat, low-drive
    weeks that read as "I am broken"); partners, and a partner who found out; sexuality after porn; what to do at day 30,
    60, 90 and after (complacency, "I can test myself"). The identity lessons (34 to 37) and the tool lessons (21 to 28)
    come weeks after the person needs them. Lessons 25 to 28 lean on cigarettes, chocolate and calories; about 20 of 45
    proof cards are smokers, dieters or students. The strongest five are 3, 9, 10, 5 and 6; the weakest are 42 to 45
    (programs, alcohol evidence) and 39. Proposed: four new lessons (above), identity moved into week 2, tools into
    week 2 to 3. _Medium (words), and the owner's rule that lessons inspire hope leads._
16. **What the evidence supports most, and the app under-uses:** if-then plans (d about .3 to .65, Gollwitzer and
    Sheeran; Sheeran 2025) are the best-supported thing here, and they are made once and rarely rehearsed. Proposed: the
    hard-hours card and the Sunday review ask the person to say their plan once. A validated measure: the five-question
    screen is already in setup; re-ask it every 30 days and show the score falling, since the trials count reduction as
    success (74% cut use by 70% or more in Crosby and Twohig 2016; only 35% stopped). Practice one calm-state strategy
    daily rather than rotating eight moves (Lopez, Ochsner and Kober 2022). _Medium._
17. **What the evidence does not support or warns about:** points and 60 levels (small, fading effects); "clean" as the
    identity word (Grubbs: moral conflict and self-labeling drive distress apart from use; the app uses "clean" six
    times); a 12x12 feelings grid at the moment of an urge (a design cost, not an evidence point); daily lessons as a
    treatment (they are an engagement habit; the "Put it to work" step is what carries weight). The no-reset window is
    untested but consistent with the habit and lapse data; it is the app's most original idea.
18. **Words that break the voice** (counts from grep): "for now" 12 times in user-facing text; "clean" 6; "Streak 5" and
    "A new best" inside the Fit the shapes tool during an urge; the nudge mascot voice ("Brain snack time 🍪", "Hey, it
    is me again 🔥", "Level N and climbing 📈"); "Unlock the extras" and "Grow with it" tie a purchase to growth; "not a
    reset" is now the most repeated phrase about the thing it denies (20 times). Two contractions, both in the texts to a
    safe person (core.js:195-196). _Low._

**D. Positioning and money** (the market agent's figures carry sources in its report; the verdict is mine)

19. **"The quit app that does not reset" is not unique** (Reset Ladder and Relay claim it; Reframe and I Am Sober show a
    counter). What is rare is the combination: free care, local-first privacy, a non-resetting measure, a mascot and a
    lesson spine. The headline ("Quit porn without shame") is the generic part; the "0 versus 89" graphic below the fold
    is the real pitch. Proposed: lead with the contrast in words ("Keep your 89 days after one slip") and keep "without
    shame" as the second line. _Low._
20. **The tip jar can cover costs, not a livelihood,** unless Daybook reaches tens of thousands of downloads a month: at
    0.5% to 2% paying an average of $8 after Apple's 15%, each 1,000 downloads yields about $35 to $135, once. The
    category's lifetime prices run $50 to $200, so people here do pay more than $5 once. **Owner decision**, since
    products need your yes: a single clear product (the pattern, previewed from the person's own log), monthly $2.99
    or lifetime about $20 to $30, with the $5 tip kept as the starter. _High (payments)._
21. **The account gate earns nothing and costs the spine.** The account is free; only the tip opens sync. The lock on
    lesson 4 adds friction on day 4, creates email-linked health data, and produces no revenue, while the person is
    asked three ways (setup, the Today card, the lock). **Owner decision:** keep the account for sync only and let the
    tip be the one ask, or move the gate to lesson 8 (after the first week). _Medium._
22. **The count modes are six concepts for one question** (strict, gentle, step down, switch for me, tracking week, Day
    1), never asked of a new person, and More says "How I count days: Strict", which sounds like a test. The Settings
    help still says "finish the Rekindle quest". Proposed: hide the modes until a rough patch, rename strict to
    "A day counts with no slip", and rewrite the help. _Medium._

### Questions for the owner (each with a recommendation)

1. Retire the run ledger as a visible thing, so the days that hold are the only measure? **I would.** It is the one place
   the app contradicts its promise, and the hero already does the right thing.
2. Keep hours-since-slip as the hero number for 72 hours (your October 21 call), or make it the chip? **The chip.**
3. Gate every tip line and the Support button behind the first week, as the card already is, and move the rating ask to
   the first comeback? **Yes, all three.**
4. The account gate on lesson 4: keep, move to lesson 8, or account for sync only? **Account for sync only.** If the
   gate must stay, lesson 8.
5. Give the second slip in a week the most care and a door to a person? **Yes.** This is the strongest evidence in the
   whole review.
6. Filter the faith lessons by the setup answer? **Yes.** Otherwise the sentence in setup is untrue.
7. Add the four missing lessons and move identity to week 2? **Yes**, four lessons, in your voice.
8. Re-ask the five-question screen every 30 days and show the score falling? **Yes.** It is the measure the trials use,
   and it lets someone at "much less" see a win.
9. Products: one clear paid thing beyond the tip? **Your call before any work.** My pick is the pattern, previewed from
   the person's own log, at a monthly $2.99 or a lifetime $19.99 to $29.99.
10. Fix the public pages now (the code link in llms.txt, "Coming soon", the lesson claims)? **Yes, today.** It is low
    effort and the code link breaks a standing rule.

**The owner's decisions (October 30, 2026):**

- 1 (the run ledger): refactor it, but the counting modes keep their meaning, because people can switch. On strict, a
  slip puts the count to 0 (the person chose strict). On gentle, a slip is forgiven (one day off, never to zero). Step
  down stays hours since the slip and the best stretch. One count per mode, shown the same everywhere (Today, Journal, My
  numbers, Milestones, the comeback words); the keep-or-fresh question and the three-day rescue go, since the mode decides.
- 2 (hours since the slip): the days stay the big number; the hours become the chip under it.
- How the work runs (the owner, October 30): separate sessions, one per effort level, all at once, each on its own branch.
  Fable only where it buys a better result; here Opus does high and medium, Sonnet does low.
- 3: the tip lines on badges and levels wait for the first week, as the card does. The Support button stays from day 1,
  and the rating ask stays at the end of setup (the owner: asking at first download is common procedure).
- 4: the account gate moves from lesson 4 to lesson 8.
- 5: yes, the second slip in a week gets the most care and a door to a person.
- 6: yes, filter the faith lessons by the setup answer. The owner believes in faith and God as part of the process and
  plans more about Jesus later, so for a person who said yes the faith lessons stay first-class, and the filter only keeps
  them out of the path of someone who said no.
- 7: yes, the four missing lessons, and identity moved into week 2.
  Done October 30: lessons l46 (what getting free feels like, lesson 5), l47 and l48 (partners and sex after porn, closing
  Shame and kindness) and l49 (day 30, 60, 90 and after, last on the path). The first week is How it works and Why it is
  hard to stop; identity is lessons 10 to 13; the tools 14 to 21; faith moved from 17 to 22, and Shame and kindness from 9
  to 26. Finished lessons stay finished for people mid-path. **Not said because it is not known:** a figure for how long a
  flat stretch or low desire lasts, or for how long trust takes.
- 8: yes, the five-question screen again every 30 days, with the score shown falling.
- 9: yes to one clear paid product beyond the tip (the pattern, previewed from the person's own log; the prices the owner settled on are below).
- 10: yes, fix the public pages.

**Daybook Pattern, decision 9 in detail (the owner, October 30, 2026: "Yes, all your picks"). Built on branch
claude/high-product-087e62, off until `PATTERN_FROM` is set.** Why it moved the deep pattern: a $5 tip opened the whole pattern
for good, so a pattern product had nothing to sell. It helps the person (a monthly read of what is changing, in their own
numbers) and it helps Daybook earn (a tip covers costs, not a livelihood, finding 20).

- Products (the owner changed the prices the same day): monthly $3, lifetime $10 (the marked pick), or $30 to give more, plus a quiet
  $5 tip. Lifetime is simply a tip of $10 or more: the live Generous product is the $10, Amazing moves from $20 to $30, and the same
  rule reads the web payments, so the only new product is the monthly plan. One screen holds all of it. Why not separate products:
  a $10 tip that opened less than a $10 lifetime would have no reason to exist. The cost, said to the owner: at $10, four months of
  the monthly plan costs more than lifetime, so expect most people to take lifetime and treat monthly as the low-commitment way in.
- What opens what: free keeps every care tool, the one look, the slip gaps and My numbers. A $5 tip from launch on opens sync and
  the safe copy. Daybook Pattern opens the deep pages (when, what sets it off, hard days, what helps), What changed this month,
  and sync. Tips from before launch keep everything, including the month read, and are never asked.
- The ask: one card on the locked section and one row on More, led by a true line from the log; no line, no ask. Not in the
  TIP_CALM days after a slip or TIP_QUIET hours after an SOS, then the card is a kind word with no price. Tips and their
  moments are unchanged.
- Web: lifetime only, for now. Lapse: three grace days, then the tip rules; finished month reads stay; sync stops saving and
  says so. What the owner sets up: docs/launch.md, section 7b.
- Two things the tests caught, kept as rules: an account on Daybook Pattern is never read as grandfathered from its data, and
  between two paid tips a lifetime one wins, else the earlier one, so what a person holds never shrinks (core `tipBetter`).
- **Next (high, when the owner has set up the products):** turn it on, as docs/launch.md 7b step 6 says, then the sandbox list in
  step 8. Refunds on the monthly plan rely on the date running out, as tips do; a webhook could be added if refunds become common.

**Built (findings 2 and 3, decisions 1 and 2, October 30):** one count per mode (core `hero.ts`, `view.ts`, `journal.ts`,
`miles.ts`). Strict: days in a row, 0 on the day of a slip. Gentle: the days that hold (`todayMeasure`). Step down: unchanged.
The chip under the number holds the hours since a slip, for 72 hours. Gone: `app/sunrise.tsx`, `app/deeper.tsx`, the run
question, the rescue, the run-ended card and the words. Migration: `st.countFrom` is stamped on the first open of this version
(`keepCounts`), and slips up to it keep the old rule in `runLedger`; `seen.longest` is a floor so a switch of mode never lowers
the longest run. New people start on gentle (the owner's decision the same day), and step down never lands on strict by
itself; people already on strict stay there.

**Done on October 30, 2026 (asks, gates and doors, medium):** findings 1 (tip lines only), 21 (lesson 8), 6, 7, 8 (the entry sheet; Welcome back not changed), 4 (the medium part), 9, 10, 16 (the 30-day screen and the Sunday review; the hard-hours card not changed) and 22 (words only). A plain level and a full ring are a toast; the five questions say "in the last 30 days", where the setup says six months, so the score can move.

**Suggested order:** 5 (pages), 1 and 3 (asks), 7 (the SOS door in Rekindle), then 2 and 4 (the run and the second slip)
once the owner decides, then 9 and 10 (one owner of "next", fewer sheets), then 15 and 16 (lessons and the measure).

**Not checked:** the iPhone build, haptics and notifications; a real sign-in, sync and payment; dark mode and Reduce
Motion on this pass; the 375x667 size (the October 27 audit covered it).

## The feelings grid, its own look (the owner, October 29, 2026; on branch feelings-own-look, on main)

The feeling chart itself (energy one way, pleasantness the other, four corners) is the Mood Meter's, a well-known chart
anyone can use. The look of today's picker (a pannable field of bubbles that swell under the thumb and morph into
shapes) is How We Feel's signature, and the owner wants the grid to lead the SOS marketing, so it gets Daybook's own look
first (Apple's guideline 4.1, copycats, and the comments a copied look would draw). Fifteen directions are drawn in
`docs/feelings-review` (`all.png` is the sheet); the owner picks, then the chosen one is built on this branch and shown
on the simulator before anything merges.

1. Ember field: embers on a night sky; the one under the thumb flares into a little flame.
2. Sparks from the fire: feelings rise as sparks from the hearth; higher is more energy.
3. Move the sun: the SOS sun is the picker; raise it for energy, slide it from storm to clear sky.
4. Inner weather: storms, sun, rain and a quiet moon, sized by strength.
5. The flame shows it: the mascot takes the feeling's color and shape from one pad under the thumb.
6. Constellations: four constellations (The Storm, The Spark, The Fog, The Hearth); a star lights and says its name.
7. Lanterns: rows of paper lanterns; the one you stop on lights up.
8. Only words: the chart is made of the words, the one under the thumb big.
9. Two slides, then a word: energy, then pleasant, then four word chips. Close to Apple's State of Mind.
10. Four doors, then a word: Wound up, Lit up, Weighed down, Settled; then six words.
11. The dial: a thumb dial round the flame. Feeling wheels are everywhere, so it is common, not ours.
12. The sea: wave height is energy, the water's color is pleasantness.
13. A map of feelings: a small land like the lesson map; feelings are places.
14. Swipe the card: one big card, swiped toward how you feel. Close to Moodnotes' swiped face.
15. One color field: a soft gradient and a loupe. Nearest to How We Feel's colored canvas.

What the research says (a research agent, October 29): naming a feeling calms the body even with one quick word (Lieberman
2007); finer words predict fewer lapses after treatment, and the skill grows with practice; under stress, a coarse first
choice (about four) and then nine to twelve words beats 144 at once.

**The owner's decision (October 29): the grid stays.** None of the fifteen beat it. What can change is the shape a
feeling takes, how the grid starts, and the lighting; the next round looks only at those, inside today's grid.

Round two, on the real grid (`docs/feelings-review/round2`, one row picture per question, each led by today's look):

- A, the shape a feeling grows into: A0 today's shape families; A1 every feeling becomes the flame in its own color;
  A2 a fire for each corner (crackling, tall, low, a glowing coal); A3 the mascot itself, with a face that matches.
- B, how it starts: B0 today's four jelly circles; B1 four fires; B2 the four colors around the flame, the grid pouring
  out of it; B3 from SOS, the sun just breathed with split into four quarters.
- C, the lighting: C0 today's flat bubbles; C1 firelight (the middle lights its neighbors, the far ones sink into the
  night); C2 each bubble lit from within; C3 the sky glowing from below in the color being rolled over.

Recommendation: A2, B2, C1. A fire for each corner keeps a shape per kind of feeling (the meaning the shape families give
today) while every shape is Daybook's; the grid pouring out of the flame puts the heart of the app at the start; firelight
is the most alive and makes the roll feel like carrying a light. Effort: medium.

**The owner's decision on round two (October 29): the grid does not change, except to try squares in place of circles;
the first screen ("Where is the feeling sitting?") becomes B3, the SOS sun in four parts, with today's wandering twins
behind.** Round three (`docs/feelings-review/round3`) draws that: S1 four quarters, S2 one sun with whole-sun twins, S3
soft quarters, S4 with turning rays; T1 the gold core kept with the colors as a ring, T2 ring and rays, T3 big and low, T4
soft with more glow; G1 to G3 the grid with circles (today), rounded squares and squircles.

## Whole-app UX audit: five people walked start to finish (October 27, 2026)

**Done (October 27, 2026; the owner: "do it all", at high effort, owner decisions as recommended).** Every finding below
is fixed on `main`, with these left as they are:

- 20, Goodnight at 8:32 PM ticking the wind-down: intended (core `offOnTime`, tested).
- 14, the night of a slip: the "After a slip" card still puts the SOS card below the fold. The round SOS tab stays in reach.
- 8, the lesson end: the flame shrinks to about 84 px on a 390x844 page to keep the answer and the button in reach.

**Since fixed (October 29, 2026):** 14 and the night of a slip. On Today, SOS and its two buttons end above the tab bar at
390x844 and 375x667 on an ordinary day and the day of a slip (that day the "After a slip" card sits just under SOS), and
setup's Hold to commit is on screen at 375x667.

Not checked, as before: the iPhone build and haptics, a real sign-in and sync, and a real Stripe payment.

**What the owner asked for:** walk the web app as five people (a new person through setup, the first Today and lesson;
an urge in SOS that passes and one that does not; Planning a slip; Already happened on day 3 and after a 40-day run;
someone back after two weeks, with and without an account), plus More, the plan, badges and levels and the account ask.
Look for bugs, for how SOS, Planning a slip and Already happened hand off to each other, for whether every screen
serves the one goal, and for whether setup teaches what the person meets after it. Audit only: the owner picks what to fix.

**How it was walked:** four walkers drove a web build of `main` at 5c8c7c7 (sync pointed at a dead address, so the
account screens show but cannot finish) in Chromium at 390x844, 375x667, dark and Reduce Motion, with the clock set to
the person's hour in America/Chicago. About 650 pictures. I judged the worst ones by eye and checked each claim below in
the code. No page errors in any walk.

**What holds up:** the SOS ride is strong (Breathe first, one move at a time, "It passed" always in reach, every tool
one tap away). Rekindle after a slip is warm and complete (the hold, the feeling before, how it feels now, a plan for
next time, "Still pulled toward it" leads straight back into SOS). Setup's second act teaches exactly what SOS does
(the wave, then a real 30-second breath), and its slip page sets up Rekindle. Undo after a mistaken slip from SOS
reopens SOS. Nothing in any walk shamed the person.

**The handoff map, today** (a picture went to the owner in chat):

```
              Today: SOS · Already happened · Planning a slip?
        (first open of the day: "How are you feeling today?" covers all three, at any hour)
          │                        │                              │
          ▼                        ▼                              ▼
   SOS (the ride)  ──day only──▶  Planning a slip?             Already happened
   ⋯ More: tools,                 three paths:                  rode it out → trigger → done → 3 pop-ups
   I slipped ───────────────────────────────────────────────▶  slipped → Rekindle → plan for next time
   It passed → celebration  ◀──  ✕ no way to SOS              "Still pulled toward it" → Open SOS
          ▲                       go ahead → slip logged ──✕──▶ (never gets Rekindle: ends on a chart)
          └────────────────────────────────────────────────── Undo a slip → SOS again
```

Dead ends: none trap a person. The gaps are missing doors (Planning a slip has no SOS; SOS at night has no Talk it
through), two endings that skip the comeback, and three different "it passed" endings.

**Does setup teach what comes after?** Mostly. It teaches the wave, a breath, the slip as data, the plan and the day's
three stops. It never shows the two buttons under SOS (Already happened, Planning a slip?), the flame growing, or
the morning after a slip, which are the parts a person meets first on a hard day. It is still concise for what it does
(34 pages on the web, about 43 taps, a dozen of them one-tap answers, about 8 minutes): fix this by adding to existing
pages, not by adding pages.

### The findings, ranked by how much they hurt a real person

Each is marked with the effort it needs. **Owner decision** marks a choice that is the owner's to make.

**A. Hurts hope, or stands between a person and help**

1. **At 11 PM with an urge, the first thing the app shows is "How are you feeling today?"** It opens on the first
   open of every day, at any hour (`dayFeelDue` in core `day-feel.ts`, opened from `(tabs)/index.tsx`), and covers
   SOS. One tap closes it, but that is the worst moment to ask for one. Proposed: never open it by itself in the
   person's hard hours or after the wind-down starts, and give the sheet an SOS chip, as setup has. _Medium._
2. **Back after two weeks away, a day-31 person sees "QUITTING Day 1 is today"** until they answer the gap question
   (More says "day 31" at the same time). It reads as a reset, the one thing the app promises never happens. While the
   gap is unanswered, the hero should keep the last known measure ("30 of 90 toward graduation") with the "14 days not
   known yet" row under it. _High (counting and what was earned)._
3. **Day 40 slip: the words make the run sound like a loan.** "Your 39-day run is kept for now." "Coming back saves
   it… by Friday night." "Your 39-day run waits for you." Keep or start fresh was the owner's decision (October 22, kept
   as is); only the words are in question. Proposed: lead with what is permanent and make the quest a way to keep
   counting, never a rescue: "Your 39 days are yours for good. Ride out one urge or have one day with no slip by
   Friday, and the count goes on from 39." Remove "for now" everywhere (`rkEmbers`, `rkLightLine`, `srEnd`, the sunrise
   card). The Rekindle hold also tells a 39-day person "It is down to embers", which is too low for a long run. **Owner
   decision:** the words. _Medium._
4. **Planning a slip has no door to SOS, and SOS at night has no door to Planning a slip.** Someone talking it through
   can be mid-urge, and nothing on any Talk page leads to SOS. SOS's More sheet swaps "Talk it through" for "Go to bed"
   after dark (`app/sos.tsx`, the `big` list), which is exactly when a slip gets planned. Proposed: the SOS chip in the
   Talk header (as setup has), and Talk it through as a row in SOS's More at every hour. _Medium._
5. **"Go ahead, with your eyes open" never reaches the comeback.** It logs a slip and the look-back ends on a bar chart
   and "It is in your log as a slip". No flame, no "how do you feel now", no plan for next time: the warm half of
   Rekindle is skipped. Proposed: after the look-back's last page, go on into Rekindle's comeback at the feeling step
   (the hold is not needed: the slip is already saved). _Medium._
6. **"NO SLIP 7 of the last 7 days" in big letters right after logging a slip.** It is by design (today counts once
   it ends, and a run of 7 days or more keeps its measure), but read straight after a slip it looks broken or dishonest.
   Proposed: the same number with a quiet line under it, such as "Tonight is logged. Your 7 days stay yours." _Medium (words on the hero)._
7. **Celebrations pile up and mix with asks.**
   - After the first lesson and check-in, four sheets come in a row (First step, First lesson, Level up, Checked in).
   - After "Welcome back", a badge carries a tip ask, then the feeling sheet, then an account card.
   - Undo of a slip still gives the "Honest log" badge, straight after "Removed. Nothing was saved."
   - A slip's points reach a new level, but the level-up shows only the next morning.

   Proposed: one celebration at a time, joined into one sheet when several are due. No asks inside a celebration on a
   day the person came back. Fix the Undo badge. _Medium (the Undo badge and levels: high, since it touches what was earned)._

8. **The flame is small on the first Today.** A new person's Spark is a ~60 px dot in a ring inside a 360 px sky; it
   is also a dim thumbnail on the review page and small on the lesson end. CLAUDE.md: "the flame stays big and alive on
   Today." The early forms can be small flames and still be drawn big. **Owner decision:** draw every form at the same
   size on Today, with the growth shown by the form, not the size? _Medium._

**B. Breaks the flow or the thumb rule**

9. **SOS celebration: the only button, Done, is under the bottom edge** (y 842–888 on an 844 px screen; off-screen on
   a small phone), and the page scrolls sideways a little (the confetti, 417 px wide on 390). Put Done in the Dock. _Medium._
10. **No "How is it now?" after a tool in SOS.** The ride replaced it, but `useFinishTool` still sets `step: 'after'`,
    which nothing reads, and docs/design-standards.md still promises it. The X on a tool goes back to the ride, not to
    the tool list. **Owner decision:** keep the ride as the answer (and update the standards and remove the dead step),
    or bring back one quiet question after a tool ("Better" / "Still strong", where Still strong opens the tool list).
    I would bring it back: it is the moment the person notices the urge shrinking. _Medium._
11. **Three different "it passed" endings.** The ride's "It passed" gives the big celebration. The 10-minute pause's
    "It passed" goes to a plain log page ("Saved · Rode it out", "What set it off?"). Already happened, "I rode it
    out" gives a form and then three pop-ups. One urge ridden out should feel the same everywhere: the celebration page. _Medium._
12. **"It waits on Today" is not true for a changed plan.** After "Change the plan", Today shows nothing of it. A
    decide-later shows only when its time comes. Show the plan, quietly, under SOS until its moment has passed. _Medium._
13. **"Did your plan hold?" comes the next morning,** before the plan's moment (late at night) has come round again.
    Ask after the next time its moment passes. _Medium._
14. **Small phone (375x667):**
    - On Today, the SOS card is cut in half by the tab bar, and Already happened and Planning a slip? are below the fold.
    - In setup, the review page's "Hold to commit" needs a scroll (known since October 26).

    _Medium._

15. **Learn: a lesson's card opens behind the tab bar,** cut off (lesson 4 on the map). _Medium._
16. **Milestones opens blank for 2 to 7 seconds** the first time from More, with no spinner. It may be the test
    machine; check on the iPhone. _Low to check, medium to fix._

**C. Small bugs and words** (_low_, unless marked)

17. Chart and dial labels draw in a serif font on the web (setup's minutes dial, curve, tries and slip pages): the SVG
    text has no font family.
18. Words and numbers:
    - Typo in a Talk research card: "Calm you guesses low."
    - Pattern says "16 clean days" and "Current run 17 days" on the same page.
    - The account error says "Your log is safe on this phone" on the web too.
    - The old error stays after "Back to sign in".
    - Today's check-in row leaves out urges ("Mood 6 · Stress 7").
19. Layout:
    - Setup's screens-off times wrap onto two lines ("9:30 / PM").
    - In dark mode, the hours page's "You guessed" bar almost disappears.
    - "Hold to commit" has low contrast while it fills.
    - Toasts sit over the date and the Support button.
    - The check-in's "More about today" fold pushes Goodnight off the screen.
    - The feelings field's title sits over the bubbles.
20. Small behaviors:
    - The "When did it happen?" day strip offers days before the person started. (Kept on purpose: the owner wants the past open, November 2, 2026.)
    - "Ashamed" quietly sets a slip's trigger to stress.
    - Goodnight at 8:32 PM ticks the wind-down when screens-off is 11:00 PM (possibly intended).
21. On the web, a tip opens Stripe in the same tab, so the person leaves Daybook. Open it in a new tab. _Medium (payments)._
22. **The docs have drifted from the app** (the owner's own files, so the owner's call):
    - CLAUDE.md says "A tip never unlocks anything" and "An account opens sync, a safe copy". Since October 23 a tip of
      $5 opens sync, the safe copy and the full pattern (core `supporter.ts`). Every screen follows the new rule, so
      CLAUDE.md is what is out of date.
    - docs/design-standards.md describes "How is it now?" and the tool list (see 10).

**Not checked** (web only):

- The iPhone build, haptics, notifications and the keyboard.
- A real sign-in, sync, and coming back with an account (the account screens were walked up to the failure).
- Every lesson past the first.
- The reminder page in setup, which does not show on the web.

**Suggested order:** 1, 2, 4 and 9 first (a person in trouble meets them). Then the words in 3 and 6, once the owner
picks them. Then 5, 7, 10 and 11 together, as "one ending for each kind of moment". Then the rest. Effort: 2 and the
earned parts of 7 are high; 21 is medium; the rest is medium or low.

## Premium experience: the unglamorous states, one journey, failures that build trust (October 26, 2026)

**What the owner asked for:** check the whole app against three principles from a video on premium apps. (1) The
person always knows what is happening (loading, saving, syncing, empty, offline), can undo a mistake, and is led
through an error to a next step. (2) The app is one journey: errors, confirms, toasts, spinners, empty states, the X
and the words match everywhere. (3) The scariest moments (a tip that fails, a restore that finds nothing, a sync
failure, an expired sign-in, deleting the account) are designed so well that they build trust: a calm message, what
happened, what is safe, and a way to reach a person (`SUPPORT_EMAIL`).

**How it was found:** five read-only sweeps (system states, undo and confirms, payments, sync and accounts, shared UI),
with the claims that could lose a log or a tip checked by hand in the code.

**What already holds up:** there is not one system alert in the app (every confirm is the inline `dangerSoft` box with
"Keep it"); every toast goes through one `say()`; every network call stops after 20 seconds; Cognito errors are in
plain words; a tip is kept on the phone before the server answers; level and badges have a floor in `seen`; an erased
account keeps a copy for 7 days; and the sweep found no contractions and no shame words.

**Why it matters for Daybook as a business:** a tip that fails quietly or a restore that says "no tip found" is how a
supporter becomes a one-star review; the same moment answered well is how they become the person who tips again.
And a person who loses a week of honest logs to a sync quirk loses hope, which is the one thing the app protects.

**The gaps, ranked.** Each is marked with the effort level it needs.

High (sync, accounts, payments, anything that can lose what a person logged, earned or paid for):

1. **Two phones, one day: entries vanish.** A day is one record and the newer copy replaces it whole
   (`mergeRemote` in core `sync.ts`, `putIfNewer` in the API store). An urge logged offline on one phone and a slip on
   the other the same day: one of them is gone from both, and nobody is told. Settings merge the same way, so lesson
   marks and notes can go too; `keepEarned` runs only at the first join. Fix on the device side: when both sides
   changed a day, join the events by id, keep the newer check-in, stamp it newer and send it back; run `keepEarned` on
   every settings merge. **Owner decision:** an entry deleted on one phone that the other still has. Proposed: the day
   keeps the ids of deleted entries, so a delete wins over an older copy.
2. **The log fails to open at launch, and the app acts as if the person is new** (`store.tsx`, the first `load()`
   swallows the error and marks the store ready, empty). Setup could then save over the real settings. Fix: a calm
   "Your log could not be opened. It is safe on this phone." screen with Try again and the support line, and no writes
   until it loads.
3. **A paid web tip loses its proof.** `buyTip` keeps the Stripe id only when the error is "no connection";
   `syncTips` clears it for any other failure (still processing, server busy). Fix: keep it until the server says yes
   or a clear "not found", try again later, and tell the person their tip is safe.
4. **"Use my account's log here" erases days that are only on this phone**, with no counts and no copy, and it deletes
   before it writes (`replaceFromAccount`). Fix: show both counts ("This phone: 41 days. Your account: 6 days"), keep
   this phone's log for 7 days with "Bring this phone's log back", write before deleting. **Owner decision:** make
   "Combine" the highlighted choice.
5. **Every tip outcome but success is silent.** Cancelled, waiting for Ask to Buy, store not answering, web sheet
   closed, not confirmed: all return null and the buttons just come back; `tipError()` is never shown in the sheet,
   and an Ask to Buy approved a day later opens the extras with no word. Fix: `buyTip` says which it was, and the sheet
   says one calm line for each ("Nothing was charged." / "Waiting for approval. Nothing was charged yet." / "Your tip
   is safe. Daybook is confirming it."), with the support line.
6. **Restore purchases says "No earlier tip was found" when the store simply did not answer** (`ownedTips` returns
   nothing on any error). Fix: "Could not reach the App Store. Your tip is not lost. Try again." apart from a real
   none, and the real none offers "Write to us with the email on your receipt".
7. **An expired sign-in makes the delete messages wrong**: "Could not reach your account. Nothing was deleted." when
   the real problem is the sign-in, and a delete that timed out after the server finished also says "Nothing was
   deleted". "Sign in again" opens Create account with an empty email. Fix: say "Sign in again first", open the Sign
   in tab with the email filled, and say "may have partly happened, try again" when unsure.
8. **Points can drop** when an entry is deleted or changed: level and badges have a floor, the points total does not.
   CLAUDE.md says points are never taken away. **Owner decision:** keep a high-water mark of points, except the "Undo
   this entry" just after a mistaken log, which is meant to take its points back.
9. **Saving fails quietly or after a success message.** "Logged. That counts." shows, then "Could not save that change
   on this device." with no next step; settings saves swallow the failure. Fix: one line that says it is on screen but
   not saved yet, and what to do.
10. **A delete on another phone wipes this phone with no word.** Fix: say once "Your log was deleted from another
    device. Your account keeps a copy until [date]." with Bring it back.
11. **Sign-in dead ends:** a code or password reset that worked, then a sign-in that failed on the network, leaves the
    code used up and the person stuck; signing up with an email that has an account does not switch to Sign in. A
    keychain read error shows as an expired session.
12. **The raw server text reaches the screen** (`body.error` into the sync status), there is no Try again outside
    Settings, and nothing tells offline apart from a server error.
13. **Small money and data guards:** the tip double-tap guard is React state, not a ref (two web sheets can open);
    Rode to Slipped on an entry throws away what the person did (`paused`, `did`); "Record again" deletes the old
    voice note before the new one is kept, and recording has no try/catch; a restored backup (owner builds only) does
    not run `keepEarned`.

Medium (screens, words, small rules):

14. **No way to reach a person.** `SUPPORT_EMAIL` is not used anywhere in the app. One shared line, "Still stuck? Write
    to …", under every error above, plus the crash screen.
15. **No crash screen.** A render error is a blank screen, even in SOS. Export an `ErrorBoundary` from the root layout:
    "Something broke. Your log is safe." with Try again and the support line.
16. **Undo, built once.** The toast cannot carry an action, so every Undo is hand-built and most deletes have none.
    Proposed: an Undo on the toast (8 seconds, the one word "Undo") after deleting an entry, removing a list line or a
    custom answer, and changing the counting mode or Day 1. **Owner decision:** the toast becomes tappable.
17. **Sync and account words:** "Something went wrong." in three places; the Settings header says "On" while sync is
    failing; the error state hides the last-synced time and the changes waiting; signing out or deleting does not say
    the unfinished lessons go back behind an account, and signing out says nothing after.
18. **Tip sheet details:** it shows $5.00 before the App Store answers and never updates to the real price; no "store
    not answering" state; the return page (`tipped.html`) can stay on "Taking you back" forever; the small Support
    button on Today ignores the quiet hours after an SOS.
19. **Labels that mislead:** "Close for tonight" under Rekindle only closes (remove it); "Not now" in the lesson skips
    the practice ("Skip practice"); "Not now" when signing out keeps the logs apart ("Keep them separate").
20. **Permission failures are silent:** the microphone (no "Open settings") and reminders turned down ("Reminders stay
    off. You can turn them on any time in Settings.").
21. **SOS mis-tap:** Undo after "I slipped" from SOS cannot go back to the tools; let it reopen SOS.
22. **Thumb zone:** the counting-mode screen has its choices mid-page; the check-in's Done is not in `Dock`.
23. **The X:** `close()` and `closeAll()` are the same code, so an X in a chain goes to Today, not one step back as
    `docs/design-standards.md` says. **Owner decision.**
24. **Empty states:** one look (`EmptyChart`) and one shape ("No reasons yet." then what fills it) everywhere; Weeks
    and the week page have none.

Low (mechanical):

25. One `copyText()` helper (the "Could not copy" line is pasted in 8 files).
26. Shared words for repeated lines: notifications off (4 versions), the empty text box (4), counts on and off (2), the
    restore line (3).
27. Toast time grows with its length (long lines get the same 3.2 seconds now).
28. One small spinner (`Busy`, the accent color) and an ellipsis on every "Sending…", "Loading…".
29. The voice note and "Delete everything" confirms get the `dangerSoft` box, the question and "Keep it", like the rest.

**The owner's decisions (October 26):** build all of it at Opus high, medium and low items by Sonnet agents; a delete wins
over the other phone's copy and sync goes entry by entry; Combine is the choice for most people; points never go down
except the Undo right after a mistaken log; the toast carries Undo; the X goes one step back.

**Built (October 26, 2026).** All 29. Choices made along the way, for the owner to know:

- Sync joins a day entry by entry on the device instead of sending each entry as its own record: the same result (no
  entry lost, a delete wins), with no change to the API or the stored records, so no account needed migrating and an
  older app version keeps working. A deleted entry leaves a one-way mark in its day (`goneMark`), never its id, so
  nothing about it (not even when it was made) stays in the account; the privacy page says so.
- One corner is left as it was: if one phone deletes the last entry of a day while the other logged a new one that same
  day before syncing, the delete wins and the new one goes with it (the owner's "a delete wins").
- Points: the floor is written only when a change lowers them (`seen.pts`), not on every log, so settings are not sent
  more often.
- The Undo toast is the one toast that sits low (in thumb reach, just above a sheet's main button); every other toast stays
  at the top.
- A log that cannot be opened at launch shows a calm page with Try again and the support line, and nothing is saved until
  it opens. That page has no SOS (it cannot read the log); it is a storage failure, which should be very rare.
- "Use my account's log here" keeps this phone's own log for 7 days on the phone (Settings, Sync, Bring this phone's log
  back). On the web this uses the browser's storage, so a very large log may not fit; the choice still goes ahead.

**Finished too (October 26):** Undo on a slip from the pause tool on its own opens SOS with its tools; Today shows a quiet
strip with Try again (or Sign in) when sync has not worked for more than a day, and nothing for a short time offline;
the setup's backup restore uses the shared words, like Settings and the welcome page.

## Logging a slip, second look, and Rekindle rebuilt (the owner, October 27, 2026; on branch slip-again, on main)

The owner: do not ask how they felt before a slip ("the answer is going to be horny"), the Already happened flow needs
another look, and the Rekindle celebration is really bad. Two agents researched it.

- **Ask about the situation, not the feeling.** Right after a slip, shame is at its peak and stays up for hours (Henry
  and others 2025, a daily-log study of porn use). The most reported triggers there were could not sleep, craving,
  internet or social media, bored, lonely and stressed. "Craving" tells nothing about next time. Marlatt's lapse
  management turns "I have no willpower" into one situation not handled well, so the useful question is what was
  going on. The feelings grid is gone. In its place is "What was going on?", with the same answers as after an urge
  (late in bed, lonely, bored, stressed, tired, scrolling, the person's own, Not sure), so slips and urges count
  together.
- **The new order:**
  1. Rekindle.
  2. How do you feel now, and its kind answer. Like giving up shows the 988 line.
  3. Just before.
  4. Next time: "When it is late and I am in bed with my phone, I will ...", saved with `ft`, the situation.
  5. The finish, by the fire.
- **Rekindle, rebuilt (components/hearth.tsx, Reanimated and SVG, no new native module).** Relief, not a prize:
  - Charred logs on embers that breathe.
  - A hold whose ticks speed up under the finger.
  - At the catch: a white flash, a squash, a flame springing past its size, a heartbeat buzz (heavy, then soft), and
    warm light over the whole screen.
  - Embers rise and drift, and a few keep rising.
  - The words land after the fire. Nothing jumps.
  - With Reduce Motion on, it simply fades up.

Not yet: the first tap on Next after the hold sometimes did not register on the simulator (it did before this change
too), and Android and VoiceOver are not checked.

## Logging a slip, rebuilt from the ground up (the owner, October 25, 2026; on branch slip-redesign, not merged)

The goal: after a slip, the person comes back stronger and is less likely to slip again. Three agents researched it
(the studies, How We Feel, Apple's State of Mind and other quit apps, and the code a slip touches). What the research
supports, most important first, and what the new flow does with it:

1. **Answer "I already blew it" first.** Feeling like giving up after a first slip was the one reaction that predicted a
   faster second one (Shiffman and others 1996, smokers, real-time logs); lower confidence after a slip predicts the
   next (Gwaltney and others 2005). The flow opens on Rekindle's hold, with what is still theirs.
2. **Never reset, never shame.** A broken streak makes people drop off even when behavior is the same (Silverman and
   Barasch 2023); shame predicts relapse, guilt about the act does not (Randles and Tracy 2013); kindness after a
   failure makes people try harder (Breines and Chen 2012). Every word is about the act, never the person.
3. **Name the feeling from before it, precisely** (lesson 8: the habit as an exit from a feeling; Baker and others 2004,
   Brand and others 2019). People better at telling feelings apart had lower daily odds of a lapse (Anand and others
   2017, OR 0.73). The four colors and the field of feelings from SOS; the word comes back big, breathing in its color,
   with what that feeling was asking for and what the habit gave it instead, and the person's own pattern.
4. **Notice what it really gave.** How it feels a few minutes later, answered kindly and truly, with their own record
   ("After 3 of your last 4 slips, you felt flat or empty"). Updating the reward value lowers the pull (Brewer and
   others 2011; Taylor and others 2021). Still pulled toward it leads straight to SOS.
5. **One if-then plan from the feeling,** read back once and asked about the next morning ("When I feel lonely late at
   night, I will text someone."). If-then plans: d = 0.65 across 94 studies (Gollwitzer and Sheeran 2006). Late at
   night, the moves that mean going out swap for ones that work at home.
6. **Short, skippable, private.** One tap a page, every page can be closed, each answer saved as it is given. The care
   screens never name the habit. Despair words (Hopeless, Despairing, Helpless) show the 988 line.

Kept: the hold, Today's "one small thing now" card (the research's next-hour step), the sunrise check, points.
Dropped: the "Did you wait first?" slider for slips logged from Today (SOS and the pause still measure the wait), and
the hand-off to Talk it through after a slip (the plan is made inside the flow now).

The data: two optional fields on a slip, `fb` (the feeling word before) and `fa` (how it felt after), and `fw` on the
after-slip plan (a talk-through with pr 1). Older app versions drop these fields when they edit that day.

Follow-ups, done (October 29, 2026; on branch worktree-agent-a1a5d71da18700c7c, not merged):

- **The plan at its hour.** A plan made after a slip is for the next time its moment comes round: late at night from
  9 PM to 5 AM, the evening from 5 PM to 9 PM, a slip in the daytime the same hour the next day. Today shows it under
  SOS from an hour before until the moment ends ("Your plan for tonight"), and not in between; "Did your plan hold?"
  waits until after it. With the heads-up switch on, one quiet note comes at the moment's start ("Your plan for tonight",
  "The plan you made: put the device out of reach."). It takes the hard-hours heads-up's place on its day, so a day
  still has at most two notes, or three with one heads-up. A plan in the person's own words is not put on a locked
  screen. This also fixed the plans made since October 27 (they carry `ft`, not `fw`), which were being asked about the
  morning after the slip, and a slip at 11:50 PM no longer settles the plan made for it at 12:05 AM.
- **The situation before slips, in Pattern and the Sunday review** (the feeling before, `fb`, is no longer asked, so the
  situation in `trigger` took its place). Once at least 3 of the last six slips have a situation and the most common
  one is behind at least half: "Being in bed late with your phone came before 3 of your last 5 slips. Your plan for
  that moment is ready." Pattern shows it at the top of What sets it off?; the Sunday review's slips screen shows it in
  place of "Most came with".
- **How it felt after, at the next urge.** In SOS, at the hour after (the two hours, a calm move), once at least 2 of
  the last 5 slips have how it felt afterwards and most were flat, ashamed or like giving up: "After 4 of your last 5
  slips, you felt flat or ashamed." Never in a practice ride or the first 30 seconds (Brewer and others 2011).

Not yet: the hard-hours card still offers "Make a plan for tonight" when a plan made after a slip is already waiting
for the same night, and the iPhone build and VoiceOver are not checked for these.

## The QA list of October 24, 2026 (the owner)

Done: the "How are you feeling today?" prompt (once a day, Today only, never on a slip day); the evening check-in cut to mood,
urges and stress with one Goodnight tap (saves, records phone down, the going-to-bed picture); the morning-after card and its
questions removed (coming back counts as the sunrise check; a morning-only card asks a run question still open); the "and one
more: your sunrise check" line fixed; the next stop in Your day grows into a card with its own button; Log a slip is three
screens (did you wait first, hold to rekindle, talk it through or close). The SOS button in the tab bar stays, by the owner's choice.

**Lesson order: the owner decided (October 24, 2026): lessons open one at a time, in path order.** Nothing finished ever
shows after Up next on the Learn map (done lessons past Up next "make the app feel poorly thought out"), and lessons need
no lock (the owner: "lessons don't need a lock"). **Done** (helps the person: the next step is always the one lesson, and
the map reads as a road walked; helps Daybook: the account rule on top of it is unchanged).

- **The rule** (core `lessons.ts`: `lessonWalk`, `lessonGate`, `nextAfter`). Up next and every lesson behind it open in
  full (reading again is always allowed); a lesson further on opens as its key idea. The account rule stays on top
  (`accounts.ts lessonOpen`). Today, the lesson reminder, the hard-hours card and the map all read Up next from the walk.
  No rate limit: two in a row is fine.
- **The map** keeps its look: done stones with a check, Up next bright and raised with the pin, its ring now filling as its
  section does. Every stone after Up next is quiet (flat, a soft gray-tinted version of its section's color, its number,
  no lock), and a land still wholly ahead has its picture drawn quiet. A quiet stone's card says "Opens after lesson N"
  with a button to Up next. When Up next moves on, a few sparks fly from the new stone once (they only fade under Reduce
  Motion). The free-account line above the map lost its lock icon too (a shield now).
- **Links to a lesson further on** (help pages, My plan, the review's "Why it matters", nudges, the hard-hours card,
  tools) open a one-card key idea in `lesson/[id].tsx`: the title, the question it answers and its key (`L.key`, the same
  line its Done card shows; every lesson has one, so no new field was needed), the tools it points to (practice `go`, care,
  never locked), and "This is lesson N on your path. It opens as you go." It saves nothing and earns nothing. Help pages
  say "The key idea, for now" under such a lesson.
- **Lessons read before this rule** stay finished with their points (`lessonsEarly` reads them from the order lessons
  were finished). On the map they are quiet stones until the path reaches them; then Up next is that lesson as usual, and
  it opens as a welcome back: the flame, "You read this one on <date>.", the key idea, its own recall question
  (`lessonBackRecall`, plain "Quick recall"; once answered, the next lesson does not ask it again that day while the
  app stays open: `lessonRecallOf`'s `asked`), then "Keep going"
  (`lessonReach`: a marker in `settings.learn.back`, no points, no lesson day, kept through a sync join) and a quiet
  "Read it all again" (the full lesson; finishing it also moves the path on, and earns the usual read-again points).
  Keep going opens the new Up next.
- **Checkpoints follow the path** (`lcheckPair`, `lcheckOrder`, `lcheckNo`). Each checkpoint keeps its two lessons and
  its record (`wr.c1` to `wr.c16`), so writing is never re-labeled; the pairs were always two lessons of one section,
  side by side on the path. What changed: one comes after its later lesson is reached, in path order (the faith
  section's two come before Skills for the moment), and the number shown is its place on the path (Learn, the checkpoint
  screen, My plan, the copied playbook). The checkpoint screen said "lessons 2n-1 and 2n"; it now gives their path
  numbers.
- **Golden fixtures** `random-11` and `random-23` were edited by hand: both logs read a lesson early, so Today's lesson
  line now names that lesson's welcome back.
- **Screenshot mode** froze on `/lesson/<id>?at=practiced`: the studio read `?at=` as the demo clock, and a word is not a
  date. Only a date sets the clock now. The real app never had the problem.

Chosen on the owner's behalf: the history list under the map ("In the order you finished them") still lists lessons read
early, as a record; the count above the map counts the road walked. If a lesson is ever added in the middle of the path,
everything finished after it becomes "read early" and gets a welcome back, by this same rule. **Not tested:** iPhone and
Android (web only); the sparks with full motion on a phone; a sync between two devices with welcome backs passed.

## Setup as a story: three acts, three payoffs (the owner, October 22, 2026)

**What the owner asked for:** setup has to be the best-built part of the app: better visuals, more excitement, better
teaching, following what is known about good onboarding. Research first (cheap agents), design and flow by Claude, the
building outsourced.

**What the research holds up** (most onboarding advice is vendor blogs; this is the part with some evidence behind it):
value before the end (Calm opens with a breath before any question; Reframe's quiz teaches while it asks, and its
"building your plan" screen works because something is being built); a question earns its place only when the answer
changes something the person sees; the account ask comes last (Duolingo's own number: about +20% daily use); and for a
shame-free app, no dependency score, no urgency, and no pledge that frames a future slip as a broken promise (the
abstinence violation effect, Marlatt). Nobody has a credible number for the right length; the setup funnel in the counts
will measure ours per page.

**What the walk found** (all 39 web pages at 390 by 844, light and dark): the question pages work (clean, low, one tap),
and so do the five statements, the hours reveal, the real pictures and the sourced "Behind this". The problems: no arc
(41 pages, 50 to 60 taps, 8 to 10 minutes, every page the same white card, the bar resetting seven times, "about 5
minutes" not true); pages 20 to 31 are twelve "read it, tap Next" pages in a row, a tour of the app before the person has
used it, and nothing in them uses the answers except the SOS line and the pattern chart; nothing happens (the first tool
is tried after setup); the payoff is flat ("Here is your plan" is a list that appears, "Welcome in" a small static
flame); placeholder icons in pale circles; two asks back to back at the end (tip, then account); and off-standard
details (teaching pages put the title at the bottom, a hand-rolled track instead of `Slider`, hard-coded colors, no
Reduce Motion, no page transition).

**The owner's decisions (October 22):** merge the five tour pages (SOS, lessons, your day, pattern, flame) into one and
let Today teach the rest (this reverses "setup keeps every screen" from October 17, for the tour pages only; every
question stays); the tip page leaves setup (the tip jar stays in the app: Today's one ask and the row on More; "free, no
ads, no subscription" moves to the welcome page); a real 30-second slow-breathing moment inside setup, skippable; keep
"Hold to commit" as the one ceremony, the hold lighting the flame, the promise about honesty and never about not slipping.

**The design.** Every question stays. The flow becomes a story in three acts, each ending on a payoff, each looking
different (its own color washing the whole screen on its opening and payoff pages, white cards for the questions):

1. **You** (hello, how, aim, years, freq, mins, faith, the five statements, heard with "far from the only one" folded in,
   costs, guess) → **payoff: your hours**, the number counting up on a full-color page.
2. **Your hardest hour** (when → "Late at night, in bed. Here is what an urge does there", the wave full-bleed → **try it
   now: 30 seconds of slow breathing**, the real SOS breath, skippable → the loop, "the way out is people" → who could be
   your safe person, so the teaching sits inside the question → one page, "A day in Daybook", in place of the five tour
   pages) → **payoff: you just rode one out.**
3. **What to expect, and your plan** (curve, tried, tries, slip as a short full-bleed story; "takes" folds into the
   welcome page → goal, reasons, if-then, screens off, becoming) → **payoff: the plan builds itself**, row by row from the
   answers as each is computed, then the hold that lights the flame, then "Welcome in" with the flame alive, the level bar
   filling to +20 and the first step.

Then the account ask (as now) and the reminder page. About 33 pages and 40 taps, and the person leaves having done one
real thing. Across the whole flow: one progress bar for the full setup with the three act names, an honest time on the
first page, titles at the top on every page, a page transition, `Slider` for freq and mins, the flame alive, Reduce
Motion honored, theme tokens only, and the pale-circle icons drawn as real small pictures or dropped.

**Steps (each one commit; each marked with its effort; the owner has not set a level, so the work runs at Medium):**

1. **Medium.** The structure: `OB_PAGES` in the new order with the merges (heard+common; sos, lessons, day, pattern and
   flame → one `tour` page; takes → done; `breathe` new, after when; loop just before person; so into the plan act; free
   out), `OB_SECS` as the three acts, one progress bar over the whole flow, the honest time and the free line on hello.
   `PULSE_KEYS` and the privacy page list follow the page ids in the same change; the setup fixtures' `pages` are updated
   by hand (the order is a design change, not a rule change); the walk-through (redo) still works. **Done.**
2. **Medium.** The look: act openings and payoffs as full-color scenes, titles on top everywhere, a slide-and-fade between
   pages, `Slider` on freq and mins with the big value in the middle, the flame alive, Reduce Motion, theme tokens, the
   placeholder icons replaced or dropped. **Done** (setup runs on `SceneFrame` and `Stage` now, with new `bar`, `bare`
   and `topRight` props; the white card is drawn by `SceneFrame` only when `bar` is set, so no other screen changes).
3. **Medium.** The payoffs: the hours count-up as the act-one close; the breathe page on the SOS breath (`ToolTimer`,
   `SQUIGGLE`, design-standards.md); the plan assembling row by row; the hold lighting the flame; Welcome in with the
   level bar filling (display only, points rules unchanged). **Done.**
4. **Medium.** The walk: a Playwright pass of the whole flow as a new person and as a walk-through, light and dark, 390 by
   844 and the SE height, screenshots to the owner; the funnel checked against the new ids. **Done** on the web build
   (the reminder and account pages do not show on the web, so they were checked by reading, not walking).

**Done (October 22, 2026).** 35 pages, about 40 taps. Chosen on the owner's behalf: the "+20 points" chip merged into
the level line on Welcome in ("Level 1 → Level 2 · +20 points", the bar filling); the walk-through's end page lost "Back
to Today" (Done did the same); the breathe page keeps breathing after its 30 seconds instead of stopping dead. Known and
left: on a 375 by 667 phone the review and the longer answer pages scroll, with the main button below the fold (fitting
them would mean cutting content); the freq and mins track is the app's one `Slider`, which is pale before an answer, and
changing that is a change to `slider.tsx` for the whole app; a new person who had setup half done before this change
resumes at an index into the old order (pre-release data only); the funnel's setup ids changed, so early totals mix old
and new names. **Not tested:** the reminder and account pages, and the hold and the breath on a real phone (the owner,
on TestFlight: the breath's haptic at the end, the hold, Reduce Motion on).

## Today, with its flame back (the owner, October 22, 2026)

**What the owner said** about the one-card Today: it is simpler, but it lost its soul. The flame is the mascot, the
whole app is built around leveling it up and watching it grow (the picture of getting free), and Today shrank it to a
60-pixel thumbnail. It is still hard to know what is next in the day. The goal is a lesson every day. Maybe the morning
check-in is not needed: start on the lesson and trust the night. SOS, Already happened and Planning a slip? matter a lot,
and the app should lead people to its tools, but the goal is not pure function. (Now in CLAUDE.md, "The flame is the
heart of the app".)

**What I think.** The owner is right, and the review I followed was half right. Its diagnosis held: three "Start"
buttons for the same two minutes, "+N points" four times, a game voice over the identity voice. Its cure went too far:
it treated the flame as one of the "six systems" crowding the screen, when the flame is what the other systems are
for. The fix keeps the one owner of "next" and puts it on the flame: the flame is the top of Today, and the one next step
hangs right under it, so what you do and what it grows are one picture.

**The picture** (`docs/today-review/flame-calm.png`, a working prototype on the branch `proto/flame-today`, not on
main): the flame big in its sky, the number that never drops to zero, "Level 11 · Campfire" with the bar to the next
form; under it one band, "Lesson 1 of 41 · You do not need to feel ready · Start"; SOS with Already happened and
Planning a slip? still above the fold; Your day below. `flame-morning-after-rough.png` tries a sunrise sky for the
morning after; it is rough because the flame drawing carries its own night circle, so the art needs a dawn version.

**What stays from the one-card work:** core `moment.ts` still decides the one next step, and the moments with their own
choices (the hard hours, a talk-through, the comeback flames, a run that ended) still show in full, under the flame, when
they are the moment. "+N points" stays off Today (a number to chase); the level and its bar come back (the flame
growing is the point). The comeback, the save rule and the story tests stay as they are.

**Steps (each one commit; each marked with its effort):**

1. **Medium.** The flame back on Today: its sky, the number, the level and the bar, tap to say hi, the sky opening
   Milestones (the old hero, restored). The one next step as a band under it, the whole band one button. The bigger
   moments shown in full under the flame. The small flame row goes. SOS block, Your day and the asks as now. Stories and
   their expectations updated.
2. **Medium.** The flame grows when you do something. Back on Today after a lesson, a check-in or an urge ridden out,
   the bar fills to where it now is and the flame glows once, with one quiet word ("Your flame grew"). A new form keeps
   its celebration. Display only; points rules unchanged.
3. **Medium.** The flame's sky follows the day: a sunrise the morning after a slip (a dawn version of the flame art in
   core `flame-art.ts`), and the quiet night once the day is done ("All done. Rest well." under a sleeping flame).
4. **High, needs the owner's yes.** The day starts on the lesson. The morning stop (Last night: sleep and screens-off)
   leaves the day for everyone who has not turned it on themselves, and its two questions move into the evening check-in
   as "last night" (a day late, but the pattern charts keep them). The lesson becomes the first stop and the one the
   day is built around. Points: the morning stop's points stop being offered, nothing earned is taken away; golden
   fixtures only if a counted rule changes.
5. **Medium, needs the owner's yes.** One daily notification, for the lesson, at a time the person picks in setup
   ("A new lesson is ready. Two minutes."). The check-in reminder becomes a backup, as in rule 4 of the notification
   plan. No word that says what Daybook is for, and no fear of losing anything.
6. **Medium.** Leading people to the tools: a lesson that teaches a tool ends with "Try it now" and "Add it to my SOS";
   the SOS screen shows the person's own tools first. No new cards on Today.

Choices to make: steps 4 and 5 (the morning stop, and the lesson notification and its words).

**Done (October 22, 2026): steps 1 and 2** (the owner: "It is really good. Go ahead and build that"). The flame is back
at the top of Today (`hero.tsx`) with the one next step under it (`moment-card.tsx` `Band`); the day of a slip keeps
its full card. Back on Today after points come in, the bar fills from where it was, the flame blooms and "Your flame
grew" shows for a few seconds, once any celebration that came with it is closed (`useCelebrating` in `celebrate.tsx`).
Choices made: the band's button keeps a short word ("Start", "See it", "Fill in"), with the full action in its
screen-reader label; the quiet line (what was logged today, the week's goal) sits under the next step. Not seen on a
real phone yet. Steps 3 to 6 wait (3 and 6 are medium; 4 and 5 need the owner's yes).

## Notifications, second pass: the rhythm, the mood, words that learn, the flame in the note, and the ask (the owner, October 22, 2026)

**Steps 1 to 6 built** (October 22): core `notify.ts` and `nudges.ts`, the pictures in `apps/mobile/assets/notify`, the
Android icons, `lib/reminders.ts`, `components/notify-banner.tsx` (pictures: `docs/today-review/notify-banner.png` and
`notify-banner-off.png`), setup, Settings and the privacy page. Step 7, the owner's check on a phone, is next. Choices made
while building: "Turn on" on the banner asks the phone first and turns the check-in and the Sunday review on only after a
yes; the come-back notes use the tender words when the slip was today or yesterday (a slip late last night is yesterday's
log day); the heads-up asks for exact times through a row under it in Settings ("Allow exact times", Android only), not by
opening the phone's page on its own; the first wording of each kind is the old one, and with nothing known the day's jitter
picks, so the first check-in note may not be the setup sample's words.

**What the owner asked for:** notification logic as good as Duolingo's: track how often the person uses the app and how
they feel, research how the best notification systems are built and replicate them, send different pictures with the
notes, back off when the person has been away and then say "we have not seen you in a bit", ask for permission in setup,
and when notifications are off, a banner at the top of Today that says so, like Duolingo's. The owner: "go ahead".

**What is already there** (October 19, "Notifications that fit the person", core `nudges.ts`, below): every note is about
a thing the person turned on and is skipped when it is done; at most three a day, an hour apart; kinder words after a
slip; the check-in note becomes a backup once the habit holds; a kind that is ignored three times steps down and then
pauses, said on Today; four come-back notes (days 2, 4, 7, 14) at the time of day the app was last open, then silence; the
setup page with the sample lock-screen note and the phone's one prompt; the Reminders section in Settings; the offers at
the end of a check-in, the Sunday review and the risk card; an Android channel per kind; nothing on a server, nothing
synced. The words never say what Daybook is for, because a note can show on a locked screen. Hold on to all of it.

**What is missing, against the ask:**

1. **The app's own rhythm is not learned.** `opens` keeps three days, only to judge a note. The come-back notes land at
   the time of day the app happened to be open last, clamped to 10 AM to 7 PM.
2. **The person's mood is not heard.** The check-in records motivation, connection, energy, stress and sleep every
   evening, and no note changes with it.
3. **One wording per kind, for ever.** Duolingo's bandit, the system the owner wants, exists to fix this.
4. **The come-back ladder is short, fixed, and only for some.** Fourteen days, the same four lines, and only for people
   who turned on a regular reminder. Someone with only the hard-hours heads-up, or who said "Not now" in setup and later
   turned notifications on from the banner, gets nothing when they go quiet.
5. **No picture in a note, and a broken icon on Android.** The plugin sets no small icon, so Android draws the launcher
   icon through its alpha mask: a white square in the status bar.
6. **Nothing on Today says notifications are off.** After "Not now", or a deny on the phone's prompt, the only word is
   in Settings.
7. **Setup's "Not now" forgets the time the person picked**, so a later "Turn on" cannot use it.
8. **Android timing is loose.** Scheduling uses AlarmManager; without `SCHEDULE_EXACT_ALARM`, Android 14 and newer deliver
   "within one hour" of the time. An hour late is fine for a check-in and wrong for a heads-up 90 minutes before the hard
   hours.

**What the research says** (three sourced briefs, October 22; the sources are in the steps below where they matter):

- **Duolingo's bandit** (Yancey and Settles, KDD 2020, research.duolingo.com/papers/yancey.kdd20.pdf): the arms are
  hand-written templates, each with an eligibility rule (a template "sleeps" when its rule fails). The reward is a lesson
  done within two hours of the note, not an open. Each arm's score is its lift over the other arms on the rounds it was
  eligible, minus a recency penalty that decays with a 15-day half-life (reusing yesterday's template cost 0.5%), chosen by
  softmax so new arms get tried. Lift: +0.5% daily users, +2% new-user day-7 return. Their timing rule that always won
  (Shuttleworth, Duolingo growth, on Sub Club): the next note comes 23.5 hours after the first practice of the day, not at
  a fixed hour. Their lapse ladder: seven daily notes, then "These reminders don't seem to be working. We'll stop sending
  them for now.", and reactivation is "tough sledding" after day 3 or 4. **No rich images in their notes**: the sad owl
  lives in the widget and in limited-time app icons (melting, sick, dead Duo), which the company says drove opens and the
  press called guilt and manipulation. Those, the "streak ends in 10 minutes" saves and the passive-aggressive characters
  are the parts that run on guilt and loss, and Daybook does not take them (CLAUDE.md: never shame, earned things stay
  earned).
- **HeartSteps** (pmc.ncbi.nlm.nih.gov/articles/PMC6401341): a fixed walking prompt lost about 3% of its effect a day and
  was undetectable by day 29; what effect there was came from tailoring to context, and the cap was two or three a day.
  **Drink Less** (570 people, PMC10337295): one 8 PM prompt raised opens 3.5 times, and a rotating bank of 30 wordings did
  no better than one fixed line over 30 days. So variety matters when notes run several a day for weeks, and one evening
  note can stay plain. Daybook sends about one a day: a few wordings per kind, not thirty.
- **Receptivity** (Künzler, PMC9494762): responses are highest 10 AM to 6 PM and when the phone was just used; a goal met
  one day predicts a better response the next. Sending the instant the screen turns on cut use (PKU field study); a
  minute or two later beat it. OneSignal reports 23% more opens from sending at each person's usual active time.
- **Mood**: no trial isolates mood-tailored wording. What exists points one way: higher momentary stress predicts lower
  odds of engaging (Nature Sci Rep 2026, s41598-026-39518-z), and support-seeking prompts fit badly when stress or low
  mood is high (PMC12421209). The rule that follows: after a low mood, offer, do not ask. Finch's "First Aid" after a low
  check-in is the one product example.
- **Lapse ladders**: no controlled evidence on cadence or on a closing "we will stop" note. Industry practice: Braze
  waits 14 days then weekly, timed before the person's usual high-use hour; every sequence exits the moment the person
  returns; Google's Android design guidance forbids a "Haven't seen you in a while!" that carries no value.
- **Frequency**: 37% of people disable notifications at 2 to 5 a week they did not want (Localytics); contextual notes open
  three times as often as generic ones (Batch, CleverTap). Opt-in (Batch 2025): iOS 56%, Android 67% since Android 13
  asks; a pre-prompt that explains the value lifts it; in-app messages to people who opted out lift it another 14%
  (Airship 2025).
- **The platforms** (docs.expo.dev/versions/v58.0.0/sdk/notifications/): iOS shows its prompt once; afterwards only
  Settings. A local note on iOS can carry an image (`attachments: [{ identifier, url, typeHint }]`, a `file://` URL,
  PNG or JPEG up to 10 MB, no service extension); `expo-asset`'s `Asset.loadAsync(require(...))` gives the file. **Android
  local notes cannot carry a per-note image** in expo-notifications 58 (only the static plugin `largeIcon`, 64 dp beside
  the text); the small `icon` is a 96 by 96 white-on-transparent PNG. App Store 5.1.2(i): an app may not require
  notifications to use it; a dismissible banner that opens Settings is fine; one that blocks the screen or gates care is
  not. Android 13 and newer: the system dialog can be shown twice, then only Settings; `Linking.openSettings()` opens the
  app's page on both platforms. iOS keeps the soonest 64 pending notes (Daybook plans about a dozen). A web page cannot
  schedule a note (Notification Triggers is abandoned), so the web stays as it is.

**The design** (every rule in core, tested; the app schedules and shows):

- **The rhythm.** `opens` keeps 28 days of open times (capped at 200). `usualHour(log, now)`: the hour with most opens in
  the last 28 days, recent days weighing more, between 9 AM and 9 PM, else the hour the app is open now, else 6 PM. It
  times the come-back notes. The judging of a note (two hours to open) stays as it is.
- **The mood.** `weekFeel(days, tk)`: `heavy` when the mean mood (motivation, on days saved before October 24, 2026) of
  the last three check-ins is 3 or lower or the mean stress is 7 or higher (0 to 10), `steady` otherwise. On a heavy day, the routine notes offer and do not ask: the
  check-in note becomes "A short check-in is enough tonight. Nothing to get right.", the morning and wind-down notes go
  passive (no sound), and the hard-hours heads-up stays as it is, because it is care. Never a number, never a word that
  says what Daybook is for. The kinder words after a slip (already there) win over the mood words.
- **Words that learn.** Three wordings per routine kind, in `NUDGE_WORDS`. Each note carries `w`, the wording's id. The
  log keeps `w: Record<id, { n: shown; h: helped; last: DayKey }>`, filled by `nudgeLearn` next to the kind's count.
  `pickWords(kind, log, tk)`: score = (h + 1) / (n + 2) minus 0.1 times 0.5 to the power of (days since last sent over
  15), plus a jitter of up to 0.02 from a hash of the day and the id (exploration without randomness, so tests hold);
  highest score wins. Duolingo's mechanics at Daybook's size: yesterday's wording loses unless it is clearly better, a
  never-sent wording gets its turn, a wording that helps keeps winning. Eligibility is the kind's own rule (the mood
  words and the kinder words replace the pick for that day).
- **The ladder, for everyone, with value in every note.** Come-back notes on days 2, 4, 7, 14 and 30 after the last
  open, for anyone whose phone allows notifications and has not turned the notes off (the Settings switch stays), at the
  usual hour. Two sets of words, picked by how the person left: `tender` when the last day was a slip day or the week felt
  heavy, `plain` otherwise. Each note gives something, never only "we miss you": day 2 "Daybook is here when you are
  ready. Your plan is one tap away."; day 4 "Nothing is lost. Everything you wrote is kept, and the next lesson takes two
  minutes."; day 7 "A week is a long time. A minute today is enough, and Daybook starts where you are, not where you
  were."; day 14 "Everything is kept. Whenever you come back, the door is open."; day 30 "This is the last note for now.
  Daybook stays quiet until you open it, and everything is kept." The tender set says the same with the slip in mind
  ("One hard night does not undo the rest. Everything you built is still here.") and no "lesson". The plan is remade on
  every open, so coming back ends the ladder at once (as now).
- **The flame in the note (iPhone).** Five pictures made from the flame art (`tools/make-icons.mjs`, from core
  `flame-art.ts`), in `apps/mobile/assets/notify/`: `flame-bright` (routine notes), `flame-warm` (the kinder words after
  a slip, and the check-in on a heavy day), `flame-steady` (come-back day 2 and 4), `flame-ember` (day 7 and 14),
  `flame-asleep` (day 30, a small ember, still lit: the flame is never shown out). Each `Nudge` names its picture (`pic`);
  the app attaches it on iOS. On Android the plugin gets the small `icon` (a white flame silhouette, 96 by 96) and
  `largeIcon` (the flame badge), which fixes the white square; no per-note picture, because expo-notifications 58 does not
  do it for local notes. The flame backs off with the person, and never looks sad, sick or dead: the pictures are a
  flame resting, not a mascot guilting.
  **Taken out on October 25, 2026** (the owner): on iPhone a note's picture shows beside the app icon, and the flame
  picture looked like the same icon twice. The notes carry no picture now; the flame's forms became app icons instead
  (see "Notes with a voice, and app icons" at the end).
- **The ask on Today.** Core `notify.ts`: `notifyAsk(env, mem, days, st, tk)` says whether the banner shows and what it
  says. It shows while this phone can notify (a phone app, not the web), setup is done, notifications are not granted,
  the person has not chosen "Stop asking on this phone", the X was not tapped today, and it is not the day of a slip or
  the day after (CLAUDE.md: ask only at good moments, never after a slip). Two forms: `allow` when the phone can still
  ask ("Turn on reminders. One short note a day, at your time, and never a word about what Daybook is for.", button
  "Turn on"); `off` when the phone has said no ("Notifications are off for Daybook on this phone.", button "Open
  settings", which opens the app's settings page). It sits at the very top of Today, above the flame, full width, in the
  sun color with the bell icon and an X, like Duolingo's: the one place Daybook nags, by the owner's choice. It is never
  a modal and never blocks anything (App Store 5.1.2). "Turn on" turns on the check-in note at the time setup remembered
  (else 6 PM) and the Sunday review when nothing is on yet, then asks the phone. Its memory (`daybook.notify` on the
  device: `quiet` the day of the last X, `never`, `n` the count of X's) is never synced.
- **Setup and Settings.** Setup's "Not now" keeps the picked time in `checkinAt` with `checkin` off. Settings, Reminders
  gets "Stop asking on this phone" (shown while the banner can show) and, on Android 14 and newer, "Exact times" when the
  exact-alarm permission is not granted, opening the system page. The hard-hours channel asks for exact alarms when the
  heads-up is on; the others take "within the hour" as it comes.
- **Nothing leaves the phone**, as before: the rhythm, the mood words, the wording counts and the banner memory are on the
  device. The privacy page gains one line: the times the app is opened are kept on the phone for 28 days, to time the
  notes.

**Choices made for the owner to know:**

- **The banner comes back every day** until notifications are on or "Stop asking on this phone" is chosen, as Duolingo
  does and as the owner asked. I would stop it after seven X's in a row and leave the row in Settings; the owner can say
  so and it is a one-line change (`NOTIFY_MAX_X`).
- **Three wordings per kind, not thirty.** Drink Less showed a rotating bank did nothing for one evening note; the bandit
  is there for the people who run several notes a day for weeks, and so the app can tell which words help this person.
- **The ladder ends at 30 days, not Duolingo's 7**, because Daybook's ladder is five notes in a month, not seven in a
  week, and the last one says plainly that it stops. No "we miss you" without something in it.
- **Pictures on iPhone only.** Android's expo-notifications cannot attach a per-note image to a local notification; the
  fixed small icon and large icon are what Android gets. Said here so no one spends a day on it.
- **No provisional (quiet) permission on iOS.** It would deliver notes without asking after "Not now"; the owner's wish is
  the real prompt plus the banner, and "Not now" should mean not now.
- **The lesson note** (step 5 of "Today, with its flame back") is not in these steps: it still needs the owner's yes. The
  wording work here makes it a small step later.

**Steps (each one commit; each marked with its effort):**

1. **Medium.** Core `notify.ts`: `NotifyEnv` (`offered`, `granted`, `canAskAgain`), `NotifyMem` with `normNotifyMem`,
   `notifyAsk` with the two forms and every rule above, `NOTIFY_MAX_X = Infinity`. Tests in `test/notify.test.ts`: shows
   the day after "Not now"; not on the web; not before setup; not the day of a slip or the day after; not after the X until
   tomorrow; `off` form when the phone cannot ask; never after "Stop asking".
2. **Medium.** Core `nudges.ts`: `opens` to 28 days, `usualHour`, `weekFeel`, the come-back ladder on days 2, 4, 7, 14, 30
   for everyone allowed (the plan takes `allowed`), the two sets of words, `pic` on every nudge, and the mood words on
   heavy days. Tests: the ladder's days and hour from a made-up month of opens; tender set after a slip; heavy day words;
   the kinder words win over the mood words; the cap of three still holds; nothing at night.
3. **Medium.** Core `nudges.ts`: three wordings per routine kind, `w` on each nudge, `log.w` learned in `nudgeLearn`,
   `pickWords` with the score above. Tests: rotates when nothing is known; yesterday's wording loses to a fresh one;
   a wording that helped 5 of 6 keeps winning over one that helped 1 of 6; deterministic for a given day.
4. **Medium.** The app's side. `tools/make-icons.mjs` makes the five pictures plus `notification-icon.png` (white
   silhouette) and `notification-large.png`; `app.json` plugin gets `icon` and `largeIcon`, and `android.permissions` gets
   `SCHEDULE_EXACT_ALARM`. `lib/reminders.ts`: attach `pic` on iOS via `expo-asset`; the Follow-ups channel at LOW
   importance and the come-back notes passive on iOS; `exactAlarmsAsk()` for the Hard hours channel (`get/requestExact
AlarmPermissionsAsync`), and `openPhoneSettings()` (`Linking.openSettings`). `_layout.tsx` passes `allowed` into the
   plan. Read the v58 docs first (apps/mobile/AGENTS.md).
5. **Medium.** The banner and the wiring. `components/notify-banner.tsx` at the top of Today (`(tabs)/index.tsx`, above
   `Hero`; pull `main` first, the Today work of this morning is there), `lib/prefs.ts` memory `daybook.notify`, setup's
   "Not now" keeps the time, Settings' two rows. `npm run shots` or a story picture of the banner through screenshot
   mode (`EXPO_PUBLIC_SHOTS=1` can fake `offered`), saved to `docs/today-review/notify-banner.png`.
6. **Low.** `apps/mobile/public/privacy.html` (the 28 days of open times), this plan marked done, `[deploy]` on this
   last commit.
7. **Owner, on a phone.** A fresh install: setup's prompt, "Not now", the banner next day, "Turn on", the check-in note at
   its time with the flame picture (iPhone) and the right icon (Android); a deny on the phone and the `off` form opening
   Settings; a week away on a test clock: the day 2 and 4 notes at the usual hour.

Waits on the owner: stop the banner after seven X's (my suggestion) or keep it daily (as asked); the lesson note.

## The roadmap: the quit app that does not reset (2026-10-22)

**The strategy.** Every quit app fails at the same moment: the slip. The count drops to zero, shame rises, and the person
leaves. Daybook is the one built for the morning after, so that is its whole identity: "Everyone slips. Daybook is built
for the morning after." Success is measured in comebacks (how soon a person returns after a slip, and whether the gaps
between slips grow), not in days clean. The danger for Daybook is not missing features; it is being too much to feel
calm. On October 21 the owner, who built every part, could not tell what Today wanted from them (six systems on one
screen). So the next work is fewer, sharper things, and learning from real people.

**In order:**

1. **Learn from real people.** Launch the iPhone app, find 20 to 50 people (r/pornfree fits Daybook's spirit far better
   than r/NoFap), and stop adding features for about three weeks. Build the two ways to hear from them first:
   anonymous feedback and opt-in counts (below). _This is the first piece of work._
2. **Today shows one thing at a time.** One card, picked by the moment (the morning after a slip, hard hours ahead, a
   talk-through due, a calm day); everything else one tap away. Then every system is checked against CLAUDE.md's
   question (does this help the person see themselves as free?), and what does not is merged or cut: quests, levels
   against points against badges, the modes. Earned things stay earned; they only stop crowding the screen.
   Effort: medium for the screens, high wherever points or runs change.
3. **Rekindle, rebuilt as "the comeback, noticed".** No task list: three flames that light themselves from what the person
   really does (logged it honestly, at once; the sunrise check; the next urge ridden out or the next day with no slip),
   each naming what was done; a comeback count that only goes up ("You are someone who comes back"); a run is saved by
   coming back, not by errands. Open question for the owner: is "next urge ridden out or next clean day" the right third
   flame? Effort: high (runs and points), the card medium.
4. **See the hard night before it comes.** The hard-hours engine (risk.ts) learns each person's pattern on the phone. Use
   it earlier and calmer: "Tuesday after a long day is your hardest night. Want a plan before 8?" Effort: medium.
5. **One person, kept private.** An ally link: someone the person picks gets only what is sent ("rough night", "I came
   back", "30 days"), never the log. Only after the launch feedback says people want it. Effort: high.

**Not now:** more lessons, tools or game pieces; money beyond the tip jar; Android polish before iPhone people say what
matters.

**A working habit:** story tests. Scripted weeks of a made-up person's life, walked through the real web app with a
picture of each day, so a change to one feature cannot quietly break another (the "Time to decide" and Rekindle bugs of
October 21 only showed across days). Effort: medium.

### Today, one moment at a time (the Fable review, October 22, 2026; the owner: do it)

**The verdict.** One card at a time is the right shape for the top of Today, but on its own it is a half fix. Today is
crowded because three systems each own "what to do next" (the Rekindle missions, the Next up band on the flame, the
open tile in Your day: three "Start" buttons for the same two morning minutes), and because the game voice (points,
"+5", levels, "1 of 3 lit") talks over the identity voice ("you came back"). Fix the owner of "next" and the voice, and
the one-card rule follows. Keep every rule that counts progress; cut most of what displays it on Today.

**What the pictures showed** (`docs/today-review/`, a made-up person: `before-*.png` the app today, `mock-*.png` a
rough mock, not the app):

- The morning after a slip on day 9 of quitting: the Rekindle card, then the flame with "TOWARD GRADUATION 7 of 90". The
  gate is seven clean days in a row, which arrives on day 7 or 8 for anyone doing well, so the 90 shows up the morning
  after their first slip. That is a big goal pushed early.
- A calm day: "Lesson 5 · Start" on the flame band and again, bigger, in Your day. "+N points" four times on one screen.
- Stepping down, the morning after a slip: nothing says a slip happened. The full Rekindle fires only for the first slip
  in seven days, so the people who slip most often get the least care the next morning.

**What decides the one card.** One pure function in core, `moment.ts`, takes the log and the clock and returns one
card. First match wins:

1. A pause in progress (the slim banner; it is live).
2. In the hard hours now: SOS forward, plus "talk it through".
3. The morning after a slip, until the sunrise check is done. In every mode, including step down, for every slip, not
   only the first in a week.
4. The day of a slip, after it: the care card, one small thing.
5. A talk-through due: decide now, it passed, look back.
6. Hard hours in the next two hours: the plan card.
7. Days away not known: the fill-in row.
8. The Sunday review, Sunday and Monday.
9. One-time moments: first week done, Day 1 tell the safe person, a counting switch note, a paused reminder.
10. A calm day: the day's next stop (last night, lesson, check-in, wind-down). Everything done: "All done. Rest well."
    and the identity line.

When two moments overlap, the second becomes the card as soon as the first is done, and a one-line "and one more" under
the card names it. The asks (account, tip, counts) are never the card: they stay one at a time under Your day, with
the rules they already have.

**Always visible, in this order.** The date and the "who I am becoming" line. The moment card. SOS with "Already
happened" and "Planning a slip?" under it (care is never locked; these are the log's doors). One standing row: a small
flame, one number, one line, opening Milestones. Your day as plain rows; the open stop lives in the card above, never as
a second tile with its own button.

**The one number** holds what was earned and never drops to zero. Quitting: no-slip days in the last 7, and in the
first week "6 of your first 7 days". Stepping down: this stretch, with the best beside it. For 72 hours after a
run-ending slip, hours since it (the owner, October 21). The way to graduation stays off Today until 30 days hold, and
lives in Milestones from day 7 as now.

**One tap away, and where.** Level, points, badges and the forms: Milestones, from the flame row. The mode chip: More
only. The days card and the step-down ruler: Journal, Days (already there). Today's entries: Journal, Days, today. The
Sunday goal's "2 of 5 nights": the standing row's line, Monday to Saturday. The first-pattern line: a one-time calm-day
moment, then Journal, Pattern.

**Merge or cut, by CLAUDE.md's question.**

- Points: keep the rules (the source of truth for levels; earned stays earned). Remove every "+N points" and the level
  bar from Today. A number to chase is a cost.
- Levels and badges: keep both, in Milestones. The flame's form name is the only level word on Today ("a Torch"). The
  level-up celebration stays (the flame growing is the identity picture). Badge pop-ups become quiet toasts.
- Weekly quests: already retired. Remove the quest card and quest celebrations from the app; the legacy rule stays so
  points earned stay.
- Rekindle missions: rebuild as roadmap move 3. Until then, take "Decide now" off Today: the run question belongs in
  the sunrise check, where the owner put it.
- Modes: keep all three rules (step down is real clinical practice). Cut the chip from Today. The auto-switch notes
  stay as one-time moments.
- Streak-like numbers: "best 56 h" and "longest run" hold what was earned and may stay in the standing row. "7 of 90"
  moves as above.
- Nudges: keep, as a low-priority moment.
- Asks: keep the tip jar, the Support button at the top, and the rules. All three asks stay below Your day.

**Risks and how they are met.** Two hard things at once: the "and one more" line and the promotion rule; the hard-hours
card outranks everything but a live pause. The big flame sky leaves Today: the small flame row keeps it one tap from
Milestones, where the form still grows. "Today so far" moves to Journal: the toast after logging and the standing row's
"1 logged today" cover it. Showing or hiding is UI only, so nothing earned or synced changes; the graduation gate is
display only (`ready` and the award stay). The sunrise check for every slip in every mode adds sunrise points for more
people, which only adds.

**Steps (each one commit; each marked with its effort):**

1. **Medium.** Core `moment.ts`: the priority list as data with words and the action, plus tests across scripted days.
2. **Medium.** Today rebuilt on it: header, the moment card, the SOS block, the standing row, Your day as rows, the asks
   under it. Points chips, the level bar and the mode chip removed from Today.
3. **Medium.** The pieces moved: entries to Journal, the Sunday goal line into the standing row, the mode label on
   More, the small flame row opening Milestones.
4. **Medium.** The graduation number on Today waits until 30 days hold; Milestones keeps the line from day 7. Tests in
   `graduate.test.ts` and `hero.test.ts` updated.
5. **Low.** The quest card and quest celebrations removed from the app; `core.js` untouched.
6. **High.** Roadmap move 3: the sunrise check and the comeback flames for every slip in every mode, lighting themselves
   from what the person really does, the run question inside the sunrise check and off Today. Points for the sunrise
   check unchanged; nothing earned is taken away.
7. **Medium.** The story-test harness: a scripted week of a made-up person walked through the real web app with a
   picture per day (Playwright against `expo export --platform web`, the clock fixed with `page.clock`, the log seeded
   into `localStorage` under `daybook:` keys; the review's pictures were made this way).

**Done (October 22, 2026), all seven steps.** Today is the one card (core `moment.ts` `pickMoment`), SOS, the standing
row (`standRow`) and Your day as rows. The sunrise check comes after every slip in every mode (`sunriseDue`); three
flames light themselves (`rkLights`); from `RK_BACK_FROM` (2026-10-19) a waiting run is also saved by the sunrise check
plus the third flame (core.js `rkThirdOf`, beside the old missions, which still save it). `npm run story` walks two
made-up people through the web app.

**Changed (October 24, 2026): no "morning after" card.** The owner: it asked "what came before the slip" with no context,
and it sat on Today all day (seen at 5:27 PM). The card and its questions (what came before, last night's screens, the
if-then plan) are gone. Coming back is now the sunrise check: Today marks it (`srDone`) the first time it opens on the
day after a slip (or a later day while the run waits), so the second flame, the +15 points and saving a run by coming back
all still work with nothing to answer. The rule for points did not change, so past days count the same. The one question
left is the run's, when the slip's Rekindle closed before "keep it going or start fresh?" was answered (`sunriseAsk`):
a sunrise-check card says "Your run question from last night is waiting", in the morning only (rollover to noon), until
it is answered; unanswered, the run is simply kept for now. The sunrise screen asks only that.

**Changed (October 24, 2026): the next stop grows in Your day.** The owner asked for both: the card at the top of Today
stays, and in Your day the stop that is next grows in place into a bigger card in its own colors, with a full-width
button (its own word: Start for a lesson, Check in, Start the wind-down). The other stops stay slim rows. Both open the
same thing (core `openTile`, which also turns a lesson behind an account into a re-read).

Choices made on the owner's behalf, to revisit if they feel wrong:

- The third flame is "the next urge ridden out, or a full day with no slip" (the open question above).
- The talk-through waiting to decide ("Deciding at 9 PM") and the "Your plan, talked through" state are not the card;
  the card shows decide now, it passed and look back, as listed.
- The "hard hours held" card left Today; the toast when they are kept says it, and the count stays in Milestones.
- The Sunday goal's extras (the if-then plan, the harder day, the note) moved with the goal card to Journal, Days.
- The first pattern is the card for one day only (kept on the device), then it lives in Journal, Pattern.
- A reminder note that is not "paused" is the card only once the day is done.

Left, not in the seven steps: badge pop-ups as quiet toasts (the review's "merge or cut" list; the story runs show
pop-ups most days). The slip's own Rekindle scene still lists "one small thing" as its only mission.

### Feedback and opt-in counts (the owner, October 22, 2026)

The owner chose: **opt-in counts** (off until the person says yes), an **anonymous feedback box**, and four questions to
answer first: do people come back after a slip, where setup loses people, which features are used, and do people stay
(1, 7 and 30 days). This changes the rule "never add analytics" in CLAUDE.md, by the owner's choice, to the narrower
rule below.

**The promise (what CLAUDE.md, the privacy page and the store label will say):**

- Off until the person turns it on. Asked once, at a calm moment (never after a slip, never in the hard hours), and a
  switch in More at any time. Saying no changes nothing else.
- What is sent is a short list of counts, once a day, for days already over: "opened SOS 2 times", "finished setup",
  "came back 1 day after a slip", "day 7 of using Daybook". Never a word the person wrote, never a time, never a trigger,
  never an id, never the log.
- The server keeps only **totals per day** ("SOS opened 41 times on October 30"). It never stores one person's counts,
  so nothing can be traced back to a person, even by the owner. No IP addresses are kept.
- The words of every count are listed on the privacy page, and the app shows the person exactly what it would send.
- Feedback is typed in the app and sent with no name and no email, unless the person adds one to get a reply.

**How it is built.**

- **Core, `packages/core/src/pulse.ts` (new).** The fixed list of counts (any other name is refused on both ends); the
  day's counts kept on the device; the batch for the days that are over; the counts worked out on the device:
  - _Do they stay:_ one "active" count a day, in a band of days since Daybook was first opened (day 0, 1, 2 to 6, 7 to
    13, 14 to 29, 30 and on). Totals per band give the 1, 7 and 30 day picture without knowing who anyone is.
  - _Setup:_ the furthest setup page reached and whether setup was finished (kept on the device from the first page,
    sent only once the person says yes, so a person who closes setup and comes back later still counts).
  - _Features:_ SOS opened, each tool used, Talk it through finished, a lesson finished, a check-in, the sunrise check,
    the morning questions, a Rekindle step.
  - _Comebacks:_ when the app is next opened after a slip, how soon, in bands (the same day, the next day, 2 to 3 days,
    4 to 7, longer). Only the band is sent, never the slip.
  - The platform (iPhone, Android, web) and the app version, so a bug in one build shows.
- **Server, a new function `daybook-pulse`**, apart from the sync function, so the open (no sign-in) door can never reach
  anyone's log. Its own table `daybook-pulse` (pk = the day, sk = the count's name, n = the total; feedback as its own
  items, kept 180 days). Routes, through CloudFront like `/sync`:
  - `POST /pulse` (no sign-in): one day's counts. Every name is checked against the list, every number capped, the body
    small; a ceiling on writes a day, so no one can run up a bill.
  - `POST /pulse/feedback` (no sign-in): the words (up to 2,000 characters), an optional reply address, the platform and
    version.
  - `GET /pulse` (signed in, and only as the owner): the totals for a range of days and the feedback.
  - Its role is made in `infra/bootstrap` (**the owner runs it once**, as before): it may only add to and read the pulse
    table. The function, table and routes are in `infra/app`, so a deploy makes them.
- **App.**
  - The ask, once: a Today card on a calm day from day 2 ("Help make Daybook better for the next person?"), Yes / No
    thanks, with "See exactly what is sent".
  - More: a switch, the list of what was sent last, and **Send feedback** (a sheet: a text box, an optional reply
    address, Send).
  - **Stats** in More, seen only when signed in as the owner: comebacks, the setup funnel, features, the 1/7/30 day
    picture, and the feedback.
- **Words that change:** CLAUDE.md (the rule), `privacy.html` (a section that lists every count), `about.html` and
  `llms.txt` ("no tracking" stays true; "no analytics" becomes "anonymous, opt-in counts"), `docs/launch.md` (the App
  Store privacy label: Usage Data, Product Interaction, not linked to the person, not used for tracking, and the same in
  Google Play's Data safety form). **The owner updates the labels in App Store Connect and Play Console before a build
  with this ships.**

**Steps (each one commit; each marked with its effort):**

1. **High.** CLAUDE.md's rule, and core `pulse.ts` with its tests (the list, the bands, the batch, the device-side
   counts; nothing in a batch can carry a word, time, trigger or id).
2. **High.** The `daybook-pulse` function and its tests (checks, caps, totals only, owner-only reads); `infra/bootstrap`
   role; `infra/app` table, routes and CloudFront path; deploy workflow builds it.
3. **High.** The app sends: the counts wired into the screens, the daily send, and nothing at all while it is off.
4. **Medium.** The ask on Today, the switch and "what is sent" in More, Send feedback.
5. **Medium.** The privacy page, About, llms.txt and launch.md.
6. **Medium.** The owner's Stats page.
7. **Owner.** Run `infra/bootstrap` once; set the GitHub secret with the owner's account id (Stats shows it); update the
   App Store and Play privacy labels.

**Done (2026-10-22, high):** steps 1 to 3. The counts are built and tested end to end against a stand-in server, but
nothing is sent yet: the pulse is off in Terraform (`var.pulse`) until the owner applies the bootstrap stack, and the app
only asks once a build has `EXPO_PUBLIC_PULSE_URL`. Setup's funnel counts every page up to the furthest reached,
including pages that were skipped because they did not apply (the reminder page on the web, the tip page on Android, the
account page when signed in), so read those three as an upper bound. Next: steps 4 to 6 (medium).

**Done (2026-10-22, medium):** steps 4 to 6. Today's ask (core `pulseAsk`: from day two, 9 AM to 8 PM, no slip today or
yesterday, not soon after an SOS, never beside the account or tip ask), the Anonymous counts sheet (`/counts`: what is
sent, what never is, the last batch exactly, the switch), Send feedback (`/feedback`), the privacy page (every count
name, with a test that fails if one is missing), llms.txt, and the store labels in launch.md. Stats (`/stats`) reads the
totals and feedback as the owner; it appears on More once this device has opened it as the owner, so the first time it
is opened by its address. Stats signed in as the owner is not tested yet (it needs the pulse on). Left: step 7 (owner).

## iPhone bug hunt (October 19, 2026)

The iPhone app was walked in the iOS Simulator (iPhone 16 Pro, iPhone SE 3rd generation, iPhone 16 Pro Max, iOS 26.5) as
made-up people: A, brand new at 11 PM (SOS before setup, the whole setup, the first check-in); B, day 3 the morning after a
slip (Sunrise, the Today cards); C, about 60 days in (many logs and lessons, a slip on day 60, the Sunday review, the
Journal calendar, the pattern). Also dark mode, the largest text size, VoiceOver labels, the keyboard, a forced quit, and
the notification prompt. Every log was made up on the spot; no one's real data was used.

**Found and fixed**

- **A big gap above every tab page's title.** `Screen` padded the top by the safe area and iOS added it again
  (`contentInsetAdjustmentBehavior="automatic"`). It is `"never"` now. Sheets (points, a day, an entry, a badge, the
  account) had the same extra band and lose it on iOS too.
- **Learn flashed a wrong layout when it opened** (the header, then an empty map, then a jump to the next lesson). The page
  scrolled to the next lesson only after it was drawn, and the lands near it were drawn a moment later. It stays out of
  sight until it is in place, then shows.
- **The points number was cut off at the top** ("How your flame grows"). A 30-point number sat inside a body line with a
  21-point line height, and iOS clipped it. It is its own line now. The other big numbers (Today, the slider, the Sunday
  review, setup) were checked and are whole.
- **Opening and closing a tile in Settings (and every collapsible tile) lagged for up to two seconds.** Timing it showed the
  animation restarting about 60 times per tap: the content was squeezed with the growing box, its measured height
  changed every frame, and each change started the animation again. The content is measured out of the flow now; one
  tap is one animation of about 290 ms.
- **The Journal calendar put every date under the wrong weekday.** Seven cells of 100/7 percent rounded up on iOS, so
  Saturday wrapped to the next line. The month is drawn in week rows now.
- **The loop picture's arrows (setup, the habit lesson, Talk) were drawn off their lines**, one pointing backwards: SVG
  markers render badly on iOS. The heads are drawn as part of each arrow.
- **At the largest text sizes, words broke in the middle** ("Tuesda / y", "Tod / ay") and the tab bar covered half the
  page. Every Text now comes from `components/text.tsx`, which lets text grow up to 1.5 times (headings 1.25 times, tab
  labels and words on pictures about 1.15 times). The hero card and SOS were fixed at that size too.
- **Setup forgot its place.** It was kept only in memory, so if iOS closed Daybook in the background, a new person started
  again at the first question. It is kept on the device now (never synced) and let go once setup is saved.
- **On a phone with a Home button, the raised SOS button covered half of its label.**
- **The reminder offered after a late check-in was 11 PM**, against the rule that Daybook never picks a night time by
  itself. A check-in after 10 PM offers 10 PM.
- **Setup's sample "When it happens" chart had its hour labels in the wrong places** ("6 PM" under the 10 PM bar).
- Smaller: a band of the page color behind the clock and battery, so scrolled cards no longer run under them; Journal days
  say what their times are ("Logged at 9:30 PM"); Rekindle writes points with a comma; the Sunday review's week bars all
  show their date; lone links at the bottom are centered; setup's 10:00 PM fits on one line; "Very strong" fits in SOS;
  the backdrops that close a sheet are buttons for VoiceOver.

**Checked, nothing wrong:** points and level never dropped with a slip on day 60 (2,935, then 2,940 for the honest log;
level 38 kept); SOS before setup saves the entry and carries it into the first day; Sunrise and Rekindle; the keyboard
never covered a text box; the notification prompt shows on the setup page from a fresh install; dark mode; the Pro Max.

**Left, with why**

- **The day after a first-week slip, Today's flame says "No slip · 0 of the last 1 day."** It is the rule for the first
  week (`graduate.ts`), but a big zero is the first thing seen the morning after. A design call for the owner.
- **The Sunrise plan choice "Use Reach a person in Daybook."** reads oddly. The words are in the legacy rules and the
  golden fixtures, and saved plans hold them, so changing them needs a word map in `normSettings`. The owner's call.
- **The Sunday review's clock picture is shrunk to make room** even when there is room to spare (the shrink-to-fit for
  short phones). Changing it touches every page that fits a picture; worth its own careful pass.
- **Seen once, not repeated:** with the on-screen keyboard up, the first tap on "Add" in the review's own-words box only
  closed the keyboard; in setup, a second tile tapped right after the first was not picked. Both worked every other time.
- **Not walked:** a real account (user D). Signing up needs an email code, and the simulator has no address I control, so
  sign up, sync, sign out, sign in and Delete my account were not tested. Rotation is off on purpose (the app is portrait
  only). The SE could only be checked through links: tapping on it needs a one-time OK in the simulator panel.
- Support opens the tip page in Safari on iOS. App Store rules (3.1.1) are strict about payments that leave the app; it is
  worth a look before review, if that has not been settled already.

### Part 2: the screens part 1 did not walk

Walked on the iPhone 16 Pro (light and dark), the largest text size, the iPhone SE (3rd generation) and the iPhone 16 Pro
Max, as the made-up person C (about 60 days in): the More tab and every Settings section, My plan (all four panes, an
if-then plan and a reason edited, a calm move added, the slip steps), a full lesson read, practiced and finished, a
checkpoint, Talk it through to the end, every SOS tool's first screen and a breathing session, the morning questions,
the wind-down and good night, Going deeper, the mode, growth, milestones, points, day and entry sheets (an entry edited
and deleted), every help page, the sources and privacy.

**Found and fixed**

- **The keyboard covered text boxes low on a page.** No page, sheet or full-screen moment made room for it: in My plan,
  "Add a calm move" sat completely under the keyboard. They all make room now, and a page or sheet lets the keyboard be
  dragged away.
- **Owner's rule: no link that only does what the X does.** "Not yet" (wind-down), "Not now" (SOS, the log, Going deeper
  twice, Reach a person) and "Later" (morning) are gone. The pause keeps its "Not now", because it also stops the timer.
  The rule is in CLAUDE.md.
- **The wind-down did not fit:** its note ran into the home bar and "Not yet" was off the screen; on the SE the main button
  was too. The night sky shrinks, then steps aside. Good night's button was below the fold for the same reason.
- **The sleep and check-in sliders jumped about 70 points under the finger** on the first touch, because "Skip this one"
  vanished. The link keeps its room now.
- **"Behind this lesson" stopped short of the screen bottom**, with the lesson's Next button peeking out under it. It is
  laid over the whole screen now.
- **In a lesson's question, the comment under a picked answer could land below the card's edge.** The card scrolls to it.
- **A page opened over a sheet or a full-screen moment had an empty band at the top** (Settings from the privacy sheet;
  My plan, help or Settings from a lesson). It no longer pads for the status bar there. The checkpoint's "Read it in My
  plan" leaves the checkpoint first, so Back says the right place.
- **"Add an entry" had its two answers at the top.** They sit low now, by the thumb.
- **Deleting an entry asked below the fold**, cut off. The sheet scrolls to the question.
- **At the largest text size, My plan's tabs broke mid-word ("Learne / d").** Tab names stay on one line.
- **Settings said the Rekindle quest must be done "by the next night"**; the rule is three days (Where I am says so too).
- Smaller: the slip steps editor said "If I slip" twice; Settings' screens-off time had two labels; Settings said "Changes
  save as you type" where nothing is typed; the reasons editor put four group buttons between the box and Save (the
  groups come first now, so Save stays above the keyboard).

**Checked, nothing wrong:** every Settings switch, stepper and chip, the theme, the celebration preview, reminders (the
notification prompt), the lock prompt, saving and restoring (the file pickers open), the delete-everything question
("Keep my log"); reordering and reading reasons; the safety net and next steps; Talk's science cards and its plan; the
breathing timer; the help pages' links and Copy buttons; points never dropped. Graduation was not reachable (62 of 90),
and its route sends a person who has not graduated to Milestones, as it should.

**Left, with why**

- **Today offers a locked lesson as "Next up" with Start and "+10 points"**, and Start opens the account sheet. Without an
  account this happens every day after lesson 3, including the morning after a slip, which the account rules otherwise
  keep quiet (`accountAsk`). A design call: skip locked lessons in Next up, or say "opens with a free account" on the card.
- **On the SE, a few full-screen moments scroll** (Good night with its tips, a lesson's cover, Move's list). Everything is
  reachable and the main button is the last thing; the screens are simply taller than 667 points.
- **The software keyboard could only be tested on one page** (My plan's lists): the simulator lets it be turned on only
  while it is in front. The same setting is on every page, sheet and moment, so the rest should behave the same.
- A dev build shows "Open debugger to view warnings" on a cold start; it is not in the shipped app and was not traced.

### Part 3: graduation, the on-screen keyboard, and the iPhone SE

Walked on the iPhone 16 Pro and the iPhone SE (3rd generation) as a made-up person G: Day 1 on July 11, ten slips in the
last 100 days, so October 19 is 90 of 90 (seeded straight into the simulator's storage; nothing real). The hardware
keyboard was turned off, so every text box was tried with the on-screen keyboard. The SE's moments were measured (content
height against the 667-point screen), not only looked at.

**Found and fixed**

- **Graduation never happened on a fresh open.** At 90 of 90, opening Daybook went to Milestones instead of the
  celebration, and the award was not kept. Today records graduation as soon as it draws, but on a cold start the store
  still held the empty starting snapshot at that moment, so the change was made to nothing and lost. The store now holds
  what it loaded before anything draws. The same timing could drop the other changes Today makes on opening (the start
  moving to the first log, step-down counting). Checked after: the celebration opens once, the date is kept, a later
  visit to Today does not open it again, Milestones shows "See your graduation", and Today keeps the same cards with the
  flame in its cap and "Graduated · 90 of the last 100 days".
- **The graduation screen scrolled on every phone**, with "Keep going" as a small button in the middle of the page. It
  is a full-width button at the bottom now, and the flame gives up room on a short phone.
- **The keyboard covered the Save, Add and Done buttons under text boxes.** iOS scrolls a page only far enough to show
  the caret, so the box's lower edge and its button stayed under the keyboard (My plan's own-words lines, an entry's
  note in its sheet, and others). Every text box now brings itself and its button up to just above the keyboard
  (`components/keyboard.tsx`, used by every TextInput). In a sheet it also allows for the sheet starting lower on the
  screen. Checked with the keyboard up: My plan (Why, own words, a new rule, calm moves added and reworded), My reasons
  (add and the longer why), an entry's note, and the check-in's line about the day.
- **On the SE, Today's "90 of the last 100 days" ran under "Level 47 · Full Sun".** The words beside the big number
  wrap to a second line now.
- **On the SE, the check-in, the morning questions, the wind-down and the graduation scrolled** by 2 to 30 points. On a
  short phone a moment's parts sit a little closer, the big slider number is a little smaller, and the slider's waiting
  ring is smaller. All of them fit now, with the main button at the bottom. Talk, SOS, the quick log, the Sunday review,
  Go deeper and the tools (pause, breathe, move, 5-4-3-2-1, what do I need, name the thought, reasons) already fit.

**Checked, nothing wrong:** the largest text size on the graduation screen (it scrolls, the picture steps aside, Keep
going is the last thing) and on Today with the graduated card; setup's first pages and Talk's first steps; a slip after
graduation does not take the award away (the core test covers it; it was not walked in the simulator).

**Left, with why**

- **On the SE, Good night still runs about 60 points past the screen** because of its tips card ("If the thoughts get
  loud"). Everything is reachable and the button is last. Folding the tips into a tap is a design call.
- **Reach a person** is a list, so it scrolls on the SE by design. Sheets scroll too, as pages do.
- **On the SE the graduation flame steps aside** to fit the facts and the button. The cap still shows on Today and in
  Milestones. If the flame matters more on the celebration than the tip line, the tip line could move to the award page.
- **The yellow bar under Today's "90 of 90" is level progress,** and right under the graduation count it reads as
  progress toward graduation. Worth a look when Today is next touched.
- **Not walked with the keyboard:** setup's later text boxes (its own words, the person, who I am becoming), Sunrise's
  own plan (Sunrise only opens the morning after a slip), the Sunday review's note, and the SOS tools' own-words boxes.
  They use the same text box and the same pairing with their button, so they should behave the same.

**Decided after part 3 (October 19, 2026; the owner asked Claude to pick):**

- Next up never offers a lesson that needs an account. Without one, the lesson stop is a re-read of an open lesson.
- The day after a slip with no slip-free day in the window, Today says "Still going · Today counts" instead of a big zero.
- The Sunrise choice now reads "Open Reach a person in Daybook." (rules and golden expectations updated; old days keep
  what they saved).
- Good night folds its loud-night plan into one tap on phones shorter than 700 points, so it fits the SE.
- ~~The tip link is on the web only.~~ Reversed by the owner on October 20: the tip jar is part of the app and was
  wanted. It is back on iPhone (US storefront, 3.1.1(a)); see "Tips" under Launch site.
- Left as they are: the review clock's shrink-to-fit, the graduation flame stepping aside on the SE, and the level bar
  under "90 of 90".

**Onboarding and sign-in pass (October 19, 2026):**

- Setup is hard to skip. The "Skip setup and start a tracking week" link is gone. Closing SOS (or a tool or log opened from
  it) brings setup back, and so does Daybook coming back from the background. Only setup's own X keeps the welcome page up,
  until the next time. Checked on the web build and on the iPhone 16 Pro simulator.
- Setup ends with "Your plan is ready. Keep it safe.": a free account as the main button, "Keep it on this phone for now"
  as the quiet link. It is the last page before "Welcome in", after the plan is saved, and it drops out by itself once the
  person is signed in. No Back button there (the plan is already saved).
- "Sign in" on the welcome page and setup's first page now opens the account sheet on its Sign in tab, titled "Welcome
  back", instead of on Create an account. The keep-me-signed-in box no longer shows on the welcome page before sign-in.
- The free page said "Nothing locked"; lessons after the third open with a free account, so it says "No subscription",
  and the support page says "nothing behind a paywall".
- SOS before setup says "Setup can wait. This comes first." instead of "You can set up Daybook later."
- Not tested: creating an account and the email code (it needs a real inbox), and signing in to an account that already has
  a log. Those need the owner on TestFlight.

**Sign-up without an emailed code (October 19, 2026):** the pre-sign-up trigger confirms new accounts made in the app and
leaves the email unverified; Settings offers "Confirm your email" (a code, then password reset works), and a reset for an
unconfirmed email says so plainly. Built and tested (unit tests, Terraform validate); the owner applied `infra/bootstrap` and
`auto_confirm` is on. Not yet tried against the real Cognito from a phone.

## The remap (October 17, 2026)

A full walkthrough at phone size (new, day 3 after a slip, day 60) found that Daybook has grown into too many separate
systems: about 13 counters on Today with five different day counts, six reward systems, and a plan that read like a form.
The fix is fewer, bigger things, with nothing earned taken away. The owner's answers (October 17): yes to moving the day
numbers off Today, as long as Today stays extremely useful and motivating; yes to retiring quests and the wins ring; yes to
the merges; **no** to shortening setup (see step 5).

| Step | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Effort |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1    | Smoothness: pages, panes, opened cards and lesson cards ease in; Back names the page underneath; closing a tool or lesson returns to the page it was opened from; setup wording. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Medium |
| 2    | Today: one flame card with one day measure (the last 7 days, then the graduation count), one "Your day" list; runs and the month move to Journal. Today must stay extremely useful and motivating. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Medium |
| 3    | Progress: the flame and badges only; retire weekly quests and the wins ring (points already earned stay); five plain lines for how points work. **Done** (quests stop for weeks that start on or after October 19, 2026).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Medium |
| 4    | My plan and My playbook as one page (Why, Plans, Lists, Learned) that reads like a page and changes in place. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | High   |
| 5    | Setup keeps every screen; they are there for a reason. **Later, once the remapping is finished:** rework the setup screens' look, and bring back the old app's pictures of the app itself (`legacy/index.html` `obPicToday`: a small phone showing Today with notes pointing at the flame, the lesson and SOS; `obPicSos` with the tab bar). The owner found the old setup visuals much better. **Done** (October 18: each part washed in its own color, the page a white card, the legacy pictures back, answers low).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | High   |
| 6    | More and Settings as one tab; Learn: one path numbered in order, one lock line; Journal day rows. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Medium |
| 7    | The day's stops: Last night is two big taps that finish themselves (celebrations wait until then); the check-in is a one-minute full-screen moment, one question at a time; "Phone away" finishes the wind-down, and Good night carries the plan for a loud night and a missed check-in; Next up says "2 of 4 done"; the check-in's save words use the no-slip measure, not a run. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Medium |
| 8    | Talk it through: for a slip that feels planned, owed or certain, or when caring is low. Who it is for, what the mind is doing (moving pictures, each with its source), a talk (what the wanting is after, how much a different night is wanted), then three honest paths: change the plan, decide later, or go ahead with eyes open and look back (expected against what it gave, kept as evidence; the slip is logged). In SOS, the tools, and a low-motivation check-in. **Done.** Its science is also lesson 9 in Learn, “The picture and the real thing” (with Rekindle’s).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | High   |
| 9    | Hard hours: Daybook learns the two-hour window when slips (and urges, and talk-throughs) cluster, weekdays and weekends apart when it can. From two hours before, a bold card at the top of Today pushes Talk it through; a phone heads-up 90 minutes before (Settings, on by default); after a clean window, "You got through 9 to 11 PM", a calm move kept for good. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | High   |
| 10   | Rekindle, rebuilt in the style of Talk it through: the embers, then everything kept appearing one by one; "Right now, how do you feel?"; up to three short cards that fit the feeling (moving pictures, each with its source; cards read before are one line), always ending with kindness; your own record of clean days before each slip (also on the morning-after Sunrise); then the quest. A run "can keep going" instead of being "on the line". **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | High   |
| 11   | Your pattern (Journal, in place of Patterns): up to three plain sentences at the top, each jumping to its graph; are slips getting further apart (clean days before each slip with a trend line, and ridden out week by week); when (a 24-hour clock with the same hard hours as Today, and the days of the week); what sets it off (and what the pull was after); what is different on hard days (only differences that mean something); what helps. Points each day moved to the Points page. **Done.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | High   |
| 12   | The Sunday review, in place of the older ten-minute weekly review: a walk through the week on Sunday (and Monday, while last week is open), one screen at a time like a year-in-review story: the seven days, urges ridden out, when it came, what set it off, what helped, the slips (kindly), sleep and the other foundations, last week's goal, and eight weeks side by side (a better week is named; a harder one says what held). Each screen has one line of science with its source and lesson, and one longer card fits the week's hardest pattern. Then your take (what worked and what to change (Daybook's suggestions from the log, each with what it saw, or your own words), and one small goal for the week, then All done, with optional extras: an if-then plan for the hardest moment (shown in SOS and on Today), the harder days ahead (marked on Today), and a note to yourself, shown from Wednesday on. Goals the log can count (phone away, winding down, sleep, check-ins, reaching out, a lesson) show their progress on Today all week; older reviews stay readable in Journal > Weeks; an optional Sunday reminder on phones. **Done.** | High   |

| 13 | Learn as a map (October 18, the owner picked "stepping stones" from eleven mockups, and asked that it not look like Duolingo): the lessons are stones on one path through a land for each section, top to bottom, each land with a picture of its topic (core `section-art.ts`), its own sky and hills, trees and flowers, and a warm evening with stars and fireflies in dark mode. Done stones carry a check, the next one has a pin over it and its name beside it, the road walked glows gold; a tap opens a card with Start (or Read it again, or the account a locked lesson needs). A signpost starts each land, a trophy ends the path, and a floating card says which section is on screen. The order finished moves under the map. Lessons are often done out of order (from Today, a check-in, a help page or a review): each shows as done in its own place, the road glows gold between any two finished lessons, a lesson finished today wears a Today tag, and Up next is always the first lesson not done, the same on Today, the map and a lesson's Next button. Layout and its tests in core `lesson-map.ts`. **Done.** | High |

## The walk of October 18: three people, five fixes

After the remap, Daybook was walked at phone size (390 by 844) as three people: someone opening it for the first time at
11 PM, someone on day 3 the morning after a slip, and someone on day 60 who has just slipped after 49 clean days. Mockups of
each fix (the real screen with the change painted on) went to the owner in the chat. The owner said to build 1, 3 and 5, and
to think 2 and 4 through first (October 18).

Ranked by how much each one protects hope, and how likely it is to make someone quit:

| #   | Fix                                                                                                                                                                                                                                                                                                                                                                                                                       | Who it hurts now                                                                                                                                    | Size   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | **Help comes first, even before setup.** SOS works with nothing set up (`sos.tsx` redirects home when there are no settings); an "urge right now?" row on the first setup page and an SOS pill on every setup page; Learn, Journal and More say what setup opens instead of being blank. **Done.**                                                                                                                        | The 11 PM first-timer: SOS first appears on page 20 of 40, and a tap on SOS before setup does nothing. This breaks "never lock care".               | Small  |
| 2   | **After a slip, the run waits.** The first slip in 7 days no longer puts the run on a one-day clock: it waits three days while the Rekindle quest is done, every mission still required (the owner's reason: keeping a run after a slip should take work, but stay possible). A quest that closes unfinished, or a second slip, is told the next morning with what is kept. Thought through below; **done as version 2.** | The day-60 person: "Keep your 49-day run going · 0 of 4 lit · ends tomorrow night", at the top of Today a minute after the slip.                    | Medium |
| 3   | **One day number, and never "Day 1" after a long run.** "Day 1 of your comeback" became "The morning after" on Today and "Welcome back." on the sunrise check ("49 days, still yours" waits for fix 2, since the quest still asks to keep the run); the tracking-week chip "Day 1 Sun" says "Counting starts Oct 25". **Done.**                                                                                           | Everyone: Today shows two or three day numbers at once ("day 61", "Day 1 of your comeback", "58 of 90"; "Day 1 of 7" and "Day 1 Sun").              | Small  |
| 4   | **The morning after: one thing at a time.** The sunrise check holds last night's questions; Today shows it, SOS, and "the rest of today can wait"; the Sunday review waits until later in the day. **Thinking it through.**                                                                                                                                                                                               | The day-3 person: six asks at 7:40 AM (sunrise check, one small thing, Last night, the Sunday review, Good morning, the lesson), two of them alike. | Medium |
| 5   | **Never cover the answer.** Messages (like "+5 points, you got through 9 to 11 PM") never sit over answers, wrap instead of cutting off, and wait while a slip is being logged. **Done:** at the top in full-screen moments, low on the tabs, and one from before stays behind when SOS or the log opens.                                                                                                                 | The day-60 person: the message covers the "I slipped" button at 10:45 PM.                                                                           | Small  |

Also seen, smaller, and decided by the owner (October 18, **done**): a level reached on a day with a slip is earned and
shown at once, but its celebration waits for the next day's first tap (core `checkNew`); "Quit for good" suggests "Quit,
starting tomorrow", on a first try too, and the tracking week stays for "understand my pattern" or no answer (core `obSuggest`). (The Sunday review's
seven-day strip looked wrong in the first screenshots, but that was its pop-in animation caught halfway; it is right.) What worked well: Rekindle itself (the embers,
"Still burning. Still yours.", the cards and the record of clean days), the Sunday review's kind words about the slip, and
the graduation count holding at 58 of 90 through the slip.

### Fix 2, thought through: the Rekindle quest (October 18)

**Why it exists.** A run is a record of keeping your word, day after day. Without a save, one slip drops it to zero, and a
cliff like that is exactly when "I already blew it" wins. The quest is the bridge: the first slip in any 7 days can be saved,
but only by doing what stops one slip from becoming a slide (one small thing within the hour, the phone away that night, the
sunrise check the next morning, and for a run of 14 days or more, tracing it back or telling someone). If saving were free,
the run would only count days since install, a slip would cost nothing, the recovery work (which is the actual treatment)
would have no pull, the person who handled a slip well and the one who spiraled would look the same, and saves would become
routine. The owner: keeping a run after a slip should take work, and it must stay possible.

**How it works today** (legacy `runLedger` and `rkOf`): first slip in 7 days only, a run of 1 day or more; three missions,
four from 14 days; all done by the end of the next day; a saved slip day counts in the run; 3 of 4 counts for nothing;
"screens stayed on" for that night makes it impossible at once; a second slip within 7 days cannot be saved.

**The walk** (four people and one more, screenshots sent in the chat):

- Feels right: the embers ("Still burning. Still yours.", "49 days. That is huge, and it still counts."), the missions
  themselves, and the save (celebrations, the badge, "Run saved: 51 days", the gold mark on the calendar).
- Threatened: the quest's headline "Keep your 49-day run going ... by tomorrow night" a minute after the embers; "0 of 4 lit ·
  ends tomorrow night" at the top of Today; "Finish the rest by tonight", shown right above "You are in your hard hours".
- Hopeless: 3 of 4 done, the deadline passes, and Today says nothing (Journal: "Longest run 49 days · Next goal 3 days");
  a second slip 3 days after a save ends the run in one line ("Your next run starts tomorrow"); and an honest "Not this
  time" to "did screens go off?" ends the run on the spot, under "Honest beats perfect. It counts either way."
- Confusing: Rekindle's record says 16 clean days before the slip while the quest says a 9-day run (the record counts the
  tracking week).

**Versions** (all keep the first-slip-in-7-days limit, every mission required, and the 4th mission for 14 days or more):

1. **Same quest, fair rules.** The clock stays (through tomorrow night). Phone away counts on either night, so an honest
   answer never ends a run; the words lead with saving ("Save your 49-day run. Four steps, through Monday night.");
   when a run ends (the clock, or a second slip), one card says so the next morning: "Your 49 days are kept", the longest
   run and the graduation count, and that a new run already started. Core: `runLedger`/`rkOf` (the missed rule, phone away
   on either night), the words in `rekindle.ts`, `view.ts`, `day.ts`, `actions.ts`, and a new `rkEnded` for the card.
2. **The run waits for you** (recommended). Everything in 1, and the save window is three days after the slip night
   instead of one: phone away on any one night, the sunrise check on any one morning, before the third night ends. A
   second slip in that time still ends it. Core: the same, with the deadline in `runLedger` moved from the next day to
   three days on, and the missions read across the window.
3. **Most of it is enough** (not recommended): 3 of 4 saves a run of 14 days or more. It ends the all-or-nothing, but it
   lowers the work for the longest runs, which is the opposite of the reason for the quest.

Either 1 or 2 changes golden fixtures on purpose (the save rules), updated by hand and explained in the commit, as before.
Separately: the record's clean days count from Day 1, like the run. **The owner said to choose (October 18): version 2 is built**,
with version 1's fixes, the kept card, and the record from Day 1 (core `RK_DAYS`, `rkEnded`; legacy `runLedger` and `rkOf`
changed in the smallest way). The golden fixtures moved on purpose, by a guarded script: only moments where a slip day's
save went from ended to waiting, or a phone-away now counts on a later night (with its Rekindled bonus, so some points and
one level went up, never down), and the changed words. Next to show the owner: "Next goal 3 days" after a long run.

## Money and the App Store (October 19, 2026)

The owner's decision: Daybook stays free for everyone, with a tip jar that unlocks nothing, so it is worth the time to keep
building. No subscriptions, no ads (they need tracking), no paid streak protection (it sells fear of losing a run).

1. **The tip jar** (core `support.ts`, built; hidden until `SUPPORT_URL` is set). Today asks once: a month in, from 9 AM to
   8 PM, never within four days of a slip (which covers the Rekindle quest), never beside the account card or within three
   days of its "Not now". The account card already owns the first week, so the tip ask waits a month, when a person knows
   whether Daybook helps. After either answer it never comes back; the link stays as a quiet row on More and a line under
   graduation. The owner then asked for it to be more like ScreenZen, with How We Feel's look (October 19): the setup says
   "Everything in Daybook is free" just before its end, with a Leave a tip button low and Continue as the main button;
   Today keeps a small Support button at its top right, hidden in the four days after a slip. Messages ("+5 points") now
   sit at the top on the tabs too, so they never cover a button. On iPhone, a link out to pay is allowed on the US App Store only (3.1.1(a), after Epic v. Apple; Apple may
   win back a small fee at the Supreme Court, not before mid-2027), so the iPhone app is offered in the US only while the
   link is in it. Google Play allows outside donation links only for tax-exempt groups, so when
   Daybook goes to Google Play (the owner, October 19), tips there go through Google Play's own payments, which take
   Google Pay: a few fixed tip sizes, unlocking nothing, with the same words. The same store tips (Apple's in-app
   purchase, which takes Apple Pay) would let the iPhone app reach countries outside the US. The tip page is a Stripe Payment Link (live October 19; the giver picks the amount).
2. **The App Store, from any computer.** Actions, App Store, Run workflow (`.github/workflows/store.yml`) runs the checks,
   builds on Expo's servers and sends the build to TestFlight. The one-time setup, the listing words, the privacy label
   and the review notes are in [launch.md](launch.md).
3. **Then marketing**, in this order once the morning after a slip (fix 4) is settled: the store and a home page, search
   (lessons as public articles), communities as the owner (said plainly, asking for criticism), counselors and group
   leaders, then launch sites. No paid ads, no fake reviews or accounts, nothing aimed at teenagers, and no counting of
   people in the app: only the stores' own download counts, the tip count, and a feedback link.

## Notifications that fit the person (October 19, 2026)

The owner: plan when and how Daybook notifies, from the best apps, by how the person is doing, and adapting to how they
respond, so people do not turn notifications off. The owner said to go ahead on the suggested answers. **Built** (core
`nudges.ts`, tested in `test/nudges.test.ts`; the app's `lib/reminders.ts`, `_layout.tsx` and `components/nudge-card.tsx`).

What was there before: all made on the phone, no server. Morning, check-in and wind-down
reminders and the Sunday review are off until turned on; the heads-up 90 minutes before the hard hours is on; Talk it
through can set a one-off. They repeat daily whatever happens, the phone is asked for permission only when one is turned
on, and one Android channel holds them all.

What the best apps teach:

- **Duolingo** picks each day's reminder with a bandit that learns which messages work for each person, times it from
  when they last practiced, and stops when reminders are ignored ("These reminders don't seem to be working. We'll stop
  sending them for now."). Its strongest lever is the streak about to end. Daybook takes the learning, the timing and the
  stopping, and never the loss: a notification that sells fear of losing a run breaks "earned things stay earned".
- **Headspace and I Am Sober** ask for a time during setup and tie the reminder to the person's own commitment (a set
  time is an if-then plan). Asking in context, with a sample of the notification and how often it comes, is the common
  advice for the one permission prompt iOS allows; a "Not now" keeps that prompt for later.
- **HeartSteps** (a study of exercise prompts) found the same prompt lost about 2% of its effect each day until, by four
  weeks, it did nothing: people get used to a fixed reminder. Its next version sent prompts only when they fit the moment,
  with a daily cap. So a reminder that never changes is a reminder that gets ignored, then turned off.

The rules:

1. **Every notification is about something the person chose, is useful now, and is skipped when the thing is done.** A
   check-in done at 2 PM means no 6 PM reminder.
2. **At most three a day, an hour apart** (three, because Settings has always offered three routine reminders a person
   can choose; the setup turns on one, so most people get one a day, and a heads-up on hard days). The hard-hours
   heads-up wins over a routine reminder. Daybook never picks a time at night on its own: only the times the person set,
   and the heads-up before hard hours that fall at night, which is what it is for.
3. **After a slip, never more notifications, only kinder ones.** The next day's check-in says "A new day. Everything you
   built is still here." While the Rekindle quest is open, the check-in reminder says "Your Rekindle quest is still open.
   One small step today." On a Sunday, the check-in reminder carries the Sunday review too, so it is one notification. This joins fix 4 (the morning after).
4. **The habit takes over.** When the person checks in on their own before the reminder on 5 of the last 7 days, the
   check-in reminder becomes a backup: it comes 90 minutes after the set time (but half an hour before screens-off at the
   latest), and only if they have not checked in. Today says so once, with "Keep it at 6:00 PM" as the other choice. The goal is a person who does not need the app.
5. **Ignored kinds get quieter, then pause, and say so.** On the phone, each kind keeps a count: a tap, opening the app
   within two hours, or the thing done that day is a help; none of those within three hours is a miss. Three misses in a row step it down (daily, then every other day,
   then paused); one help steps it back up, never above what the person chose. When one pauses, Today says: "The
   check-in reminder has not been helping lately, so Daybook paused it." with Turn it back on and Leave it off (not in the
   two days after a slip, and never beside the account or tip card). Turning a reminder on in Settings starts it fresh.
6. **The time follows the person, with their yes.** When the check-in is usually done more than an hour after the set
   time (the middle of the last two weeks, at least five check-ins), Today offers to move the reminder there (again a
   month after "Keep") ("You usually check in around 9:40 PM. Move the reminder?").
7. **When the app goes quiet, Daybook fades, and stops.** Notifications are planned as one-offs (not daily repeats) for
   today and tomorrow, and planned again each time the app opens or the log changes. So if the person stays away, the
   routine ones stop after two days and four come-back notes take their place, at the time of day the app was last open
   (kept between 10 AM and 7 PM), only for someone who turned on a regular reminder, and Settings can turn them off
   ("If you are away for a while"): day 2 "Daybook is here when you are
   ready.", day 4 "Nothing is lost. One tap to pick up where you left off.", day 7 "A minute today is enough.", day 14
   "Daybook will stay quiet now. Everything is kept for when you come back." Then nothing, until they open it. This is
   the moment most people quit after a slip, so the words are all hope, never guilt.
8. **By stage.** The first week: the check-in, the Sunday review, and the heads-up once the log shows hard hours; small,
   close goals only. No milestone or points notifications ever (they are shown in the app, and pushing them makes a game
   of it). Still to build: after graduation, Daybook suggests the Sunday review alone, with a choice.
9. **The phone's own settings stay easy.** Each kind has its own Android channel (Check-ins, Hard hours, Sunday review,
   Follow-ups), so a person can quiet one without losing all. On iPhone, the morning and Sunday ones arrive quietly (no
   sound or light, `interruptionLevel: 'passive'`) and the rest normally; none is time-sensitive. If the person turns
   notifications off in the phone's settings, Daybook never asks again on its own; Settings says how to turn them on.
10. **Nothing leaves the phone.** No push server and no analytics: the counts live in the phone's storage, are never
    synced, and cost nothing at any number of people. The words still never say what Daybook is for.

**The ask.** A setup page right after the review (on a phone only, and on a walk-through only while the check-in reminder
is off): "When should Daybook check in with you?", with the time big and a sample lock-screen notification in the middle,
six evening times low, a line on what else comes and that none come at night, then Remind me (the phone's one prompt;
the check-in and the Sunday review turn on) and Not now. While no check-in reminder is on, the end of each check-in offers
one at about that time ("Remind me at 9:45 PM each day"); the hard-hours and Sunday offers stay as they are.

**How it is built.** Core `nudges.ts` holds the rules with no UI: `nudgePlan` returns the notifications to schedule (kind,
time, words, screen), `nudgeLearn` judges what was delivered when the app opens, and `nudgeCard` picks the one thing to
say on Today. The app's `_layout.tsx` runs them; `lib/reminders.ts` schedules the plan (about ten at a time, well under
iOS's 64) and hears taps; the count lives in `daybook.nudges` on the phone. A one-off from Talk it through is apart from
the plan and its cap. On the web nothing changes: a page cannot remind, so the setup page and the card do not show.
A real phone has to confirm the timing (TestFlight).

Earlier tiers, all done:

The owner's direction is in CLAUDE.md ("What the owner has asked for"). Everything here follows it. Build the tiers in order;
each tier ends with typecheck, tests, a look at the web build, and a merge to `main` (which publishes it).

| Tier | What                                                                                                | Model        |
| ---- | --------------------------------------------------------------------------------------------------- | ------------ |
| 1    | Graduation: a fun, permanent award (and remove the lighter Today). **Done.**                        | Opus, high   |
| 2    | Accounts: anyone can sign up in the app; sync, backup and most of Learn need an account. **Done.**  | Opus, high   |
| 3    | Levels: the new ladder, its pacing, and keeping every earned level. **Done.**                       | Opus, high   |
| 3b   | Accounts, redone: native sign-up and sign-in inside the app, no popup, and a better lock. **Done.** | Opus, high   |
| 3c   | Lessons: any "add this to your plan" is a one-tap button (first: the prayer lesson). **Done.**      | Opus, medium |
| 4    | Levels: the look, the art and the animations. **Done.**                                             | Opus, medium |
| 5    | Words and polish pass (long runs, slips, Milestones), and the owner's notes. **Done.**              | Opus, medium |

## Tier 1: Graduation

What the owner asked for: 90 days is the goal; graduating is an award kept for good; it is a celebration, not a different
app (Today stays exactly as it is); no "lighter Today"; the goal is not pushed until the person has gone a week with no
slip; and a slip near the goal must never feel like losing everything.

1. **Remove the lighter Today**: `packages/core/src/lighter.ts` and its test, `apps/mobile/src/app/lighter.tsx`, its Settings
   row and `_layout` entry, the Today offer and layout, and `quiet` in Hero. `settings.lean` and `leanNo` are ignored from now
   on; nothing needs to move.
2. **How it is earned: 90 no-slip days within the last 100 days**, not 90 in a row. A slip at day 89 makes the count 88, and
   it keeps climbing the next day. What Daybook shows is that count ("72 of 90 toward graduation"), never a run that resets.
   `GRAD_DAYS = 90` and `GRAD_WINDOW = 100` in one place in `packages/core` (a new `graduate.ts`).
3. **When it shows**
   - Before the first 7 days in a row with no slip (`longest >= 7`): nothing on Today. Milestones has one quiet line that
     graduation exists.
   - After that: progress in Milestones and a small line on the Days card ("Toward graduation: 41 of 90"), warm words, no
     countdown on Today.
   - From 80: a gentle "almost there" note, never framed as something that can be lost.
4. **Graduating is a party.** The first time the count reaches 90: a full-screen celebration (bigger than a level-up:
   fireworks or rising lanterns over the flame, a cap toss, haptics, the chime), then a "You graduated" screen with the date,
   the numbers that got them there (days, urges ridden out, lessons), and who they are becoming (`settings.becoming`). A
   shareable-looking card they can screenshot (no data leaves the device).
5. **The award stays for good.** `settings.gradAt` (the date, set once, never cleared) and a `graduated` badge earned from it,
   so it can never be lost to a slip or a rule change. The flame wears a small graduate mark (a cap or a laurel) from then
   on, at every level.
6. **After graduating**: Today is the same. Milestones shows "Graduated · March 3". The count keeps going ("still going: 97
   of 100"), as something to enjoy, not to protect. A slip after graduating goes to Rekindle like any other; the award and the
   mark stay. Optionally, a second and third graduation (another 90 within 100 after a slip) add a star to the award, never
   required.
7. **Tests**: the window count (a slip at 89 gives 88, then 89 the next day), the 7-day gate, the award set once and kept
   through later slips, setting changes and sync, and the words never saying lost, failed or reset.

## Tier 2: Accounts

What the owner asked for: a public app. Anyone can install it, go through setup and start using it with no account. A few
things wait for an account: sync, cloud backup, and Learn after the first lessons.

1. **Never lock care.** SOS, logging, Rekindle, the plan, the tools and Today always work with no account. Learn: the first 3
   lessons in the daily order are open; the rest show "Sign up to keep going" (the lesson list stays visible, so people see
   what is waiting). Lessons already finished stay readable.
2. **Sign up in the app.** Turn on self sign-up in Cognito (`infra/app`), with email verification and the same sign-in page
   (PKCE, no secret). "Create an account" and "Sign in" sit side by side wherever an account is asked for.
3. **Ask at good moments, never in a hard one.** A friendly card after the first level-up, after the first week, and when a
   locked lesson is tapped: "Keep your progress safe, and unlock every lesson." Never on SOS, Rekindle or after a slip.
   "Not now" waits a week.
4. **After signing up**, the log already on the device uploads (sync's first run does this), so nothing starts over.
5. **Strangers' data in the owner's account**: a short, plain privacy page in the app (what is stored, that it is private to
   them, how to delete it), "Delete my account" easy to find, and CLAUDE.md's privacy rule updated (logs are kept per person,
   only readable with that person's sign-in).
6. **Abuse and cost**: keep the per-person write cap and throttling; a daily cap on new sign-ups; Cognito's built-in email
   (about 50 a day) is enough at first; move to SES (about $0.10 per 1,000 emails) only when sign-ups pass that, and tell
   the owner first. The $5 budget alert stays.
7. **Tests**: the lock rules (which lessons are open, finished ones stay open), the prompt timing, and that nothing about care
   ever checks for an account.

## Tier 3b: Accounts, redone (the owner: "native in the app, no popup, extremely smooth")

The browser sign-in page (Cognito's hosted page, opened as a popup) and the lesson lock box are replaced.

1. **Native screens, no browser.** One account sheet inside the app: email, then password (with show/hide), then the
   6-digit code from the email, which fills itself from the clipboard or the keyboard's suggestion and moves on by itself.
   Sign in, "Forgot password" (code, new password) and "Send the code again" in the same sheet. Clear, kind errors.
2. **Talk to Cognito directly** from `apps/mobile/src/lib/auth.ts`, with plain `fetch` to the Cognito endpoint (no SDK, no
   secret): SignUp, ConfirmSignUp, ResendConfirmationCode, InitiateAuth (USER_PASSWORD_AUTH, then REFRESH_TOKEN_AUTH),
   ForgotPassword, ConfirmForgotPassword, RevokeToken. In `infra/app`: allow USER_PASSWORD_AUTH on the app client, and add the
   Cognito endpoint to the web app's Content-Security-Policy. Tokens are kept as today (keychain, or the browser per trust).
3. **Right after confirming the code, the person is signed in** (no second login), and sync joins the device's log.
4. **The lock, rebuilt.** Locked lessons stay in the list with their titles; tapping one opens the account sheet straight
   away, with one line on why, and after signing up the lesson opens by itself. No wall screen in between. The account card on
   Today opens the same sheet.
5. Remove the hosted-page flow (expo-auth-session, the redirect handling) once nothing uses it.
6. Tests: the request shapes against a fake Cognito, the code step, errors, and that a confirmed sign-up signs in.

## Tier 3: Levels, the ladder

Today: 30 levels, 10 flame forms with 3 small steps each, points from `5 × i × (i + 3)` (level 30 at 4,640 points).

1. **Measure first.** From the golden fixtures and a few made-up months, find the points of a light, a steady and a full
   day. Write them down in `levels.ts` so the pacing is checkable.
2. **The new ladder: 60 levels in 12 forms of 5 steps.** Pacing goals, against a steady day:
   - Day 1: a level-up from setup alone. First week: about 5 levels. First month: the third form.
   - Then each form takes a little longer, and the last forms are a year or more away, so there is always something ahead.
   - Two new forms at the top beyond Full Sun (for example **Constellation** and **North Star**), so long-time users have
     somewhere new to go.
3. **Every form looks clearly different**, and every step inside a form adds something you can see (a new element, not just
   a brighter color). The 12 forms keep the story: a spark, kindling, campfire, torch, beacon, rising (it took the lighthouse's place on October 19), sunrise, daybreak,
   bright day, full sun, constellation, north star.
4. **Nobody goes down.** Points stay the source of truth. Every old level maps to a new level at the same form or later
   (`OLD_TO_NEW`), the kept floor in `settings.seen.level` is converted once, and the new curve is checked so that no point
   total lands lower in form than before. Level badges keep their ids.
5. **Move levels to TypeScript.** `STAGES`, `LEVELS`, `levelOf` and `nextLine` move from `legacy/core.js` to
   `packages/core/src/levels.ts` (and are removed from `core.js`), with unit tests for the curve, the mapping and the floor.
   The golden fixtures change on purpose where levels show; say so in the commit.

## Tier 4: Levels, the look

1. **Art for 60 steps.** Redraw the flame emblem (`packages/core/src/emblem.ts` and the legacy EMBLEM it wraps) as a set of
   layered SVG parts per form, so steps add parts. Same style as today: round, warm, friendly.
2. **Always alive, gently.** Each form has a slow idle motion that fits it (the spark twinkles, the campfire flickers, the
   lighthouse beam sweeps, the sun's rays turn, the stars shimmer). Built with `Animated` like the lesson art, paused off
   screen, still under Reduce Motion.
3. **Level-up moments.** A step up: the new part grows in. A new form: a short transformation (the old form glows, bursts into
   light, the new one settles), then the existing celebration card. The graduation mark carries over.
4. **Growth path screen** (Milestones › Growth path): all 12 forms in a scrolling path, the reached ones lit and animated, the
   next one as a silhouette with how far away it is, in warm words.
5. Check in light and dark, on a small phone and a large one.

## Tier 5: Words and polish

0. SOS and the urge plan (the owner: yes, cleanly, without changing the flow). **Done:** late at night, the tools screen's
   line says "Your plan: When I am in bed late at night, I will …" (core `urPlanNow`, the first sentence of the line for bed or
   late at night), where it already said the Sunday plan; the Sunday plan still comes first. In the day SOS cannot know the
   feeling, so it shows no line. No new step.

1. Rekindle, the Days card, Journal and Milestones: words that honor a long run after a slip ("89 days. That is huge, and it
   still counts."), using the run that just ended. No "lost", "failed" or "reset" anywhere.
2. Setup's "Use it a lot less" goal: keep it as a gentle way in (recommended), unless the owner says otherwise.
3. Anything the owner noticed on the live site in the meantime.

## Fable review (October 19, 2026)

A read of the code, not a walk on a device: `packages/core` (the rules, sync, setup, accounts, graduation, nudges),
`apps/mobile/src` (the store, sync, auth, the setup, Today, the log, Settings, the account sheet), `services/api` and
`infra`. The iPhone bug hunts above were taken as known, and the decisions listed there are not reopened. Every
scenario below uses made-up people and dates. The one test throughout: does it help the person become, and see
themselves as, someone free of the habit?

The short version: the rules are sound and well tested; the app's words keep hope first; the weak spots are at the edges
that no test or walk has reached yet, and three of them can cost a person something they earned.

### Bugs

**1. A second device's first sign-in can replace the settings that hold earned things.** _Blocks testers._
Evidence: `apps/mobile/src/lib/sync.tsx:235-258` (`join`) and `:287-307` (`choose('combine')`), with
`packages/core/src/sync.ts:90-103` (`mergeRemote`: the newer settings record wins). The settings record holds `start`,
`day1`, `gradAt`, `seen`, the lesson notes and practice marks, the reasons, the plan and the setup record, and points
count some of it.
Reproduce: Person P has 60 days on the phone and no account. P opens the web app, does the setup there (a fresh settings
record, `start` today) and makes the account at its end. P then signs in on the phone. The account holds only a settings
record, so `accountHasLog` is false, the phone merges rather than asks, and the web's newer settings replace the
phone's. Day 1 jumps to today, the graduation count starts over, lesson notes and the plan are gone, and points drop.
"Combine them" does the same whenever the other device touched its settings later.
Fix: in `join`, when the device has a log and the account has none, drop the account's settings record before merging
(the device's settings go up with `markAllDirty`). In combine, settings follow the side with the real log (more days, or
the earlier `start`), never the newer clock. One client test: a fresh setup on a second device never replaces a log's
settings.

**2. Today asks for an account the moment setup ends, right after the person said "Keep it on this phone for now".**
_Hurts trust._ Evidence: `SETUP_PTS=20` (`packages/core/src/legacy/core.js:677`), level 2 starts at 18 points
(`packages/core/src/levels.ts:169-178`), `accountAsk` returns `level` at level 2 (`packages/core/src/accounts.ts:38`),
and the setup's link only moves on (`apps/mobile/src/app/setup.tsx:982`), so `acctNo` is never set.
Reproduce: finish setup, choose "Keep it on this phone for now", go to Today: the account card is there, on day 0.
Fix: the link applies `accountLater` (a week of quiet, the rule that already exists), and the level gate moves to the
first new form (Kindling, level 6, two or three honest days), which is the "first level-up" the plan meant.

**3. "Your account is ready" shows even when joining the account failed, and the next launch looks signed out.**
_Hurts trust._ Evidence: `apps/mobile/src/app/account.tsx:57-62` sets `done` before `startWith`; the done body
(`:129-149`) says "Your log is kept safe" unless the status is `busy` or `ask`; `startWith` catches the failure into an
`error` status with no `kept` (`sync.tsx:264-285`); at launch a session with no `kept` becomes `out`
(`sync.tsx:191-195`), which locks the lessons and shows the sign-in card again.
Reproduce: make an account with the sync API unreachable (airplane mode right after Cognito answers, or the gateway
throttled). Fix: the done step reads the status; on `error` it shows the message and a "Try again" that calls
`startWith` again. At launch, a session with no `kept` runs `join` instead of showing `out`.

**4. A stalled connection leaves "Syncing…" up for good, and no later round can run.** _Hurts trust._
Evidence: `sync.tsx:112` (`fetch` with no timeout) and `:144-148, 166-168` (`running.current` is only freed when the
request settles). Cognito calls have no timeout either (`packages/core/src/cognito.ts:66`), so the account sheet's
spinner can hang. Reproduce: start a sync and walk out of Wi-Fi range mid-request. Fix: an `AbortController` with a
20-second limit on every sync and Cognito call; an aborted round sets the "could not reach your account" status and
frees `running`.

**5. Records the account refuses are dropped without a word, and the status still says "Synced just now".**
_Hurts trust._ Evidence: `sync.tsx:156-160` ignores `r.refused`, which core reports
(`packages/core/src/sync.ts:152-179`, test `services/api/test/client.test.ts:191`). Two causes: a record over the size
cap, and a phone clock more than a day ahead (`services/api/src/sync.ts:103`). In the clock case every push is refused
and every dirty mark is cleared, so nothing ever reaches the account while Settings says it did.
Reproduce: set the phone's date a week ahead, log an urge, sync. Fix: the status keeps the refused ids ("3 changes could
not be saved to your account: check the phone's date and time"), and the clock case keeps the records dirty.

**6. The API's ceiling is 5 requests a second for everyone, and a throttled sync pauses until the next open.**
_Polish now, hurts trust with testers._ Evidence: `infra/app/api.tf:85-88` (burst 10, rate 5, for the whole API) and
`sync.tsx:132-135` (any 429 pauses with "Sync did not work this time"). Fifty testers whose check-in reminders fire at
6 PM is a burst of a hundred requests. Fix: 50 a second with a burst of 100 (still a ceiling; a request costs almost
nothing), and on a gateway 429 retry after a short wait instead of pausing; keep the pause for the daily allowance,
which has its own words.

**7. On the web, Safari can clear the whole log after a week away, and nothing says so.** _Hurts trust._
Evidence: on the web the log lives in the browser's storage (`apps/mobile/src/lib/store.tsx:3`, AsyncStorage is
localStorage there). Safari's tracking prevention deletes a site's script-writable storage after seven days of Safari use
with no visit to the site; web apps added to the Home Screen are spared. Reproduce: use Daybook in iPhone Safari with no
account and no Home Screen icon, use Safari for a week without opening it, come back to the welcome page.
Fix: on the web only, one plain line on the days card and the account card ("In Safari, a site's storage can be cleared
after a week away. Add Daybook to your Home Screen, or make a free account."), and a one-time Add to Home Screen card.
Care is not locked; the person is told.

**8. Day 0 opens with three zeros.** _Polish._ Evidence: `apps/mobile/src/components/today.tsx:117-134` (the tracking
card: 0 days logged, 0 urges ridden out, 0 slips logged). Fix: when all three are zero, one line: "Nothing logged yet.
Your first entry starts the log."

**9. "Sign out and remove it from this device" can lose unsent changes.** _Polish._ Evidence: `sync.tsx:309-325` only
syncs first when the log stays; the card says "Your account keeps your log either way" (`sync-card.tsx:153`). Fix: sync
first in both cases; if that fails, say how many changes would be lost and ask again.

**10. Two browser tabs can lose each other's "not synced yet" marks.** _Polish, web only._ Evidence: `store.tsx:178`
writes the whole dirty list from one tab's memory. Fix: read, merge and write the list in `persist`, or listen for the
`storage` event. Rare, and the loss is one missed push, not the record.

**11. A restored backup drops the Sunday review's picked answers.** _Polish, dev builds only._ Evidence:
`packages/core/src/data.ts:77` keeps `a` and not `sun`. Fix: `{ ...normReview(b.reviews[k], k), u: now }`.

**A design call, not a bug.** Graduation counts days with nothing logged, by the rule that a slip not logged is not a
slip (`packages/core/src/graduate.ts:41-46`). So someone who stops opening Daybook on day 10 and comes back a hundred
days later is graduated on that open. Honest by the rule, but it reads as a party for an app they did not use. A kinder
shape: after 30 days with nothing logged, Today says "Welcome back" and the award waits for the first logged day.

### Risks not yet tested

- **Real accounts against Cognito** (sign-up with no code, sign-in, "Confirm your email", forgot password, sign out,
  delete account). Not tried from a phone yet. Test on TestFlight and the AWS web app with a made-up inbox: make the
  account on the phone; sign in on the web (expect the web to take the phone's log); confirm the email from Settings;
  forgot password from the web; delete the account from the phone and confirm the web says the sign-in ran out and the log
  is still there. Check API Gateway's JWT authorizer takes the access token (`client_id`, not `aud`) on the first call.
- **Two devices and conflicts.** Phone and web, both signed in. Edit the same day on both while offline, go online, expect
  the later edit on both. Delete a day on one, expect it gone on the other. "Delete everything" on one, expect the other to
  return to setup, then "Bring my log back" within the week. Then bug 1's scenario, after its fix.
- **Reading older data.** No shipped version exists yet, so the risk is ahead: `normDay` drops fields it does not know
  (`core.js:380`), so an older build that re-saves a day written by a newer one loses the new fields, and sync spreads
  that. Keep new day fields optional and tolerated by `normDay` one release before they are written. If anyone used the
  legacy web page, their log does not carry over now that backup files are dev-only; worth a line to those testers.
- **Notifications.** Never seen delivered. Test on a phone with the clock: the check-in reminder at its time, skipped on a
  day already checked in, the kinder words the morning after a slip, the come-back notes after two days away, a tap
  opening the right screen, and the pause after three misses. On Android 14 and 15, check the reminder arrives on time
  under battery saving (exact alarms) and that the four channels show in the phone's settings.
- **Android.** Never built or walked. A pass on one real phone: the keyboard over every text box, the status bar band, the
  lock with a fingerprint, the keystore sign-in surviving a restart, the back gesture inside full-screen moments, fonts and
  haptics, and the Play internal track install.
- **The web on phones.** Safari and Chrome on a phone: Add to Home Screen, a cold start on `/setup` (handled), the lock is
  absent on purpose, "Stay signed in" unticked (the sign-in should go when the tab closes), and bug 7. The GitHub Pages
  preview has no sync (no `EXPO_PUBLIC_*` in `preview.yml`), so accounts are only testable on the AWS site.
- **Slow or no network.** Log offline for a day, then sync (the dirty list is tested in memory, not on a phone). A sync
  started on a weak signal (bug 4). The account sheet on a slow connection.
- **Large logs.** Seed three years through the shots seed, then time Today, Journal, the pattern charts and the first join
  (about 1,100 records: three pull pages, six push batches). Points and levels are recomputed on every change; a year is
  fine by reading, three years is unmeasured.
- **Cost with testers.** Fifty testers at thirty sync rounds a day is a few thousand requests a day: pennies. The $5 alert
  stands. Cognito's built-in email now only serves "Confirm your email" and resets, so its 50-a-day cap is not a limit on
  sign-ups.

### Features

Each one judged by the one test. Sizes: S under a day, M a few days, L a week or more.

1. **Identity sentences in Milestones** (S). Every count becomes a sentence about who the person is: "You are someone
   who rides out urges: 14 times." "You are someone who logs honestly: 3 slips, all logged." "You are someone who gets
   through the hard hours: 9 held." Nothing new is counted; the frame changes from score to self. Touches "Progress is
   never all or nothing" (these only go up).
2. **Time given back** (S). The setup already works out the hours a year. From Day 1, one line on Milestones: "About 18
   hours given back so far", from the setup's rate and the days with no slip. A gain that never drops, tied to the life
   the person said they wanted. Touches "No big goals pushed early": it stays off Today.
3. **"Becoming" at the sunrise check and on graduation** (S). The sentence from setup shows once more the morning after
   a slip ("Still true: I am becoming someone who is free of this."), and on the graduation screen. Hope first, in the
   person's own words, at the two moments it matters most.
4. **Tell your safe person you started** (S). Day 1 offers the same hand-off Rekindle has for a slip: a prefilled text in
   the person's own messaging app, nothing sent by Daybook. Someone who does not hide is the identity. Touches privacy:
   nothing leaves the device except by the person's own hand.
5. **The first pattern sentence, early** (M). The pattern needs weeks of data; the sense that "this app gets me" is wanted
   in week one. After the third logged urge, one line on Today: "Two of your three urges came after 10 PM. Your wind-down
   is already set for 10 PM." Built on `risk.ts` with a lower bar for words only (no heads-ups until the real threshold).
6. **A seven-day look back on day 7** (M). One screen, once: what was logged, what was learned, the sentence they chose,
   and the next small goal. It closes the tracking week as a thing finished, not a count to keep. Touches "No big goals
   pushed early": the 90 is not mentioned here.
7. **Add to Home Screen on the web** (S). A one-time card with the two taps. It protects the log (bug 7) and makes the web
   feel like the app.

Ideas that would only win attention, and so are not proposed: a Home Screen widget with the day count (a number to
protect); daily quote notifications (noise, and the words show on a locked screen); a shareable streak image (a streak to
show off, which a slip then "breaks"); any leaderboard or community count; a countdown to graduation.

### Order of work

Before outside testers:

1. Bug 1: settings never replaced by a second device's fresh setup (earned things stay earned).
2. Bug 2: the setup's "Keep it on this phone" records "Not now"; the level gate moves to the first new form.
3. Bug 3: the account sheet tells the truth when joining fails, and launch retries the join.
4. Bug 4: timeouts on sync and Cognito calls.
5. Bug 5: refused records and a wrong clock are said, not hidden.
6. Bug 6: the API ceiling and the 429 retry.
7. Bug 7: the Safari storage line and the Home Screen card on the web.
8. The account walk on TestFlight and the AWS web app, two devices, with the conflict script above.
9. One Android pass on a real phone, notifications included.
10. Bug 8: day 0's three zeros become one warm line.

After:

11. Features 1 to 4 (small, all about the identity).
12. Feature 5, the first pattern sentence, then feature 6, the day-7 look back.
13. The graduation-after-absence design call.
14. Bugs 9 to 11 and the large-log timing.

### The plan, step by step (for the session that does the work)

Each step is one commit, marked with the Opus effort level it needs (see CLAUDE.md, Working style). The order is the "before outside testers" list above. Before each commit: `npm run format`,
`npm run typecheck`, `npm test`; for app changes, `npx expo export --platform web` and a look. Merge to `main` and let
it deploy. Count this month's AWS deploys first (`gh run list --workflow Deploy`).

**Step 1. Settings never replaced by a second device's fresh setup.** _Effort: high._ Files: `apps/mobile/src/lib/sync.tsx` (`join`,
`choose`), `packages/core/src/sync.ts`, `services/api/test/client.test.ts`.

- In core `sync.ts`, add `keepSettingsOf(here: Snapshot, recs: SyncRecord[]): SyncRecord[]`: when `hasLog(here)` and
  the account's records hold no day and no review, return the records without the `settings` record. Pure, tested.
- In `join`: on the merge path (`!there`, or the device has a log and the account has none) merge
  `keepSettingsOf(here, p.records)` instead of `p.records`. The device's own settings then go up with `markAllDirty`.
- In `choose('combine')`: settings follow the side with the real log. Add `pickSettings(here, recs)` in core: compare
  the device's day count with the account's; the side with more days keeps its settings; on a tie the earlier `start`
  wins; on a tie there too the newer `u` wins (today's rule). When the device's settings are kept, bump their `u` past
  the account's before merging (`changeSettings(st, () => {}, Math.max(now, theirs.u + 1))`), so the push wins and the
  other device takes them on its next pull.
- The ask card's words change: "Where both have the same day, the newer one is kept. Your plan and progress stay with
  the log that has more days." (`components/sync-card.tsx:111`).
- Tests in `client.test.ts`: (a) phone with 60 days, account with a fresh settings record only: after join, the phone's
  `start`, `day1`, `gradAt`, `learn.prac` and `reasons` are unchanged and the account's settings record is the phone's;
  (b) combine with the same shape: same outcome; (c) a new device (no days) still takes the account's log as it is.
- Done when: the three tests pass and the existing ten in that file still pass.

**Step 2. No account ask on day 0.** _Effort: medium._ Files: `apps/mobile/src/app/setup.tsx:982`, `packages/core/src/accounts.ts`,
`packages/core/test/accounts.test.ts`.

- The "Keep it on this phone for now" link applies `accountLater(st, tk)` through `apply`, then `go(1)`. `st` is set by
  then (the plan was saved on the review page), so `apply` keeps it.
- In `accounts.ts`, replace `level >= 2` with `level >= ACCT_LEVEL`, `export const ACCT_LEVEL = 6` (the first step of
  Kindling), with a comment: level 2 is 18 points and setup gives 20, so level 2 is day 0.
- Tests: "finishing setup and keeping it on the phone waits a week"; "asks at the first new form, not at level 2".
- Done when: a fresh setup ending in "Keep it on this phone" shows no account card on Today for seven days.

**Step 3. The account sheet tells the truth when joining fails; launch retries the join.** _Effort: high._ Files:
`apps/mobile/src/app/account.tsx:129-149`, `apps/mobile/src/lib/sync.tsx:171-208, 264-285`.

- In `account.tsx`, the done body has a third branch: `sync.status.k === 'error'` or `'expired'` shows the status
  message in the danger tone and a "Try again" button that calls `sync.startWith(session)`; keep the session from
  `keepTokens` in a ref so it can be passed again. "Done" stays available under it, with the line "Your log is on this
  device. Daybook will try again when it opens."
- In `sync.tsx` at launch: the `s && !k` branch sets the session and calls `join(s)` (inside a try, `fail` on error)
  instead of setting `out`. `useAccount` then reads `busy` as having an account, so nothing flashes locked.
- Done when: with the sync URL pointed at a dead address, creating an account shows the error and Try again, and a
  relaunch shows "Syncing…" then the error, never "Off".

**Step 4. Timeouts.** _Effort: high._ Files: `apps/mobile/src/lib/sync.tsx:108-128, 328-342`, `packages/core/src/cognito.ts:58-88`.

- A small helper in `sync.tsx`: `fetchWithin(ms, url, init)` using `AbortController`; 20 seconds for sync, used by
  `transport.call` and `callApi`. An abort throws a plain `Error`, so `fail` gives "Could not reach your account. Your
  changes are kept here and will sync later."
- `cognitoClient` takes an optional `timeoutMs` (default 20,000) and passes an `AbortSignal` in `init`; the `Fetch`
  type gains `signal?: AbortSignal`. An abort becomes `CognitoError('Network', ...)`. `test/cognito.test.ts`: a fetch
  that never settles is turned into the Network error within the limit (use fake timers).
- Done when: the tests pass and a round against a sink address ends in the error status within 20 seconds, with
  "Sync now" working afterwards.

**Step 5. Refused records and a wrong clock are said.** _Effort: high._ Files: `packages/core/src/sync.ts:140-179`,
`apps/mobile/src/lib/sync.tsx:139-169`, `apps/mobile/src/components/sync-card.tsx`.

- In `pushAll`, a record refused for "its time is in the future" is not acked (it stays dirty) and is reported with
  `why: 'clock'`; "too large" and "not a valid record" stay as they are (let go, reported).
- `SyncStatus` gains `{ k: 'on'; refused?: { n: number; clock: boolean } }`. The round keeps the refused list from the
  last push. The sync card's line adds "· 1 change could not be saved: the phone's clock is ahead. Check the date and
  time." or "· 2 changes were too large to save" after "Synced just now".
- Test in `client.test.ts`: the clock case keeps the record dirty and reports `clock`; the next push after the clock
  is fixed saves it.
- Done when: the test passes and the words are plain, with no contractions.

**Step 6. The API ceiling and the 429 retry.** _Effort: high._ Files: `infra/app/api.tf:85-88`, `apps/mobile/src/lib/sync.tsx:130-137`.

- `throttling_rate_limit = 50`, `throttling_burst_limit = 100`, with the comment updated (a ceiling against a runaway
  client, high enough for a few hundred people's reminders at once).
- In `fail`: a 429 whose body has no `error` (the gateway's own) does not pause; the round schedules one retry after
  3 to 8 seconds (random), once. A 429 with the allowance's words pauses as today. 413 pauses as today.
- Done when: `terraform validate` passes in CI and the client test "a gateway 429 retries once, an allowance 429
  pauses" passes (MemoryStore transport that answers 429 once).

**Step 7. Safari's storage and the Home Screen, on the web only.** _Effort: medium._ Files: `apps/mobile/src/components/account.tsx`,
`apps/mobile/src/components/today.tsx` (the tracking card and the sm card), a new `apps/mobile/src/components/home-screen.tsx`
with a `.web.tsx` body and a native stub, `apps/mobile/src/lib/prefs.ts` (one device flag).

- One line, web only, under the days card's sub text and in the account card's small print: "In Safari, a site's storage
  can be cleared after a week away. Add Daybook to your Home Screen, or make a free account."
- `HomeScreenCard`: shows once on the web when `window.matchMedia('(display-mode: standalone)')` is false and the flag
  is unset; two steps for Safari (Share, Add to Home Screen) and two for Chrome; "Got it" sets the flag. No "Not now".
  It sits after the account card on Today.
- `apps/mobile/public/privacy.html` gains one sentence under "On your device": the browser may clear a site's storage.
- Done when: the card shows on a phone browser and not in a Home Screen web app, and nothing shows on iOS or Android.

**Step 8. The account walk.** _Effort: owner, on devices._ Not code. On TestFlight and the AWS web app with a made-up inbox, in this order, writing
what happens into this file as a part 4 of the bug hunt: sign up on the phone; confirm the email from Settings; sign in
on the web (expect the phone's log); edit the same day on both offline, then online; delete a day on the web; "Delete
everything" on the phone, then "Bring my log back" on the web; forgot password from the web; sign out and remove on the
phone, sign in again (expect the account's log); delete the account on the web, expect the phone to say the sign-in ran
out. Then the step-1 scenario.

**Step 9. One Android pass.** _Effort: owner, on devices._ Not code until something is found. A Play internal build on one phone: the list under
Risks. Findings go into this file.

**Step 10. Day 0's three zeros.** _Effort: medium._ File: `apps/mobile/src/components/today.tsx:117-134`. When `f.dl`, `f.rode` and
`f.slips` are all zero, the facts row is replaced by one line: "Nothing logged yet. Your first entry starts the log."
The sub line and the link stay.

**After testers**

**Step 11. Identity sentences in Milestones.** _Effort: medium._ Files: `packages/core/src/miles.ts` (a pure `identityLines(days, st, tk)`
returning `{ who: string; n: number }[]`), `apps/mobile/src/app/miles.tsx` (one card, "Who you are, in numbers"),
`packages/core/test/miles.test.ts`. Lines: urges ridden out, slips logged honestly, hard hours held, lessons finished,
check-ins saved, comebacks (sunrise checks done). A line shows once its count is 1 or more. Words say who the person
is, never what they avoid.

**Step 12. Time given back.** _Effort: medium._ Files: `packages/core/src/setup.ts` (`obHours` already gives the rate), a pure
`hoursBack(days, st, tk)` in `miles.ts`: no-slip days since Day 1 times the daily rate from `st.onb.a`; null when there
is no setup record. One line on Milestones under the identity card: "About 18 hours given back so far." Test: the rate
and the count; null without a setup record.

**Step 13. "Becoming" at the sunrise check and on graduation.** _Effort: medium._ Files: `apps/mobile/src/app/sunrise.tsx` (the `hi`
step shows `st.becoming` under its headline, prefixed "Still true:"), `apps/mobile/src/app/graduated.tsx` (already
planned to show it; make sure it does). No core change.

**Step 14. Tell your safe person you started.** _Effort: medium._ Files: `packages/core/src/rekindle.ts` (a `rkStartText(st)` next to
`rkTellText`), `apps/mobile/src/components/your-day.tsx` or the Day 1 card: on Day 1, when `safePerson` is set, one row
"Tell [name] you started" that opens the messaging app with the text (the same `Linking` call Reach a person uses).
Shown once (a `p.r` mark that day, or a settings flag `toldStart: DayKey`). Test the words.

**Step 15. The first pattern sentence.** _Effort: medium._ Files: `packages/core/src/risk.ts` (a `firstPattern(days, st, tk)` with a bar
of three timed urges, words only), `apps/mobile/src/components/risk-card.tsx` or a small card on Today, shown from the
third timed entry until the real window exists, and never on the day of a slip or the day after. Test: the threshold,
the words, the quiet days.

**Step 16. The day-7 look back.** _Effort: medium._ Files: a new `apps/mobile/src/app/week.tsx` full-screen moment (`SceneFrame`, `Dock`),
`packages/core/src/sunday.ts` or a new `week.ts` for the facts, `_layout.tsx` and `nav.ts` entries. Opens once, from
Today, on day 7 of the tracking week. No 90-day mention.

**Step 17. The graduation-after-absence design call.** _Decided: see "Quiet days" below, which replaces it._

**Step 18. Bugs 9 to 11, and the large-log timing.** _Effort: high for the dirty list, medium for the rest._ Sign out and remove syncs first (`sync.tsx:309-325`); the dirty
list is read, merged and written in `persist` (`store.tsx:168-183`); `restoreBackup` keeps `sun` (`data.ts:77`); then
seed three years through the shots seed and time Today, Journal and the first join, writing the numbers here.

**Large-log timing (October 19, 2026).** Three years of made-up logs (1,095 days, an entry and a check-in on each),
timed on a Mac in Node: points, levels and badges (`gameCompute`) 8.7 ms; Milestones' identity lines 7.7 ms; the month
calendar 2.9 ms; Today's measure 1.3 ms; the days card 1.1 ms; nudges 0.6 ms; hard hours 0.3 ms; merging 1,096 records on
a first join 0.8 ms. A phone is perhaps three to five times slower, so `gameCompute` near 40 ms: fine on each change, and
the first thing to memoize if Today ever feels slow with a long log.

## Quiet days: pause, then ask (decided October 19, 2026)

**The owner's call:** days with nothing logged no longer count as no-slip days forever. After **2 quiet days** the count
**pauses** (it never drops), and when the person comes back, one kind question fills in the gap. A reset after a gap was
considered and turned down: it hits people at the moment they come back, when hope matters most, and punishes the ones who
stayed clean without the app ("Never make a long run feel like something that can be lost").

**Why:** today, from Day 1 on, a day with no slip logged counts as a no-slip day ("a slip not logged is not a slip"), for
runs, Today's measure and graduation's 90 of 100. That is right while the person is around and wrong when they are gone:
someone who stops opening Daybook on day 10 and comes back four months later finds a big count, or a graduation, that
Daybook made up. A clean day must be one Daybook has reason to believe.

### The rules

- **Present.** A day is present when anything was logged (an urge or slip, a check-in, the morning questions) or the app
  was opened that day (a new `p.o: true` on the day, written the first time Today shows each day; it does not start the log
  and earns no points).
- **Quiet.** A day from Day 1 on that is not present. The first **2** quiet days in a row count as now (no slip logged, no
  slip). From the **3rd** quiet day in a row on, each one is **not known** until the person says, and keeps being not known
  while the gap goes on. `QUIET_GRACE = 2` in one place.
- **Not known** counts as neither: not a no-slip day, not a slip. Runs pause (the run before the gap stays, and goes on
  from there on return), Today's measure and graduation count only known no-slip days. Points, levels, badges and
  graduation already earned never change.
- **Coming back** after not-known days: the first open shows "Welcome back" (a full-screen moment, the answers low by the
  thumb, `Dock`), before anything else but SOS:
  - Title: "Welcome back. Everything you built is still here." Under it: "You were away 12 days. How did they go?"
  - **"No slips"**: the days count as no-slip days. The count jumps up, and that is said warmly.
  - **"Some slips"**: a short step: pick the days that had a slip on a small calendar of the gap (each is logged as a slip
    with no time), or "I am not sure which days". Picked days are slips; the others are no-slip days; "not sure" keeps them
    all not known. No Rekindle quest for slips older than its three days.
  - **"I would rather not say"**: the days stay not known. The count picks up from where it paused. Never asked again for
    that gap.
  - The X closes it with the gap still unanswered: it is offered again the next day, once, then stays as a quiet row on
    the Days card ("12 days not known · Fill in"), never a card that asks every day.
- **Where the answer is kept:** `settings.away: { from: DayKey; to: DayKey; a: 'clean' | 'some' | 'skip' }[]` (synced, so
  every device agrees). Slips picked are ordinary slip entries on their days. Not-known days are worked out from the log and
  `away`; nothing else is stored.
- **Before Day 1** (the tracking week, just tracking) nothing is counted, so gaps only change the calendar.
- **Step down:** the stretch since the last slip pauses at the gap too. On "No slips" it carries on as if never paused; on
  "rather not say" it shows the stretch since coming back, and the best stretch stays.
- **Graduation** counts known no-slip days only, so it can never arrive by itself after months away. The 100-day window lets
  not-known days roll off, so a long gap never closes the way for good. `gradAt` once set stays.
- **The calendar** gets a "not known" look (a dotted outline, no color), and the day sheet says "Not logged. You were
  away." Never "missed".
- **Nudges:** the come-back notes stay as they are (2, 4, 7, 14 days). The Welcome back question is never in a
  notification.

### Steps (each one commit; each marked with its effort)

1. **Core rules.** _Effort: high._ New `packages/core/src/away.ts`: `presentDay`, `quietRuns(days, st, tk)` (the gaps
   with their first not-known day), `dayKnown(days, st, k, tk)`, `awayDue(days, st, tk)` (the gap to ask about, or null),
   `answerAway(days, st, gap, a, slipDays)` (returns new days and settings), all pure, with unit tests: a 1- and 2-day gap
   still counts; the 3rd day is not known; each answer; "some" with and without picked days; an answer synced from another
   device; the app opened on a day counts it present.
2. **Wire it into counting.** _Effort: high._ The legacy counting in `src/legacy/core.js` (`statusOf`, `dayKind`,
   `streaks`, `runLedger`, `stepView`) asks `dayKnown` (core.js already imports `levels.ts`; import `away.ts` the same
   way, or move `statusOf` and `dayKind` to TypeScript and remove them from core.js). `graduate.ts` (`gradInfo`,
   `todayMeasure`) and `calendar.ts` count only known days. Run the golden tests: fixtures with gaps of 3 days or more will
   change on purpose; update the expected values by hand in the same commit and say why in the message. Tests: graduation
   never arrives through a gap; a run pauses and resumes; points never drop.
   **Done (October 19, 2026, steps 1 and 2):** `packages/core/src/away.ts` (the rule), `back.ts` (`awayStart`, `answerAway`),
   `dayKind` / `statusOf` / `runLedger` / `stepView` in `core.js` (with the log passed in), graduation, Today's measure, the
   hours given back and the calendar (`'away'` kind), tests in `test/away.test.ts`. One change to the plan: the rule counts
   only from `settings.awayFrom`, the first day the app marks opens. Before it, opening left no mark, so older days count
   exactly as they always did; that keeps every earned count and the golden record unchanged (no fixture moved). With no
   `awayFrom`, the rule is off: it is shipped inert until step 3 turns it on.

3. **Present on open, and turning the rule on.** _Effort: medium._ Both together, never one without the other: Today
   writes `p.o` once per log day and, the first time, applies `awayStart(st, tk)` (sets `awayFrom` to today). A new
   person's setup save sets it too. Not before setup, and not while sync is joining (wait for the log to arrive).
   `loggedDay` (log-start.ts) does not count `p.o`, so it never moves the start.
4. **Welcome back.** _Effort: medium._ `apps/mobile/src/app/back.tsx` full-screen moment (SceneFrame, Dock), opened by
   Today when `awayDue` and not shown today; the gap calendar for "Some slips"; the quiet Days card row afterwards;
   `_layout.tsx` and `nav.ts` entries. Words: no contractions, never "missed", "lost" or "reset".
5. **Calendar and day sheet.** _Effort: medium._ The not-known look and words in Journal and the day sheet.
6. **Words elsewhere.** _Effort: medium._ "How I count days" in Settings, Where I am (`MODE_LEGEND`), and the help page
   on counting say how quiet days count; setup's "A slip is data, not a reset" page stays as it is.
7. **Check.** _Effort: medium._ In the browser with a made-up person: a 2-day gap (counts), a 12-day gap answered each way,
   graduation at 88 of 90 with a gap, step down with a gap, and a second device that answered first.

**Done (October 19, 2026, steps 3 to 7):** Today marks each day opened and starts the rule (`awayStart`), only after the
launch's first sync with an account (a second device must not write a newer copy of today before it has the other's
entries). Welcome back (`app/back.tsx`) opens once on return, once more the next day if closed, then a quiet row on Today
(`components/back-row.tsx`); the not-known days have a dotted, softly filled look in the calendar; Settings and Where I am
say how quiet days count (the Days card's short line is pinned by the golden fixtures and stays). Checked in the browser
with a made-up person: away Oct 6 to 18, "Some slips" with one day picked, and "I would rather not say" (7 of 90, the run
paused at 8 days). Seen in passing, not changed: someone who never logged anything and then answers "Some slips" has that
slip become their first entry, so the existing start-moves-to-the-first-entry rule moves Day 1 to it. Rare, and older
than this work; worth a look if it ever shows up with a tester.

### Quiet days, simplified (the owner, October 19, 2026)

The first version asked too much ("No slips", "Some slips" with a day picker, "rather not say"). Now:

- **Welcome back asks one thing:** "Welcome back. Everything you built is still here. While you were away (Oct 8 to 18),
  how many slips did you have?" The number big in the middle, a slider from 0 low by the thumb (0 to the number of days
  away, capped at 30), and Save at the bottom. No other choices: the X leaves the gap unanswered (asked once more the next
  day, then the quiet row), and an unanswered gap stays gray and counts neither way.
- **Kept as** `settings.away: { from, to, n }[]` (n = slips while away). No slip entries are made: Daybook does not know
  the days or times, so the pattern, hard hours and Rekindle never see them. Older entries with `a` are read as: 'clean'
  is n = 0, 'skip' is unanswered; 'some' keeps its picked slip entries and the rest of the gap is n = 0.
- **How it counts (each slip takes one day):** n = 0, every gap day is a no-slip day. n > 0, the gap gives (days - n)
  no-slip days toward graduation and Today's measure (at least 0); for counting, the slips sit on the last n days of the
  gap, so the run ends at the gap and starts again the day after it. The longest run stays. No Rekindle quest and no save.
  Points never change (they come only from things done).
- **The calendar:** every day of the gap is one gray look (the same for answered and unanswered), and under the month a
  line per gap: "Oct 8 to 18 · away · 3 slips", "· no slips", or "· not known yet" with a Fill in link. A gray day's sheet
  says the same line. The month's chips count the gap's slips with the others.

**Steps**

1. **Core: the count answer.** _Effort: high._ `away.ts`: entries become `{ from, to, n }` (read the old shape as above),
   `dayKnown` true for every day of an answered gap, a new `awaySlipDay(days, st, k, tk)` true on the last n days of an
   answered gap; `dayKind` gives 'slip' there (so runs end), `gradInfo` and `todayMeasure` treat those days as slips, and
   the hours given back skip them. `back.ts`: `answerAway(st, gap, n)` (no entries made). Tests: n = 0 counts every day;
   an 11-day gap with n = 3 gives 8 toward graduation and a run starting the day after; an old 'some' or 'clean' entry
   still reads right; a second device's answer counts here; points unchanged.
2. **Welcome back, one slider.** _Effort: medium._ `app/back.tsx`: the question, the big number (`SliderValue big`),
   `Slider` (components/slider.tsx) from 0, Save in `Dock`; the done words: n = 0 "Then those days count.", n > 0
   "Thank you for being honest. A slip is data, not a reset." Remove the day picker and the "rather not say" link.
3. **Calendar and day sheet.** _Effort: medium._ One gray look for all gap days (`calendar.ts` 'away' kind for answered
   and unanswered gaps, `calendar-card.tsx`), the per-gap line under the month with "Fill in" when unanswered, the day
   sheet's line, and the month's slip chip including gap slips.
4. **Check.** _Effort: medium._ In the browser: an 11-day gap answered 0 and 3, an unanswered gap, and the run and
   graduation numbers before and after.

**Done (October 19, 2026, step 1 of "Quiet days, simplified"):** `away.ts` keeps `{ from, to, n }` and works out the
gaps (the whole quiet stretch, grace days included), the not-known days, and the days that carry the slips from an answer
(`awaySlipDay`, the last n of the gap); `dayKind` counts those as slips (so runs end and start again after the gap, and
gentle counting treats them as it does a logged slip), graduation, Today's measure and the hours given back skip them,
step down's stretch starts after the latest gap with slips or no answer (`awayStretchFrom`), and every gap day reports as
away (`statusOf` 'unknown', the Days card strip gray, the calendar's 'away'). New: `answerAwaySlips(st, gap, n)`,
`awayGaps`, `awayGapAt`, `AWAY_MAX = 30`; `awayDue` now also gives `max` for the slider. The first version's
`answerAway(days, st, gap, a, picked)` stays as a thin wrapper only so the current screen works; step 2 replaces the
screen and removes it.

**Done (October 19, 2026, steps 2 to 4 of "Quiet days, simplified"):** Welcome back asks one question with a slider
(0 to the days away, at most 30; the ends read "0 slips" and "13 slips"; Save shows once it is touched); the first
version's answers are gone. The calendar shows each gap as one gray stretch with a line under the month ("Oct 6 to 18 ·
away · 3 slips", or "not known yet" with Fill in), the day sheet says the same, and the month's chips count the gap's
slips and no-slip days. Checked in the browser with a made-up person away Oct 6 to 18 who answered 3: 15 of 90 toward
graduation, the current run 1 day (today), the longest run kept at 15.

## Flow review (2026-10-19)

A read of the code, not a walk on a device: where each part of the app leaves the person when it ends, and whether that
next step makes sense. Setup, Today, the morning questions, the check-in, the wind-down and Good night, SOS and its tools,
Rekindle, Talk it through, lessons, Journal and the calendar, Welcome back, the Sunday review, accounts and Settings. The
earlier reviews above are taken as known, and their decisions are not reopened (the Rekindle quest's "Save your run"
words were chosen on October 18 and stay). Every example uses a made-up person.

The short version: each screen is good on its own; the seams between them are where hope leaks. The main cause is one
helper. `close()` in `apps/mobile/src/lib/nav.ts:21` leaves every full-screen moment at once, which is right for SOS and
wrong whenever one moment opens another on purpose (night opens the check-in, a lesson opens Talk it through, the quest
opens Go deeper, the review opens a lesson). The person then lands on Today, mid-thought, and loses the screen they meant
to return to. Step F1 fixes that once, so most of the other fixes are small.

Effort: every step is marked. High only where a step touches sync, accounts or earned data; medium for screens, words and
small rules; owner for device checks. Notifications have never been seen on a real phone, so every notification step
ends with a device check.

### The owner's two notes

**1. Night: after the check-in, back to Good night.** Confirmed. Good night's "Check in first" pushes `/checkin`
(`apps/mobile/src/app/night.tsx:143`). The check-in's Done and X both call `close()` (`checkin.tsx:277, 288`), and since
wind-down, Good night and the check-in are all full-screen moments, all three close and the person lands on Today, phone in
hand, at the hour that matters most. Two smaller things on the same screen: the check-in's end can show "Next: the
wind-down." (`checkin.tsx:203-256`) and offers "Remind me at 11:20 PM each day" (`:259-275`), neither of which makes sense
after the phone is already going down.

**2. Hard hours: plan ahead the night before, and check in when they start.** What already exists:

- `risk.ts`: `riskWindow` finds the two-hour window (weekdays and weekends apart, a score of 6 and a quarter of all
  signals); `riskDay` gives its phase; `keepHard` records a window held with no slip as `p.hw` (kept for good, shown as
  "Held your hard hours" in the calendar and counted in the Sunday review); `firstPattern` gives the early words-only line.
- `nudges.ts`: one heads-up, kind `risk`, 90 minutes before the window ("Your hard hours start soon. Two quiet minutes now
  make them easier."), first in priority, on its own Android channel, learning like the others. It opens Today (`url`
  defaults to `'/'`, `nudges.ts:234`), where the risk card offers Talk it through.
- SOS: the first screen asks "How strong is it?" (optional: A little, Strong, Very strong), then the tools; Strong and
  Very strong already lean the suggestion toward Breathe, 5-4-3-2-1 and Move (`UR_STRN`). "My reasons" is a tool
  (`components/tools/scene.tsx:500`). Opening SOS starts an urge in memory (`sos.tsx:91`); an entry is saved only when
  "How is it now?" is answered.

What is missing: a "reliable" bar (today one strong week is enough to count), the note the night before, a short
plan-ahead moment, the note at the start of the window, and an SOS that can hear "there is no urge right now". Steps H1 to
H6 below.

Three choices made here, for the owner to know:

- **The words have no contractions.** "Let's plan ahead" and "Let's check in" become "Tomorrow has a hard hour coming.
  Plan ahead in one minute." and "Your hard hour is starting. Check in?" (CLAUDE.md: no contractions; and nothing on a
  locked screen says what Daybook is for, which both lines keep).
- **Not more notifications, different ones.** Once the window is reliable, the night-before note and the at-start
  check-in replace the 90-minute heads-up for that window (two notes instead of three). The heads-up stays for windows
  that are found but not yet reliable. The daily cap of three still holds, and the day of a slip and the day after get no
  night-before note ("after a slip, never more notifications, only kinder ones").
- **The night-before note never comes at night.** Daybook does not pick a night time on its own. It comes at the
  check-in reminder's time when that is on (and then it is one notification that does both), otherwise an hour before
  screens-off, and never after 9 PM. For a window that starts in the afternoon or evening, "the night before" is a day too
  early to be useful: the plan-ahead comes that morning instead ("Today has a hard hour coming...").

### Gaps found

Ranked by how much they cost the person's hope, or their sense that Daybook will help. Each one is a step below.

1. **Notification taps open Today, not the thing they name.** "Check in. Under a minute." opens Today; so do the
   morning, wind-down and hard-hours notes (`nudges.ts:234-247`; only the Sunday one opens `/review`). On Sundays the
   check-in note promises "a few minutes to look back on your week" and then neither the note nor the check-in's end
   leads there.
2. **Talk it through from SOS drops the urge.** `sos.tsx:272` replaces SOS with `/talk`, which ends the urge with nothing
   saved, starts Talk at its first page while the urge is happening, and every Done closes to Today (`talk.tsx:770, 944,
963`): no "How is it now?", no ridden-out credit.
3. **An urge ridden out late at night ends on Today.** SOS passes `night=1` to the log (`sos.tsx:169`), which only
   darkens the sky; Done goes to Today (`log.tsx:652`). Good night is one tap away for Go to bed, never for the urge
   itself.
4. **A slip at night: the quest asks for "Phone away" and gives no button for it.** The mission says to tap Phone away on
   Today (`rekindle.ts:231-233`); "Done for tonight" (`log.tsx:608`) goes to Today, the worst place to be at that hour.
5. **Go deeper closes the quest.** `log.tsx:602` pushes `/deeper`; its Save, "I told them" and Close call `close()`
   (`deeper.tsx:32, 79, 129`), so the quest closes too and the fourth flame is never seen lighting.
6. **Moments opened from a lesson or the review close them too.** Talk it through and the review from a lesson
   (`lesson/[id].tsx:213, 216`), Halt's swapped-in tool (`components/tools/scene.tsx:422`, no `lr`), Go to bed's
   `dismissAll` (`:212`), a lesson opened from the review (`review.tsx:395`) or the morning (`morning.tsx:211`). The
   review's answers live only in screen state (`review.tsx:112-119`), so they are lost.
7. **The combine question's "Not now" signs the person out, and the sheet says "You are signed in".** `sync-card.tsx:123`
   calls `signOutNow(false)`; `account.tsx:135-165` does not treat `out` as a failure and shows the signed-in body with
   "Open the lesson", which leads straight back to the account sheet.
8. **Good night has no SOS.** The last screen before the hardest hour has only Good night and the X (`night.tsx`).
9. **A slip added from the Journal gets no Rekindle.** The day sheet's "Add an entry" (`entry.tsx:421`) saves the slip
   and shows Done; a slip logged for today or yesterday there never reaches the embers or the quest. The same for "I went
   ahead" looked back on in Talk it through (`talk.tsx:940-944`).
10. **Welcome back can close the screen a notification opened.** Today pushes `/back` (`(tabs)/index.tsx:103`) on top of
    whatever the tap opened; "Go to Today" (`back.tsx:43`) closes both.
11. **Lesson 3's "Next" runs into the account sheet.** `nextAfter` (`packages/core/src/lessons.ts:160`) ignores the
    lock; "Next: <title>" (`lesson/[id].tsx:389, 587`) opens lesson 4, which redirects to the account sheet (`:125`).
    Locked lessons tapped in Learn (`(tabs)/learn.tsx:272, 304`) open the sheet with no reason and do not open the lesson
    after sign-up.
12. **The check-in's end names a next step and gives no way to take it.** "Next: the wind-down." is plain text
    (`checkin.tsx:247-256`); "If something happened today, log it too" (`:195`) has no link.
13. **The hard-hours card says "SOS is one tap" and has no SOS button** (`components/risk-card.tsx:301-303`).
14. **Go to bed saves the win silently.** The urge is saved as ridden out (`components/tools/scene.tsx:186-213`) and
    Good night never says so.
15. **Small seams.** "Tonight's wind-down" in Learn opens Today (`(tabs)/learn.tsx:447`); Reasons' Back always says "My
    plan" (`reasons.tsx:116`); My plan has no way to try a tool; moving the start date can move Day 1 without a word
    (`packages/core/src/actions.ts:170-178`); "Close for tonight" on the quest only closes, like the X (`log.tsx:435`);
    on the lesson's practice step "Not now" does what Done does and sits above it (`lesson/[id].tsx:537-546`); "How is it
    now?" answers are not in a `Dock` (`sos.tsx:310-314`); the log's end after SOS asks for a note twice (`log.tsx:635-650`).

**Setup, Today and the mornings:**

16. **Day 7 asks for three things at once.** For someone who chose "Keep it on this phone", the week of quiet ends on
    day 7 (`ACCT_WAIT`, `packages/core/src/accounts.ts:15, 40`), the same day as "Your first week is done" (WeekCard)
    and, on a Sunday, the review card (`(tabs)/index.tsx:171-180`). Two "a week in" cards and up to three asks, on a
    Today that can hold ten cards that day.
17. **Today's main step shows twice.** The hero's Next up band (`components/hero.tsx:246`) and Your day's open tile
    (`components/your-day.tsx:159`) each give the same stop its own big button, every day of the first week.
18. **The morning after a slip asks about screens-off twice.** The sunrise check asks it (`sunrise.tsx:150-176`); the
    morning questions start on the same step even when it is answered (`morning.tsx:412-439`), and both are offered on
    Today that morning.
19. **"Morning done." leads nowhere when no lesson waits** (`morning.tsx:538`). Done closes to Today with nothing ahead.
20. **Setup's last page makes "Go to Today" the main button** (`setup.tsx:1097`) and "Start lesson 1" a smaller route
    above it (`:1083-1093`). The first lesson is the step that builds the most hope on day 0.
21. **Graduation can open over an unanswered Welcome back** (`(tabs)/index.tsx:103, 111`); "Keep going"
    (`graduated.tsx:254`) closes both, and the away question has already been counted as asked once.
22. **Go deeper from the sunrise check closes the sunrise end page** (`sunrise.tsx:281`), so the person loses their
    missions and plan card.
23. **The sunrise check greets with "Welcome back."** (`sunrise.tsx:130`), the words of the away screen
    (`back.tsx:59`). The person never left; it hints that they fell away.
24. **Small ones.** The morning's "Nothing to ask yet" (`morning.tsx:398-411`) offers only Done; a stale sunrise check
    redirects to `/` from inside a moment (`sunrise.tsx:64`) instead of `close()`; after a setup walk-through, "Back to
    Today" and Done do the same thing (`setup.tsx:1060, 1097`).

Seen and left alone: the setup's "Daybook is free" page comes between the reminder ask and the account ask, but only on
the web (the tip link is web-only, decided), and the Rekindle quest's "Save your run" words (decided October 18).

### Steps (each one commit; each marked with its effort)

Order: the shared fix first, then the owner's two notes, then the rest by harm. Before each commit: `npm run format`,
`npm run typecheck`, `npm test`, `npx expo export --platform web` and a look. New words: plain, no contractions, never
shame.

**F1. Close only what was opened on purpose.** _Effort: medium._ `apps/mobile/src/lib/nav.ts`. Add `closeTo()`: a moment
opened from another moment with a `from` param (or `lr`, as tools already do in `lib/tools.ts:47-62`) goes back one
(`router.back()`); everything else keeps `close()`. Use it in the check-in, Talk it through, Go deeper, the review and the
lesson. Test by hand: SOS, then a tool, then X still closes everything (SOS's rule is unchanged).

**N1. Night: back to Good night after the check-in.** _Effort: medium._ `night.tsx:143` pushes
`{ pathname: '/checkin', params: { from: 'night' } }`. In `checkin.tsx`, with `from=night`: Done and X go back one
(F1), the end's main button reads "Back to good night", the sky is `night`, and "Next: the wind-down" and the reminder
offer are hidden. Good night then shows "Checked in. The day is logged." in place of the "One minute first?" box (it
already hides when the evening stop is done; check that it re-renders on return). Done when: wind-down, Phone away,
Check in first, Done lands on Good night, and Good night closes to where the wind-down started.

**H1. A reliable hard hour.** _Effort: medium._ `packages/core/src/risk.ts`: `riskSure(days, st, k): RiskWindow | null`,
the window from `riskWindow` when, in the last 21 days, slips started inside it on at least 3 different days (urges and
talks do not count here: the notes are for windows the log is sure of). `RISK_SURE_DAYS = 21`, `RISK_SURE_MIN = 3`.
Tests: three slip days at 9 AM in three weeks is sure; two is not; three slips on one day is not; old slips roll off.

**H2. The two notes.** _Effort: medium._ `packages/core/src/nudges.ts`, `test/nudges.test.ts`,
`apps/mobile/src/lib/reminders.ts`.

- Two new kinds, both learning, both under the `risk` switch and the Hard hours channel: `ahead` and `hour`. Priority
  next to `risk`.
- `ahead`, on the day before a day whose `riskSure` window starts before noon: "Tomorrow has a hard hour coming. Plan
  ahead in one minute." At the check-in reminder's time when it is on (then the check-in note carries it, like the Sunday
  one: "Check in, and plan ahead for tomorrow."), otherwise an hour before screens-off, never after 9 PM. For a window
  from noon on, it comes the same day at 10 AM (or the morning reminder's time): "Today has a hard hour coming. Plan ahead
  in one minute." Opens `/ahead`. Not on the day of a slip or the day after. Skipped when the plan for that window is
  already made.
- `hour`, at the start of a `riskSure` window: "Your hard hour is starting. Check in?" Opens `/sos?ask=hard`. It
  replaces the 90-minute `risk` heads-up for that window; `risk` stays for windows that are found but not sure.
- Helped (for learning): a tap, an open within the hour, the plan made (`ahead`), or the window held (`hour`).
- `NUDGE_WORDS.name` gains "The plan-ahead the day before" and "The check-in when hard hours start", so a pause says
  which one.
- Tests: a sure 9 AM window gives `ahead` the evening before at the check-in time and `hour` at 9:00, no `risk` for that
  day; a found-not-sure window gives only `risk`; a slip yesterday drops `ahead`; the cap of three holds with the morning
  and check-in reminders on; nothing lands after 9 PM except `hour` for a night window.
- Done when: the tests pass. Then the device check in H6.

**H3. Plan ahead, one minute.** _Effort: medium._ New `apps/mobile/src/app/ahead.tsx` (a full-screen moment:
`SceneFrame`, `Dock`; add to `SCENE` in `nav.ts` and the stack in `_layout.tsx`). Title at the top: "Tomorrow, 9 to 11
AM is usually hard." and "A plan made now is easier to follow then." Low, by the thumb, one pick: "When it starts, I
will..." with the person's own urge plan first (`st.plan`), then Breathe, Move, Be somewhere else, Text my safe person.
Save at the bottom; a quiet "Talk it through instead" under it. Saved on this phone only (in the SOS memory, like
`bedPlan`: `ahead: { k, start, pick }`), so nothing new is synced and no day record changes. The done words: "Planned.
Daybook will check in at 9 AM." The risk card on Today counts a made plan like a talk-through ("You are ready").

**H4. SOS at a hard hour: "Is there a pull right now?"** _Effort: medium._ `apps/mobile/src/app/sos.tsx`,
`apps/mobile/src/components/tools/scene.tsx` (Reasons).

- With `ask=hard`, the first screen's optional strength question becomes one question with four big choices low by the
  thumb: "No, I feel steady", "A little", "Strong", "Very strong". The plan from H3, when there is one, shows at the top:
  "Your plan from last night: Move."
- "No, I feel steady": the urge in memory ends with nothing saved (`sos.end()`), and My reasons opens on its own (not
  inside SOS) with one line above it: "What matters most to you in the next two hours?" Its Done says "That is who you
  are. Daybook is here if it changes." and goes to Today. No entry, no points: the hour, if held, is recorded by
  `keepHard` as it is now.
- "A little": the tools, with the plan's tool suggested first.
- "Strong" or "Very strong": straight into the fastest tool, skipping the list: Breathe, or 5-4-3-2-1 when Breathe is
  marked Not for me. It returns to "How is it now?" as every SOS tool does, and the entry is saved there as now.
- Done when: each of the four paths ends where it says, and the steady path leaves the log unchanged.

**H5. The hard-hours card on Today.** _Effort: medium._ `components/risk-card.tsx`: during the hours an SOS button next
to Talk it through (the card says "SOS is one tap"); before them, when the plan is made, "Planned: Move. Daybook will
check in at 9 AM." The 90-minute heads-up's tap opens Today as now, where this card is.

**H6. Device check: hard hours.** _Effort: owner, on a phone._ A made-up log with slips at 9 AM on three days: the
evening note at the check-in time, its tap opening Plan ahead, the 9:00 note, its tap opening SOS with the question, each
of the four answers, and on Android the Hard hours channel. Also at 11 PM for a night window.

**S1. Notification taps open the thing they name.** _Effort: medium._ `nudges.ts:234-247`: check-in opens `/checkin`,
morning `/morning`, wind-down `/wind`, the 90-minute heads-up `/` (the risk card). The kind words the morning after a
slip keep `/`. On Sunday the combined note opens `/checkin?then=review` and the check-in's end offers "Look back on your
week" above Done. Test the urls in `nudges.test.ts`. Device check with H6.

**S2. Talk it through from SOS keeps the urge.** _Effort: medium._ `sos.tsx:272` pushes `/talk?from=sos` over SOS
instead of replacing it; Talk starts after its first page; its end goes back to SOS at "How is it now?" (F1), so the
entry is saved there as for any tool.

**S3. At night, the end of an urge or a slip leads to Good night.** _Effort: high_ (the slip half feeds the Rekindle
quest's phone-away mission, which saves a run). After an urge ridden out with `night=1`, the log's main button is "Phone
away, good night": it runs the same phone-away action the wind-down uses and opens `/night` with "You rode it out. That
makes 14." On the quest at night, the phone-away mission gets a "Phone away" button that does the same. Test in core that
the mission counts exactly as the Today button's does. Also Go to bed: pass `rode=1` and show the same line (item 14).

**S4. Go deeper returns to the quest.** _Effort: medium._ `deeper.tsx` uses F1 when opened from the log, so the quest
shows the flame lighting.

**S5. Lessons, the review and tools return where they started.** _Effort: medium._ Pass `lr` through Halt's swap
(`components/tools/scene.tsx:422`); Go to bed dismisses everything only when SOS is open; Talk it through and the review
opened from a lesson, and a lesson opened from the review or the morning, go back one (F1).

**S6. The combine question tells the truth.** _Effort: high_ (accounts). `sync-card.tsx:123`: the ghost button reads
"Sign out, decide later"; `account.tsx` treats `out` after this choice as its own body: "Signed out. Your log is on this
phone, untouched. Sign in again when you are ready to choose." with Done.

**S7. Good night has an SOS.** _Effort: medium._ `night.tsx`: a quiet "SOS" link inside "If the thoughts get loud" that
opens `/sos` (it already goes dark at night).

**S8. A slip from the Journal or a look back reaches Rekindle.** _Effort: medium._ In `entry.tsx`, a slip for today or
yesterday shows "Light the embers" as the main button, which replaces the sheet with `/log` at `rkStepFor`'s step. The
same for "I went ahead" in Talk it through's look back (`talk.tsx:940-944`). The quest's rules are untouched.

**S9. Welcome back never closes what a tap opened.** _Effort: medium._ `(tabs)/index.tsx:103` pushes `/back` only when
no full-screen moment is open; otherwise it waits for the next time Today shows.

**S10. The account ask after lesson 3 says what it is.** _Effort: medium._ When the next lesson is locked, the button
reads "Open the next lessons with a free account" and passes `{ why: 'lesson', then: id }`; "Back to Today" stays the
main button. Learn's lock line and map card pass the same, so the tapped lesson opens after sign-up.

**S11. The check-in's end leads somewhere.** _Effort: medium._ "Next: the wind-down." becomes a button that replaces the
check-in with `/wind`; "log it too" becomes a quiet link to `/log`. (Not when opened from night: N1.)

**S12. Small seams.** _Effort: medium._ Item 15, one commit: Learn's wind-down link pushes `/wind`; Reasons uses
`useBackLabel('My plan')`; My plan gains a "Try a tool" row; moving the start date says "Day 1 moved to Oct 27, a week
after tracking starts." when it moves Day 1; remove "Close for tonight" (the X does it); remove the practice step's "Not
now"; put "How is it now?" answers in a `Dock`; one note box at the log's end after SOS.

**T1. Day 7 holds one ask.** _Effort: medium._ `(tabs)/index.tsx`: the AccountCard waits while `firstWeekDue` is true;
the end of `app/week.tsx` carries the ask instead ("Keep this week safe with a free account", with "Keep it on this phone"
recording `accountLater` as setup does), right after the person has seen what they built. The Sunday card waits a day
when the week card shows. Test the order in `accounts.test.ts` if `accountAsk` changes.

**T2. One button for today's next step.** _Effort: medium._ `components/your-day.tsx`: when the hero's Next up band shows
a stop, that stop's tile is a plain row (tap still opens it), so there is one big start button on Today.

**T3. The morning after a slip asks once.** _Effort: medium._ `morning.tsx` starts at the sleep step when screens-off is
already answered for that night; Today hides the morning stop while the sunrise check is open. "Welcome back." on the
sunrise check becomes "Good morning." (`sunrise.tsx:130`).

**T4. Mornings and setup end with a next step.** _Effort: medium._ "Morning done." with no lesson waiting names the next
stop with its button ("Tonight: screens off at 11 PM" or the check-in); "Nothing to ask yet" offers lesson 1. Setup's
last page: "Start lesson 1" becomes the main button and "Go to Today" the quiet link under it; after a walk-through, drop
the extra "Back to Today".

**T5. One full-screen moment at a time from Today.** _Effort: medium._ `(tabs)/index.tsx`: graduation waits while Welcome
back is due and unanswered (the next Today shows it), joined with S9's rule; Go deeper from the sunrise check goes back
to the sunrise end page (F1); a stale sunrise check uses `close()` (`sunrise.tsx:64`).

**D1. Device check: the seams.** _Effort: owner, on a phone._ Night to check-in and back; SOS to Talk it through and
back; an urge and a slip at 11 PM; the quest's Go deeper; a lesson's Talk it through; each notification tap; a Sunday
note; Welcome back after a tap. Findings go here.

## Launch site (2026-10-20)

The owner asked for research on how app sites build excitement, then a page rebuilt from the ground up. The research
(landing pages of I Am Sober, Finch and Quittr; Apple's marketing rules; Unbounce benchmarks; email tools) said:

- One goal per page. With a web app that already works, the main button is "Start now, free", not a waitlist.
- Plain words, the outcome first, and privacy said plainly: visitors to a sensitive-topic app are wary, with reason.
- Shame after a slip makes the next one more likely, which is the case for "a slip is data, not a reset".
- Avoid "rewire your brain", success percentages, testosterone or before-and-after claims, and "Are you addicted?" copy
  (Apple 1.4.1, ad rules, and it is not the voice of Daybook).
- Referral waitlists depend on people sharing, which few do for this topic. A pre-order would push the launch back for
  a gain nobody has shown. A countdown has no evidence behind it.

Done (medium): `about.html` rebuilt: a night-to-daybreak hero with the six store pictures, "a slip is not the end of
the road" (a streak counter's 0 next to Daybook's 89 kept), three ways it helps, what Daybook never does, the honest
comparison, who builds it, where to get it, the FAQ, the crisis card, and "Start now, free" fixed low, where the thumb
is. The Fredoka font is served from the site, never a font service.

Next, in order:

1. (medium) **The day the iPhone app is live:** swap "Coming soon" for Apple's black "Download on the App Store" badge
   (from the Apple marketing toolbox, unaltered, at least 40 px tall) linking to `https://apps.apple.com/app/id6824362830`;
   add the Smart App Banner (`<meta name="apple-itunes-app" content="app-id=6824362830">`) to `about.html` only, never
   to the web app; update `llms.txt` and the FAQ "Where can I get it?".
2. (medium, needs the owner) **"Tell me when Daybook is on Android":** a plain form to Buttondown (free to 100 people,
   tracking off by default, double opt-in, no script). The owner makes the Buttondown account, turns off open and click
   tracking, and sets the sender name to "Daybook" with subjects that never say what it is for. `privacy.html` then says
   the email is kept by Buttondown, only to send that one note. Self-hosting on SES would avoid the third party but needs
   a new role in `infra/bootstrap` (high), so it waits.
3. (medium) **The same day as the Play release:** the Google Play badge next to Apple's (App Store first, same size).
4. (owner) **Spreading the word, after launch:** Bing Webmaster Tools (import from Search Console); a short honest post
   where the rules allow it (read each community's rules first, about one promotional post per nine helpful ones, never
   ask for votes); Product Hunt at 12:01 AM Pacific midweek once a few supporters are ready.
5. (low) **A domain**, once the owner buys one: point it at CloudFront and change the canonical links, the sitemap and
   `llms.txt`.

### Tips (the owner, October 20, 2026)

The tip jar was hidden on iPhone on October 19 by a Claude pick, against what the owner had built it for. It is back on
the web and on iPhone. The Stripe tip page already takes Apple Pay, so a tip from the iPhone app can be paid with Apple
Pay in Safari. Android stays hidden until Google Play's US rules for links out are checked (medium, next).

- (owner) A new iPhone build is needed for TestFlight and review: Actions, App Store, Run workflow (one EAS build).
- (medium) Android: check Google Play's current US policy on links to pay outside Play; if allowed, show it there too.
- (medium, owner's choice) Apple Pay inside the app, without leaving it, is only possible through Apple's In-App
  Purchase (a "tip" product, Apple keeps 15%); Apple Pay on its own is not allowed for digital tips.

## The tools, made open and playful (2026-10-20)

The owner wants the exercises to feel open and creative: Android's playful shapes and squiggly lines, and breathing like
How We Feel's (on a breath in, a spray of dots flies out in a loose scatter, settles into a perfect circle, and drifts
back in on the breath out). The tools today are plain circles, rings and cards. `components/shapes.tsx` is the shared
kit: `Shape` (cookie, scallop, clover, flower, rounded triangle and pentagon, circle, loose blob), `WavyRing` (a timer
ring that fills as a squiggle) and `WavyLine`. All of it respects Reduce Motion.

### The tools and their flows today

- **Calm your body.** Breathe: from SOS it starts at once (the sigh, 3 minutes); from Tools it opens on a setup page with
  7 choices (4 patterns, 3 lengths) before anything breathes. One gold sun grows and shrinks. 5-4-3-2-1: a giant number,
  a row of plain circles to tap one by one, then Next (disabled until all are tapped).
- **Ride the wave.** Get curious: 5 steps (notice, let it be, where, what it feels like, watch a 90-second wave with a
  dot). Name the thought: pick or write a thought, then a card "I notice I am having the thought that…". Play it
  forward: two lists of feelings, then the two hours side by side. Ten-minute pause: a still sun in a plain ring, an idea
  to try, then "How is the urge now?".
- **Change the scene.** Move: sit or stand, pick a move, a plain 2-minute ring. Go to bed: three checkboxes and four
  plans in one long page. Surprise me: a slot spin through the calm-move menu. What do I need?: chips that open cards.
- **Reach out.** Reach a person: three texts, your own, then crisis lines, all in one long page. My reasons: one card
  with arrows.
- Every tool ends on the same Finish: the flame on one widening ring.

### Changes, most important first

1. **Particle breath** (Breathe, and the pause's breathing guide): dots fly out in a loose, random scatter on the breath
   in, gather into a perfect ring at the top, shimmer on a hold, and drift back to the center on the breath out. A new
   scatter every breath. Replaces the one sun in `Orb`.
2. **Breathe starts at once, everywhere**: the last pattern and length are remembered on the device, and the setup page
   becomes a small "Change" choice; "Change or stop" becomes two plain chips.
3. **Timers as squiggles**: the pause's 10-minute ring and Move's 2-minute ring become a slowly crawling `WavyRing`;
   Get curious's 90-second wave becomes a thick squiggle the dot rides.
4. **5-4-3-2-1 blooms**: each sense has its own shape (cookies for sight, clovers for touch…) that blooms when tapped,
   with the sense's icon; after the last one it moves on by itself.
5. **One Finish, many shapes**: the end of a tool scatters a few shapes in the tool's color that settle around the
   flame, once.
6. **Tools on shapes**: each tool's icon sits on its own shape in the Tools grid and on the SOS list, not a rounded square.
7. **Name the thought floats away**: the thought card can be sent off like a leaf on a stream ("Let it go"), and the
   words "A thought is not an order" stay.
8. **My reasons swipe**: a soft card stack that turns with a swipe as well as the arrows.
9. **Surprise me lands**: the spin flips through shapes and lands with a soft bounce.
10. **Move keeps a beat**: a shape that pulses at the move's pace (hold five, let go) during the 2 minutes.
11. **Get curious's first two steps** breathe with a small shape, not an icon in a circle.
12. **Go to bed reads lighter**: the four plans as a short choice under the three checks.

All twelve were built on October 20 in four parallel sessions, merged and deployed. Checked on the web only; iOS,
Android and Reduce Motion have not been tried.

Choices made along the way (kept unless the owner says otherwise): Stop in Breathe after one full breath goes to the
finish and counts as a calm move; a pattern changed from SOS also becomes the Tools default; 5-4-3-2-1 has no Next button
(each step moves on after the last shape); unfound shapes and Move's beat shape use the plain card color, because the pale
tones vanished on the skies; Go to bed's checks moved into the lower half with the plans; Name the thought's main button is
"Let it go", with Done as a quiet link.

### Design pass (done, 2026-10-20)

The shapes are now Android's own: `lib/m3-shapes.ts` ports androidx RoundedPolygon and all 35 Material shapes
(Apache 2.0), and `shapes.tsx` builds `Shape`, `MorphShape`, `WavyRing` and `WavyLine` on it at Material's proportions
(thin stroke, small wiggle, a slow crawl). `lib/motion.ts` holds Material's springs. The breath dots drift out evenly
and land on the ring with no burst; the Get curious wave draws in quickly and fills behind its dot; each 5-4-3-2-1
sense has its own family of shapes that morph in; the tool icons, Move's beat, Surprise's faces and the Finish burst
use varied shapes. My reasons: the two faint shapes behind the card are gone, and the category sits in a soft cookie
medallion at the top of the card. An empty calm-move menu falls back to the starting ideas (app and `pickIdea` in core).
Checked on the web build at phone size, light and dark: SOS tools list, My reasons, Name the thought, Go to bed, Get
curious (all steps), and the 5-4-3-2-1 Finish.

### Waiting on the owner

- Decided (the owner, October 20): the first SOS screen keeps its horizon sun; particle breath is for Breathe and the pause.
- The shapes beyond the tools (Today, badges, Learn)?

## SOS tools, second pass (2026-10-20, the owner on the simulator)

_Effort: medium for every step (screens, motion and small rules)._

What the owner saw on the iPhone build, and what changes:

1. **One squiggle everywhere.** The 10-minute ring's squiggle is the model: the line starts straight, turns squiggly as it
   fills, crawls slowly and moves smoothly. Get curious's wave is the opposite today (a static squiggle drawn in at once,
   a dot that jumps once a second). Every squiggly line on the SOS screens (the pause and Move rings, Get curious's wave,
   Play it forward's marks) is drawn by one function with one set of numbers (`SQUIGGLE` in `components/shapes.tsx`): the
   part still to come is a plain, quiet line; the part done is the squiggle; it eases in from flat; it crawls; progress
   comes from a smooth clock, not a once-a-second tick.
2. **The 10-minute pause, rethought like Move's timer.** The still breath dots inside the ring looked broken (the same
   dots as Breathe, standing still). The pause now uses Move's timer: the squiggle ring, a soft shape inside that breathes
   slowly by itself (4 seconds in, 6 out), the time left big in the middle. "Breathing guide" adds the words (Breathe in,
   Breathe out) to the shape. One shared `ToolTimer` (components/tools/timer.tsx) for both.
3. **What do I need?, from the ground up.** Today: five chips, then cards piling up under them. New: one question with five
   big choices low on the screen, pick one; then one page for that need, its shape and icon big in the middle, what helps
   in a sentence, and one main button that does it (Move, Reach a person, Go to bed at night, Surprise me, or "I will do
   it"). "Something else is true" goes back to the five.
4. **Move: the pick page and the run page.** Pick: "In my seat / On my feet" first, then the moves as one clean list
   (name, a small shape, the how in one line) that start on a tap. Run: the move's name and how sit at the top to be read,
   the timer (unchanged, the owner likes it) in the middle, "I am done" at the bottom, "Change the move" under it.
5. **The strength switch glitch.** Changing A little / Strong / Very strong picked a new "do now" line, so the whole first
   SOS screen reflowed and the sun jumped. The line now stays put for the whole SOS; strength only changes what is
   suggested on the next screen.
6. **Closing a tool from SOS.** The X went back to SOS's first screen (which reads like starting over). It now goes back
   to the tool list. A running pause started from SOS stops and also goes back to the list; a pause
   started on its own still keeps counting after the X.
7. **Surprise me leads on.** After the pick: "I will do it", "Another one", and when the idea is one of the tools (a walk
   or push-ups is Move, a text or a call is Reach a person, a hot drink or a shower is not a tool) a button that opens it.
   From SOS a quiet "Back to the tools" is always there.
8. **A glitch pass** over every tool on the iPhone build, and **standards** for tools written down (docs/design-standards.md,
   pointed to from CLAUDE.md), so new tools and any later use of these patterns across the app follow the same rules.

## Counting that adapts, hours after a slip, and keeping a run (the owner, October 21, 2026)

What the owner asked for:

- **Step down and counting days switch by themselves, both ways.** Setup does not ask which one. How often the person
  says they struggle picks the start, and the log moves them after that.
- **Hours after a loss.** Right after a slip, Today shows how long it has been since, in hours, because a growing number
  of hours is more motivating than a run that just ended.
- **Keep the run, or start fresh: their choice, every time.** When a slip ends a run of 7 days or more, Daybook asks
  whether to keep the run going (the Rekindle quest saves it, as today) or start fresh. Circumstances change, so it asks
  at every such slip, and the answer can be changed while the run can still be saved.

Decided with the owner: the soft path is the Rekindle save; ask at every slip that ends a run of 7 days or more; a run
shorter than 7 days simply ends (the hours since the slip become the number); setup no longer offers "Step down first"
or "Cut way back first", and Gentle counting stays only as a quiet choice in Settings (anyone on it keeps it).

What holds, from CLAUDE.md: nothing earned is taken away. Today's main measure (no-slip days in a window) is unchanged,
the longest run stays on record, the slip stays in the log, and Rekindle's care (missions, sunrise, points, badge) is
there whether the run is kept or not. Only the current run is what the person chooses about.

### Steps (each one commit on the branch `counting-adapts`; each marked with its effort)

**A1. Keep or start fresh, in core.** _Effort: high (the run, earned things, sync)._

- A slip that ends a run of `RUN_ASK = 7` days or more, and is the first slip in 7 days (today's `rkFullDays`), carries
  the person's answer on the slip entry: `keep: true` (keep the run going), `keep: false` (start fresh), or no answer
  yet. The field survives normalization, export and import, and sync merging (newest edit of the entry wins, as for
  other entry fields).
- `runLedger`: a slip day can be saved only when the run before it was `RUN_ASK` days or more and `keep !== false`.
  With `keep: false` the run ends on that day (the slip day is a plain slip). No answer yet behaves as today: the run
  waits for the quest until `RK_DAYS` after the slip. A run shorter than `RUN_ASK` ends at the slip.
- Actions: `rkKeep(days, k, evId, keep, now)` sets or changes the answer while the save window is open; changing it
  back to keep reopens the wait if the window is still open, and a run already saved stays saved.
- The words that promise a save (`rkEmbers`, `rkLightLine`, `rkQuest`, `rkCard`, `rkEnded`, `srEnd`, `runChips`) follow
  the answer: "start fresh" never says "your run waits".
- Golden fixtures: where a run under 7 days was saved, the expected values change by hand in this commit, with why in
  the message. New unit tests for the question, both answers, changing the answer, the 7-day edge, a second slip in the
  week, sync merge of the field.

**A2. The question on screen.** _Effort: medium (screens and words)._

- In the slip flow (`app/log.tsx`, the first Rekindle step), when core says the slip ends a run of 7 days or more: the
  question at the top ("Your 47-day run" and one line), two big choices low on the screen: "Keep it going" (the quest
  saves it, by the weekday) and "Start fresh" ("Your 47 days stay your longest run"). Then the quest as today.
- While the answer can still change (the save window), Today's Rekindle card says which was picked with a quiet link
  to change it. Unanswered (the app closed mid-flow), the card asks the same question.
- Words: no contractions, hopeful, never shame; both answers are good answers.

**A3. Hours after a slip.** _Effort: medium (a small rule and Today's number)._

- `heroNumber` while counting days: for 72 hours after the latest slip, unless that slip's run was kept (saved or
  waiting with keep), the number is the time since the slip, in hours ("14 hours since your last slip"), with the
  window measure as its chip ("6 of the last 7 days"), so what was earned stays in view. After 72 hours, or when a new
  run passes it, back to the window measure. Step down already counts in hours and is unchanged.
- Tests in `test/hero.test.ts`.

**A4. Counting switches by itself, both ways.** _Effort: high (counting mode, graduation award)._

- Setup: the goals no longer include "Step down first" or "Cut way back first"; the mode comes from how often:
  about once a day or more (`f3`, `f4`) starts in step down, anything less starts counting days. Gentle is never set by
  setup. A walk-through after setup never changes a mode the person picked in Settings.
- Step down to counting days: when `stepView` says ready, Daybook switches by itself (the same as "Start counting days"
  today, `stepGrad` stamped, so its award is kept), and Today shows a one-time note in place of the button.
- Counting days to step down: unchanged (`shouldAutoStep`, a rough week), with the 14-day hold after any switch so it
  never flips back and forth.
- Settings: "Switch for me" covers both directions ("Daybook moves you between step down and counting days as your log
  changes"); "Leave it" keeps whatever the person picked. The three manual chips stay.

**A5. Check and ship.** _Effort: low._ `npm run format`, `npm run typecheck`, `npm test`, `npx expo export --platform
web` and a look at setup, a slip after a 7-day run (both answers), Today in the first hours after a slip, and the
switch note, light and dark. Before merging, set `RUN_ASK_FROM` in `core.js` to the day this reaches `main` (A1 set it to
2026-10-22): slips on earlier days keep the old rule, so a short run someone already saved is never taken away. Merge to
`main` with `[deploy]`.

### Done (2026-10-21)

A1 to A5 are built and on `main`. `RUN_ASK_FROM` stays 2026-10-22, the day after the merge, so no slip logged under the
old app (where a short run could be saved) is judged by the new rule. Found and fixed on the way: the hard-hours card
said "That makes 0 times" until today was recorded, and on the morning-after card in dark mode the start-fresh line and
its link were faint. Left as decided: a walk-through after setup never changes how days count (only the log and
Settings do), and the switch to counting days waits until Day 1.

## The first testers (2026-10-21)

The iPhone app is in App Store review and Android is not public yet. Before any marketing, Daybook needs 15 to 30 people
who use it for two weeks and say honestly what helped. The search side is already written (the store listing in
docs/launch.md, step 6); this part is finding people by hand, with Claude in Chrome doing the legwork.

**Who does what (decided with the owner).** Claude in Chrome finds the places, reads their rules, finds the public
contact, writes every message, fills it into the compose box and keeps the log. The owner is signed in to their own
accounts and says yes to each send, one at a time; a real person answers replies that need one. The skill
`/find-testers` (`.claude/skills/find-testers/SKILL.md`) is the prompt for this, in four modes: research, draft, send,
status. Its log is `.outreach/log.md`, kept out of git because it names people.

**Never:** a message to someone who posted about their own struggle and did not ask; a fake account, a second account,
or bought or traded votes; a post where a community's rules forbid it; a post that hides that the owner made Daybook; a
number, a story or a claim the app cannot back. These people may be at their lowest. A stranger's message about porn
feels like being watched, gets the account banned, and breaks the trust Daybook is built on.

**Now, while review waits**

1. **(owner) A Reddit account with some history.** Most recovery subreddits remove posts from new accounts with no karma,
   automatically. If the account is new, start now: a few honest comments a week in r/pornfree, with no links, for two
   or three weeks before the first post.
2. **(owner, decision) A real domain.** The site is at a cloudfront.net address, which looks like a scam link in a post. A
   domain costs about $10 to $15 a year. Until then, the GitHub Pages address is the better link.
3. **Done (October 21): the "Help test Daybook" page,** `apps/mobile/public/testers.html` (`/testers.html` on the site): what Daybook is in three lines, the web
   link, the iPhone link (the TestFlight public link until the store approves, then the store), the Android opt-in link,
   what to send back and where (Send feedback in More, the four questions), and the privacy promise. One link for every post.
   Until the TestFlight and Play links exist, its quiet link under the button asks for an invite by email (Android
   testers include their Google account email); when they exist, they replace it.
4. **(owner; Claude in Chrome can fill the fields)** TestFlight: an external group with a public link (it needs a beta
   review, usually about a day). Google Play: the closed testing track with a Google Group as its tester list, so people
   join on their own; the opt-in link goes on the tester page. A personal account needs 12 testers opted in for 14 days
   in a row (docs/launch.md, step 8), so aim for 20 to keep 12.
5. **(low) Research:** `/find-testers research`, read only. It fills the log with places, their rules and who to ask.
6. **(medium) Drafts:** `/find-testers draft`. The first is the message to r/pornfree's moderators, below.

**Once the tester page is live**

7. **Outreach, in this order:** r/pornfree's moderators (post only if they say yes), other subreddits whose rules allow
   it, faith and men's group leaders (Celebrate Recovery chapters, church men's groups), then therapists and coaches who
   list porn or sex addiction publicly. `/find-testers send`, one message at a time, a few a day at most.
8. **Feedback** through what the app already has (the roadmap's feedback and opt-in counts): the tester page asks
   testers to turn on the counts and to use Send feedback in More on day 2, day 7 and day 14, with these questions: What
   did you open Daybook for today? After a hard moment or a slip, did Daybook help you keep going, or make it worse?
   What one thing would you change? How would you describe Daybook to a friend in one line? (The last answers become
   the words for marketing.) Ask three people who left a reply address for a 15-minute call.
9. **(medium)** Claude sums up the feedback here: what to fix, and the words testers used. Then marketing starts
   (content from the lessons; the short-video pipeline, built around what worked).

**Enough to move on:** the roadmap's 20 to 50 people, 12 Android testers through 14 days, the day 7 and day 14 counts
showing people still opening Daybook, and three calls.

**The first draft: to r/pornfree's moderators** (modmail; `[ ]` parts are the owner's to fill)

> **Subject:** Asking before I post: a free, private app I built for quitting
>
> Hi. I built a free app for quitting porn called Daybook, and I would like to find a few people to test it before it
> launches. I know self-promotion is not welcome here without permission, so I am asking first.
>
> What it is: you log urges and slips in a few taps, it shows the hours and moments that are hardest for you, and it has
> an SOS for when an urge hits. A slip does not reset you to zero: what you built stays yours, because a slip is data,
> not failure.
>
> Why I think it fits here: it is free with nothing to unlock, with no ads, no tracking and no account needed. Your log
> stays on your phone.
>
> [Optional, only if true and you want to share it: one sentence on why you built it.]
>
> If you are open to it, I would post one "looking for testers" thread, say plainly that I made it, and answer every
> question myself. If not, that is fine, and thank you for running this place.
>
> [your name] (u/[username])

## Short videos: the daybook-shorts pipeline (2026-10-22)

The marketing videos live in their own private repository, `jdsmith2004/daybook-shorts` (checked out next to this one):
script, record, voice, render, review, post, one command each, with Jeff's approval before anything posts. Its README
holds the weekly loop and its docs/plan.md the decisions. The one change here: shots mode (`EXPO_PUBLIC_SHOTS=1`) keeps
full motion when a page is opened with `?motion=1`, so the recorder can show the breathing sun moving; every shot still
takes the settled, reduced-motion path. The recorder builds this app in shots mode with the sync and counts variables
blank, so no account card and nothing that could reach a server.

### Pricing, an open decision (the owner, October 22, 2026)

The owner is weighing a one-time payment of about $5 that unlocks some features, because a fully free app may cost
more than it can carry. Nothing is decided. Whatever is chosen: care is never locked (SOS, logging, Rekindle, the
plan, the tools and Today stay free, as CLAUDE.md says), a digital unlock inside the app has to go through Apple's and
Google's in-app purchase (the Stripe link stays a tip and unlocks nothing), and earned things stay earned. What the
other quit apps charge, and how they market, is written up in the daybook-shorts repository
(content/systems/app-marketing.md). What it found, as of October 22, 2026:

- Every competitor is a subscription behind a hard paywall with no free tier. Quittr's reported price differs by
  source ($12.99 a month or $39.99 a year in a founder interview; $6.99 a week or $29.99 a year elsewhere), with an
  exit discount. Brainbuddy is about $12.99 a month and Fortify $9.99 (undated). None of them offers a one-time price.
- The complaints are about the paywall: charges that did not unlock, refunds unanswered for a month, and the review
  line "porn is free, this should be free". Quittr also leaked intimate answers for hundreds of thousands of people,
  many of them minors (404 Media, March 2026). Free, and logs that stay on the phone, are the plain difference, and the
  videos lean on it.
- So a one-time unlock of about $5 would still be the cheapest thing in the category by far, and it is not the price
  that would cost trust. What matters is what it locks. Care stays free, so the candidates are things that are
  pleasant and not needed: extra flame forms or themes, app icons, more voices for the breathing tool, a "thank you"
  badge. Apple and Google take 15% at this size, so $5 nets about $4.25. The App Store allows a one-time non-consumable
  in-app purchase; it is simpler than a subscription and has no renewal to support. The marketing line stays "free":
  every tool a person needs is free, and the unlock is a way to say thanks that also gives something back.

## Lessons first: no morning check-in, a calm hard-hours card (the owner, October 23, 2026)

The owner: the morning check-in ("Last night: two quick questions") is a poor reason to open the app; the reason should be
the lesson, pushed like Duolingo, because that is where growth comes from. And the hard-hours card sends people to Talk it
through, whose first page assumes a slip is being planned; someone doing well who opened the app for a lesson is treated
like someone about to slip. Decided by the session on the owner's word ("you choose"):

- **Good night is the phone going away.** Tapping Good night (the wind-down or Go to bed) counts as phone away, with the
  time. Nothing asks the next morning whether it stayed away.
- **No streak that can drop to zero.** Lessons get a ring of this week's lesson days on Today (0 to 7, it fills, never
  empties mid-week, a slip never touches it). That keeps CLAUDE.md's "never all or nothing".

### A. The morning check-in goes (high: it moves data that quests, goals and points read)

1. **High.** Remove the morning stop everywhere: "Last night" in Your day and in the routine (Settings), Next up, the
   morning nudge, and the morning screen (app/morning.tsx). Saved settings with `routine.morning` stay readable and are
   ignored. Points, wins and quests already earned from mornings stay earned (nothing recomputed downward; check the
   golden fixtures and say in the commit message if a frozen value has to change, and why).
2. **High.** Sleep: one optional slider in the evening check-in, "How did you sleep last night?", saved where the morning
   saved it (`checkin.h`), so the Sunday sleep goal and the week story keep working.
3. **High.** Phone away: Good night writes what "phones away" needs (`p.po`, and screens off on time when it is before
   the screens-off time), so the "Screens off on time" quest and the Sunday phone goal count from it.
4. **Medium.** The night win (an urge ridden out in SOS at night): instead of the morning screen, a one-line card on Today
   the next time it opens, with the optional note for next time (core night-win.ts).

### B. A calm hard-hours card and a short plan (medium)

1. **Medium.** The hard-hours card (components/risk-card.tsx) no longer assumes a slip: "Your hard hours start at
   11 PM." Its main button is today's lesson when it is not done yet; then "Make a plan for tonight".
2. **Medium.** "Make a plan for tonight" opens a short Talk it through (`/talk?prep=1`): no "Planning a slip?" page, no
   signs, no research cards, no paths. It asks what usually makes these hours hard (the needs), what to do instead (the
   moves), and the moment, and saves the change plan as today (so the card turns to "You are ready", and the look back
   still comes). "Planning a slip?" opens only from its own button.

### C. Lessons first (medium, after A)

1. **Medium.** Today's lesson is always Next up until it is done.
2. **Medium.** A lesson reminder in place of the morning one, copied from Duolingo's strategy (researched October 23,
   2026: Duolingo reminds once a day at about the time of the last lesson, a day later; picks the wording with a bandit
   that demotes what was sent lately; and stops when reminders are ignored). nudges.ts already has the bandit wordings,
   skip-when-done, at most three a day, the step-down when ignored, and the come-back notes that stop on their own. New:
   the lesson reminder is the one reminder on by default once notifications are allowed (check-in and wind-down stay
   opt-in); it comes at the time the last lesson was finished, a day later (else the hour the app is usually open, never
   at night); it is skipped once today's lesson is done; with the check-in still open too, the two share one
   notification. Not copied: Duolingo's guilt (a sad owl, "streak at risk"). The words stay warm, and never say what
   Daybook is for on a locked screen.
3. **Medium.** The week's lesson days as a ring of seven on Today, near the flame; each lesson visibly feeds the flame.

## Payments: what the owner sets up (October 23, 2026)

The code for tips is on the `payments` branch: Apple's in-app purchase on iPhone (`apps/mobile/src/lib/tip.ts` and
`tip-store.ts`, with expo-iap), the web tip page with Stripe Payment Links, and the server that checks both and decides
about sync (`services/api/src/supporter.ts`, `apple.ts`, `stripe.ts`). Nothing new costs money to run: Apple keeps 15% of
each tip once the Small Business Program applies (30% before), Stripe keeps its fee per payment (2.9% + 30¢ for a US
card), and the AWS parts (one Parameter Store value, a few more Lambda calls) are free or fractions of a cent.

How it works, in short: a tip of $5 or more makes a supporter (core `supporter.ts`). The three Apple products are
non-consumable, so a tip comes back on a new phone (Restore) and is never charged twice; a second tip later would be a
new product (a consumable "tip again", or monthly support as a subscription, which the record already allows). The
server keeps its own supporter record per account and lets an account save to sync only with one. Accounts that hold
synced data when the server first looks at them, or were made before October 24, 2026 (midnight in Chicago), are
grandfathered for good. Reading, erasing and closing an account stay open to everyone, and nothing is ever deleted
because someone is not a supporter.

People who tipped with the old Stripe link before today: if they had an account, they are grandfathered and keep sync,
and their device extras open once the app looks at the account (it does at every start). If they had no account, they
can be given their supporter record by hand: find the payment in Stripe (Payments, search their email), open it, copy
the Checkout Session id (it starts with `cs_live_`, on the payment's page under its Checkout summary or its events), and
send them `https://d3c9g6kent5bsr.cloudfront.net/tipped.html?session_id=<that id>` to open in the browser they use
Daybook in (or ask them to write, and do it with them). The server checks that it is paid, $5 or more, and not used
before.

### App Store Connect

1. **Paid Apps agreement.** Business (Agreements, Tax, and Banking), Paid Apps: read and accept it. In-app purchases
   cannot be sold until it is active.
2. **Banking and tax.** In the same place: add the bank account the money goes to, and the US tax form (W-9). Apple
   checks them; the agreement shows "Active" when done (a day or two).
3. **Small Business Program (15% instead of 30%).** Once the agreement is active, enroll at
   https://developer.apple.com/app-store/small-business-program/ (sign in, Enroll). It applies from the start of the next
   fiscal month after approval.
4. **The three products.** Apps, Daybook, Monetization, In-App Purchases, the + button, type **Non-Consumable**, once for
   each. The Product ID must match exactly (core `APPLE_TIPS`):

   | Reference name | Product ID             | Price  | Display name | Description                                                      |
   | -------------- | ---------------------- | ------ | ------------ | ---------------------------------------------------------------- |
   | Kind tip       | `daybook.tip.kind`     | $5.00  | Kind tip     | A $5 tip that makes you a Daybook supporter. Thank you.          |
   | Generous tip   | `daybook.tip.generous` | $10.00 | Generous tip | A $10 tip that makes you a Daybook supporter. Thank you.         |
   | Amazing tip    | `daybook.tip.amazing`  | $20.00 | Amazing tip  | A $20 tip that makes you a Daybook supporter. Thank you so much. |

   For each: availability, the same countries as the app (the United States); Family Sharing off; tax category, the
   default. If $5.00 is not offered, take the closest price ($4.99): Apple tips are checked by product, not by price, so
   any of the three makes a supporter.

5. **Review screenshot and notes.** Each product needs one screenshot of where it is bought in the app (the tip sheet on
   an iPhone, from the new build) and a note for review: "A one-time tip. Daybook is free; a tip makes the person a
   supporter, which opens sync between devices, a safe copy and their whole pattern. Everything for care stays free."
   The first in-app purchases go to review together with an app version, so add all three to the next version's page
   (In-App Purchases and Subscriptions, Select) before submitting it.
6. **A sandbox tester** (to try it on a phone before review): Users and Access, Sandbox, Testers, +. On the iPhone,
   Settings, Developer (or App Store), Sandbox Account. TestFlight purchases are free and use the sandbox too.

### Stripe

1. **Apple Pay and Google Pay.** Settings, Payments, Payment methods: turn on Apple Pay and Google Pay (cards stay on).
   Payment Links run on Stripe's own pages, so no domain needs to be registered.
2. **Business website.** Settings, Business, Public details: website `https://d3c9g6kent5bsr.cloudfront.net`.
3. **Three Payment Links.** Payment Links, New, for each tip: a new product (Kind tip $5.00, Generous tip $10.00, Amazing
   tip $20.00, one-time, USD), quantity not adjustable, no address. Under **After payment**, choose "Don't show
   confirmation page" (redirect) and enter exactly
   `https://d3c9g6kent5bsr.cloudfront.net/tipped.html?session_id={CHECKOUT_SESSION_ID}`.
   The app adds `client_reference_id=<account id>` to the link when the person is signed in; Payment Links take it from
   the address on their own, so there is nothing to switch on. Give the old link (the one in `SUPPORT_URL`) the same
   After payment redirect too.
4. **Send the three links** (they look like `https://buy.stripe.com/...` and are public) to Claude, or put them in
   `TIP_LINKS` in `packages/core/src/supporter.ts`. Until then, the old link stands in for the Kind tip, and the other
   two are not offered on the web page.
5. **The restricted key.** Developers, API keys, Create restricted key. Name it `daybook-sync`. Permissions: **Checkout
   Sessions: Read**, and every other one None. Create it and put it straight into AWS (below). Never paste it into a
   chat, an email, GitHub, or a file in the repository.

### AWS

1. **Let the sync function read the key** (and see when an account was made, for the grandfather rule): from your own
   computer, `cd infra/bootstrap && terraform apply`. It adds to the sync function's role `ssm:GetParameter` on
   `/daybook/stripe-key` only, decrypting that one parameter only through Parameter Store, and
   `cognito-idp:AdminGetUser`.
2. **Put the key in Parameter Store** as a SecureString (a standard parameter with the AWS managed key costs nothing):

   ```sh
   export AWS_PROFILE=daybook
   read -rs STRIPE_KEY     # paste the rk_live_... key and press Enter; it is not shown and not kept in history
   aws ssm put-parameter --region us-east-2 --name /daybook/stripe-key --type SecureString --value "$STRIPE_KEY"
   unset STRIPE_KEY
   ```

   To change it later, run the same with `--overwrite`. The function reads it again within a few minutes of a new start,
   or at once after the next deploy.

3. **Deploy.** Merge `payments` to `main` with `[deploy]` once the new iPhone build is approved (below), so a new account
   on iPhone is never told that sync needs a tip before the app can take one. The web gets the tip page in the same
   deploy. Until the key is in Parameter Store, web tips answer "Web tips are not set up yet"; Apple tips work without
   it. (An older iPhone build that is not a supporter shows the same words when its sync is turned down; it loses
   nothing.)

### The iPhone build and review

1. expo-iap is a new native module, so a new build is needed: `cd apps/mobile && npx eas-cli@latest build -p ios
--profile production`, then `npx eas-cli@latest submit -p ios`. The In-App Purchase capability is on for the app's
   identifier by default, and EAS keeps the provisioning profile in step.
2. In App Store Connect, add the three in-app purchases to the new version, with the screenshots and notes above, and
   submit it for review.

### What Claude does after (by effort)

1. **Low.** Put the three Payment Link addresses in `TIP_LINKS` (core `supporter.ts`).
2. **Medium.** Once the build is on TestFlight: a sandbox purchase on a phone end to end (buy, restore on a second phone,
   sync opens), and a web tip from the web app and from the iPhone's second way.
3. **High, later, only if the owner wants it.** Refunds: App Store Server Notifications and a Stripe webhook could turn a
   refunded tip's record off. Today a refund leaves the record as it is.

### Prompt for Claude in Chrome

Paste this into Claude in Chrome, signed in to App Store Connect and the Stripe Dashboard in the same browser:

```text
Help me set up tips for my iPhone app Daybook in App Store Connect and Stripe. Do the clicking, and stop to ask me before
you: agree to or accept any agreement or terms; enter, change or confirm any bank, tax or identity details; create,
reveal, copy or display any secret or restricted API key. Never type, copy or read out a secret key yourself: when a key
is created I copy it myself, straight into AWS. Tell me what you did at each step and anything that did not match.

App Store Connect (appstoreconnect.apple.com):
1. Open Business (Agreements, Tax, and Banking). Tell me the status of the Paid Apps agreement, banking and tax. If
   something needs my signature or details, stop and show me where.
2. Open Apps > Daybook > Monetization > In-App Purchases. Create three, each of type Non-Consumable:
   - Reference name "Kind tip", Product ID daybook.tip.kind, price $5.00 (or $4.99 if $5.00 is not offered), display
     name "Kind tip", description "A $5 tip that makes you a Daybook supporter. Thank you."
   - Reference name "Generous tip", Product ID daybook.tip.generous, price $10.00, display name "Generous tip",
     description "A $10 tip that makes you a Daybook supporter. Thank you."
   - Reference name "Amazing tip", Product ID daybook.tip.amazing, price $20.00, display name "Amazing tip",
     description "A $20 tip that makes you a Daybook supporter. Thank you so much."
   For each: availability United States only, Family Sharing off, review notes: "A one-time tip. Daybook is free; a tip
   makes the person a supporter, which opens sync between devices, a safe copy and their whole pattern. Everything for
   care stays free." Leave the review screenshot for me, and tell me which ones still need it.
3. Open https://developer.apple.com/app-store/small-business-program/ and tell me whether I can enroll yet. Do not
   submit the enrollment; show me the page.

Stripe Dashboard (dashboard.stripe.com, live mode):
4. Settings > Payments > Payment methods: turn on Apple Pay and Google Pay if they are off. Tell me what was on before.
5. Settings > Business > Public details: set the website to https://d3c9g6kent5bsr.cloudfront.net. Ask me before saving
   if anything else on that page would change.
6. Create three Payment Links, each with a new one-time product in USD: "Kind tip" $5.00, "Generous tip" $10.00,
   "Amazing tip" $20.00. Quantity not adjustable, no address collection. After payment: do not show a confirmation page;
   redirect to https://d3c9g6kent5bsr.cloudfront.net/tipped.html?session_id={CHECKOUT_SESSION_ID} exactly. Then open my
   existing Payment Link https://buy.stripe.com/fZudRb2Rn3QafC3gWCeUU00 and set the same redirect. Give me the three new
   link addresses (they are public).
7. Developers > API keys: stop here and ask me. I create the restricted key (named daybook-sync, with only "Checkout
   Sessions: Read") myself and copy it into AWS. Do not reveal or copy it.
```

## Sign in with Apple: what the owner sets up (October 23, 2026)

The code is on the `apple-sign-in` branch. On iPhone, Apple's own sheet (one Face ID tap, no browser page); on the web,
Apple's popup, once there is a Services ID. Android has no Apple button. It costs nothing to run.

How it works, in short. Cognito's own Apple provider only works through Cognito's web sign-in page (a browser hop), and
it would keep the Apple key in Terraform state, so Daybook does it itself:

- The app gets an identity token from Apple and sends it to the sync API (`POST /sync/apple`, an open door with a low
  request ceiling). The server checks Apple's signature, that it is for Daybook, in time, and with the app's one-time
  nonce (`services/api/src/apple-id.ts`).
- The account for an Apple ID is the one marked with it (`preferred_username` = `apple.<Apple's id>`). Only the server
  sets that mark; the app may change only the email. The first time, the server makes the account, or joins Apple to the
  email account that has Apple's email when that email is confirmed. Then Apple and the password open the same
  account: the same log, tips and grandfather rule. An email that is not confirmed is never joined (anyone could have
  made that account with that address); the app says to sign in with the password and confirm the email in Settings.
  Settings also has "Add Sign in with Apple" for a signed-in account, which covers Hide My Email.
- The server signs the account in with Cognito's custom sign-in. A small trigger Lambda (`apple-auth.ts`) checks Apple's
  token again and that it is this account's Apple ID, so the server cannot make a sign-in without a fresh Apple token.
  After that it is an ordinary Cognito sign-in: renewal, sync, tips and sign-out are unchanged.
- An account made with Apple is new, so it is never grandfathered; it syncs once it has a tip, like any new account.
- Closing an Apple account asks Apple once more (Apple's rule: its tokens must be revoked). The server trades that fresh
  code for a token with the Sign in with Apple key and revokes it, then closes the account as before. Nothing from Apple
  is ever stored. If the key is not in Parameter Store, the account is still closed and the function's log says
  `apple revoke on close: no-key`.
- When the app opens on iPhone, it asks Apple whether the person still allows Daybook. If they turned it off in Settings
  (Apple ID, Sign in with Apple), the app signs out and the log stays on the phone.

### Apple Developer

Paste this into Claude in Chrome, signed in at developer.apple.com:

```text
Help me set up Sign in with Apple for my iPhone app Daybook in the Apple Developer account
(developer.apple.com/account, Certificates, Identifiers & Profiles). Do the clicking, and stop to ask me before you accept
any agreement or terms. Never download, open, copy or read out a private key: when a key is made I click Download myself.
Tell me what you did at each step and anything that did not match.

1. Membership details: tell me my Team ID (10 characters).
2. Identifiers > App IDs > com.jdsmith2004.daybook: turn on "Sign in with Apple" (Enable as a primary App ID) and save.
   If it asks to confirm a change to the app's capabilities, ask me first. Tell me if it was already on.
3. Identifiers > + > Services IDs: description "Daybook web", identifier com.jdsmith2004.daybook.web. Register it, then
   open it, turn on Sign in with Apple and Configure: primary App ID Daybook (com.jdsmith2004.daybook), domain
   d3c9g6kent5bsr.cloudfront.net, return URL https://d3c9g6kent5bsr.cloudfront.net/auth. Save, and tell me what it shows.
4. Keys > +: name "Daybook Sign in with Apple", check Sign in with Apple, Configure with the primary App ID Daybook, save,
   Continue, Register. STOP on the Download page and tell me. I download the .p8 myself (it can only be downloaded once).
   Tell me the Key ID shown there.
5. Services > Sign in with Apple for Email Communication: just tell me what is listed. Change nothing.

At the end, give me: the Team ID, the Key ID, and the Services ID. None of them is secret.
```

Step 3 is only for the web; skip it to start with iPhone only. Step 5 matters only if Hide My Email people should get
Cognito's emails (a password reset); they never need one to sign in with Apple.

### AWS

1. **Apply the bootstrap stack** from your own computer: `cd infra/bootstrap && terraform apply`. In plain words it:
   - makes a role `daybook-app-apple-auth` for the trigger, which may only write its own logs;
   - lets the sync function find an account by its Apple ID or email (`ListUsers`), make one (`AdminCreateUser`,
     `AdminSetUserPassword` with a password nobody knows), join Apple to an account (`AdminUpdateUserAttributes`), sign it
     in (`AdminInitiateAuth`, `AdminRespondToAuthChallenge`), and read one more parameter, `/daybook/apple-key`;
   - lets the deploy role read the new role and hand it to its Lambda, nothing more. No identity provider is made, so
     the deploy role needs no `CreateIdentityProvider`.
2. **Put the key in Parameter Store** yourself (it never goes through Claude, Terraform or git):

   ```sh
   aws ssm put-parameter --profile daybook --region us-east-2 --name /daybook/apple-key --type SecureString --value file://$HOME/Downloads/AuthKey_XXXXXXXXXX.p8
   ```

   Then delete the downloaded file, or keep it somewhere safe offline; Apple will not let you download it again.

### GitHub (repository variables, none secret)

Set `APPLE_TEAM_ID`, `APPLE_KEY_ID` and, for the web, `APPLE_SERVICES_ID`. Then, only after the bootstrap apply,
`APPLE_SIGN_IN` = `true`. The next deploy makes the trigger, turns on the custom sign-in and opens `POST /sync/apple`.
Its summary prints `EXPO_PUBLIC_APPLE=on` for phone builds. (Every deploy from this branch on also limits what a
signed-in app may change on its own account to the email, whether Apple is on or not.)

### The iPhone build and review

1. expo-apple-authentication is a new native module, so it rides in the same new build as the tips. Add
   `EXPO_PUBLIC_APPLE=on` to the EAS production environment variables first (without it the build hides the button).
   EAS turns on the Sign in with Apple capability for the app identifier if step 2 above did not already.
2. Nothing new for App Review: Sign in with Apple is not required for Daybook (it has no other outside sign-in), and
   offering it next to email is fine. Closing an account already revokes Apple's tokens, which review checks.

### What Claude does after (by effort)

1. **Medium.** On TestFlight: sign in with Apple, then with the password on a second phone (confirmed email: the same
   log), Hide My Email with "Add Sign in with Apple", close an Apple account and check the log line says `revoked`.
2. **Low.** The web, once the Services ID is set: the button on the account sheet, in Chrome and in Safari.
3. **Later, if wanted.** Apple's server-to-server notices (a person stops using Apple with Daybook, or deletes their
   Apple ID) could sign out every device at once; today each iPhone notices when it opens.

## The whole app, end to end (review of October 24, 2026)

A read of onboarding, accounts and Sign in with Apple, payments, the tools, Today and notifications, before the iPhone
build with tips and Apple goes to review. Setup, the lesson lock, care staying free, the Apple token check, account
deletion, the server's check of Apple and Stripe tips, the ask timing and every notification link were found sound.

Fixed in this pass:

- A paid web tip that the server could not confirm for a passing reason (Stripe or the server down, or the Stripe key
  not set yet) was dropped; it is now kept and tried again, and the tip sheet says what happened. A failed Apple
  purchase (not a cancel) now says so instead of looking like a cancel.
- Sign in with Apple on the website: the site's content rules blocked Apple's script, so every tap failed. Allowed.
- Apple's nonce: only its hash is taken, so a captured token cannot be replayed with its own nonce.
- A CDN error page no longer reads as "Sign in with Apple is not ready yet".
- `EXPO_PUBLIC_APPLE=on` is in the EAS profiles, so the iPhone build shows the Apple button.
- The setup's account page no longer comes back for a person who just made an account that waits for a tip.
- A tool that hands on to another tool (Feel, Surprise, Halt, Pause) keeps the way back to the lesson that opened it.
- The Talk it through reminder no longer puts the person's own plan words on the locked screen.
- Reminders are scheduled one plan at a time, so an older plan cannot leave a stale note.
- The check-in and the wind-down go to Today when there is no setup yet, instead of a blank screen.
- The privacy page names Sign in with Apple; the public pages no longer promise flame looks or say a free account
  syncs or that a tip unlocks nothing; the store listing, the privacy label (Purchases) and the review notes say what
  a tip opens. The app version is 1.0.0 for the store.

Decided and fixed the same day (the owner, October 24, 2026: "fix these"):

1. **Older accounts keep sync only.** A grandfathered record opens sync and nothing else; those people see the whole
   pattern's lock, are asked for a tip like anyone, and a tip they pay replaces the grandfathered record (core
   `supPaid`, `supBest`).
2. **Android: no tip ask.** Android cannot pay a tip (Google Play's billing is not in), so Android shows nothing about
   tips: the sync card, the account card and setup say only that sync is not open yet, with no "I already tipped".
   People who tipped on iPhone or the web sync on Android as anywhere. Play billing is later work, when wanted.
3. **Closing an account joined to Apple always asks Apple.** With no code, the server answers 409 `NeedApple` and
   deletes nothing; the app asks Apple and sends the code. A device that cannot ask Apple (Android) says so with
   `{ apple: { skip: true } }`, and the account is closed with a line in the log.
4. **The web tip link on iPhone shows only on the United States storefront** (StoreKit's storefront, `usStorefront`).

Still open:

- Smaller: granting notification permission or exact alarms does not reschedule at once; Delete while the sign-in has
  expired says "Could not reach your account"; the "Close" link under Talk it through on the last slip screen only
  closes the page; a refund leaves the supporter record (already accepted); an email typed by someone else can block
  that person's Apple sign-in with words about a password they never had.

## Tools: naming leads somewhere, a bigger wave, and the two that help most first (the owner, October 24, 2026)

- **Name the feeling** no longer ends at the word. Naming a feeling takes some of its charge, but on its own the research
  is mixed: in one trial with people in treatment, labeling alone raised craving more than reappraisal did, and urge
  surfing guides tie the noticing to a next step. So the named page is "Name it to tame it": the feeling's shape breathes
  (4 in, 6 out), the person says "I feel ..." on a slow breath out, and the main button is always the tool that fits
  (core `feelLead` now gives every feeling one: the pleasant high-energy ones and a racing mind lead to 5-4-3-2-1, the calm
  ones and stress to Breathe). "Done for now" stays as a quiet link.
- **Get curious, Watch it**: the wave is drawn zoomed in (2.6 screens wide, 210 tall) and the view glides with the dot;
  the time left is big (64 points); a line under the wave says where it is (building, the top, falling); "Right now it is"
  is three big buttons, and each answer leaves a mark on the line where the dot was, so the person sees their own urge's
  shape (urge surfing: rate it as it changes).
- **Breathe and 5-4-3-2-1 first.** SOS lifts them for everyone (core `UR_BEST`: Breathe +2, 5-4-3-2-1 +3), Breathe can be
  the suggestion from the first round, and both carry "A strong first pick" in SOS and on the Learn tab's tools until a
  person's own record gives them another tag. In the golden fixtures' cases they went from about 12% of the first
  suggestions to about 59%; Go to bed still leads late at night (now paired with one of them), and a person's own record,
  a go-to, "Not for me" and passing over a suggestion still win over the lift.

## The journal: pull Today down, feelings first (the owner, October 26, 2026)

The owner asked for a journal reached by pulling Today down (like refreshing a page), where every entry starts with the
How We Feel picker before the writing, designed to Apple and How We Feel standards. Decided with the owner: the pull lands
on the journal; the tab that was called Journal is now **Pattern**; entries sync like
the log; the page offers one open question to start from, never one aimed at the feeling just named ("you feel lonely, do
you wish someone loved you?" reads as pointed).

**Built** (core `journal-entries.ts`, `app/journal.tsx`, `components/journal.tsx`, `components/pull-door.tsx`):

- **The pull.** On iOS the page's own bounce is the pull; on Android and the web the touch is followed at the top with the
  same give (screen.tsx `usePull`). As the page comes down a round pencil grows in the gap above it; past 64 points it
  fills with the accent color and swells, the phone ticks, and the words say "Let go for your journal". Short of it, the page
  springs back. Until the journal has been opened once, a line under Today's title says where it is, and a tap on it opens
  it too; More has a Journal row for good.
- **The journal** is a shade that comes down from the top, carrying on from where the thumb let go, and goes back up with
  the X, a push up from its bottom edge, or Back. One plain dark page (#16142A) in either theme. Each day is lit softly
  from behind by the colors of every feeling named that day, wherever it was named: the journal, Name the feeling, the
  ride, and the feeling named for before a slip (core `jnTimeline`; a word from Name the feeling within an hour of an
  urge ridden out counts as the ride's). A day's name shows once, over its logs, newest first (core `jnLogs`): each
  entry with words is a log of its own, its feeling as its title over what was written; the feelings named on their own
  between entries read in order as a title of their own ("Restless then Grateful"), the same size and room as an entry's
  so they read as logs of their own and not as tags of the entry above, in the plain sans, up to three to a log
  and within three hours, so a busy day starts another log rather than hiding any (the owner, October 26: nothing a
  tap away, no "…"). With more than one log in a day, each says its time, small, at the right. Each log is a dark card (the owner
  picked it on October 26 from five looks shot on the simulator: see-through cards, rows with a chevron, one panel per
  day, a pencil on each, dark cards), like Apple's Journal: a low dark fill and a hairline edge, so the light glows
  around it and it reads as something to open (NN/g: a bounded card is the clearest sign a thing opens; plain text was
  the owner's complaint, "these don't really look like entries I can open"). The whole card is the button, and it
  lightens a little under the thumb. A journal feeling with nothing written yet says "Add a few words". Logs in a day sit close
  and days sit far apart (Day One's day heading over separate rows; its users asked for less weight between same-day
  entries). The same feeling named twice in a row reads once. The light is one soft field behind the list, "circles
  over a wash" (the owner picked it on October 26 from six looks shot on the simulator, after the straight lanes alone
  lost the loose randomness he liked): each feeling a soft round glow at its own steady random place, big enough to
  reach the logs either side, over a faint wash of four lanes running down the page that take a color from every log,
  so the circles keep the randomness and the wash fills any gap (two colors never meet through clear, which turns
  grey). The light fades out over the right half so a dark margin stays at the right with no edge, starts just above
  the first log, never over the week, and fades out under the last. A log's light is its own feelings, so the colors
  match the words. The owner's screenshot the same evening found the light drifting: a log's glow landed on the log
  above, Hopeful had no yellow, a two-line title's last color glowed at the end of its first line. So each glow now sits
  on its own log, under its own word (from the title's real lines, so a title on two lines puts each color on its
  line), with only a little steady randomness, round rather than a flat stripe, and reaching just to the middle of the
  logs above and below, where it fades out: two logs meet halfway with no gap and neither one's color sits over the
  other's words. Newest first all the way down stays (Day One and Journey sort the same way, and no journal found sorts
  a day oldest first under newest-first days); a title reads in the order the feelings came, like a sentence. Coming back from an entry, the list is where it was (the day picked, the filter, how far down); after
  a new entry, it is at the top, where the new one lands. Checked on the simulator with a made-up week of the edge cases:
  nothing logged at all, one feeling and nothing written, eight feelings in a day, three written entries in one color, a
  long entry, a day with nothing, a slip's feeling alone, feelings named in the journal with no words, three long words
  in one title, and the same feeling twice in a row. Across the top, the last seven
  days as seven little round lights (the day being shown sharp, the others soft), each the day's newest two colors, each keeping its own half (three run together
  into a muddy grey; Spotify's Audio Aura keeps to a listener's top two moods the same way); a tap goes to that day. The
  bottom of the list fades out just above the New entry bar and is gone behind it, so no line peeks out beside it. The
  list runs up under the title, which floats on a soft fade, so the light has no hard edge. A small filter is the end of
  the line under Journal ("· Everything"): everything, written, urges, slips. Low at the bottom, a bar floats: "New
  entry" and "Check in with how you feel", with a round accent pencil. The owner's path there (October 26): color-washed
  cards, then plain cards, then a constellation of shapes on a dotted line, then a plain grouped list were all turned
  down; from ten drawn directions he picked "soft light", then from ten of those "the day's light", and put it together
  with the week of lights and the plain sans. Before the first feeling: the four colors as scattered shapes, what the
  journal is and that it is private.
- **The feeling flow** inside the journal (the four bubbles and the field of feelings) sits on the same dark page; only
  its background changed. The owner, October 26: the moving bubbles and the field's scrolling are not to be changed
  unless he asks; he asked the same day for each bubble to have two see-through twins wandering behind it instead of
  one (everywhere the four bubbles are used). A tap on a day in the week starts the list at that day, with the week
  still on top; today shows them all.
- **An entry** starts with "How are you feeling?" and the same four big bubbles as Name the feeling, the ride and the
  slip (`QuadBubbles`), then the field of feelings, grown out of the bubble tapped. The word named, the entry exists
  (naming is the part that helps most). The page is plain and dark like Apple's Journal (the owner, October 26, with a
  picture of Journal: no feeling color everywhere, no shape), with the feeling's own light coming down softly from the
  top, the same light the day has in the list: round glass Back and a small date at the top; the feeling's
  word; one line, "Explore why you might be feeling _stressed_", where the word in its color is the only color on the
  page; a hairline; then the page in Instrument Sans 18 on 27, cursor in the accent, a dark keyboard, "Start anywhere…".
  Done is a full-width accent button low where the thumb is, and moves up into the top bar as a round check while the
  keyboard is up. A tap off the words or a swipe down puts the keyboard away. Back on a new entry goes back into the
  field of feelings on its word (with nothing written, the entry is let go, so another word starts afresh); on an entry
  read back it goes to the list. It saves quietly as it is written. An entry read back has no nudge and no keyboard until
  tapped, and Delete entry, under Done, asks twice. Research (two agents, October 26): the text is the design (iA), one
  action and silent saving (Notes, Bear), counts and prompts that pile up feel like a test ("Still").
- **Data.** Each entry is its own record, `journal/<id>`, so two devices writing on the same day never overwrite each
  other and a long entry (up to 20,000 characters) never pushes a day past a record's size. Backups carry them; the
  privacy page says what is kept. The sync server cleans records with core, so it needs the deploy that carries this.

**The research behind it** (a research agent, October 26): naming a feeling calms it (Lieberman et al. 2007; Torre and
Lieberman 2018), and precise names for hard feelings go with less drinking and fewer lapses (Kashdan et al. 2010;
Emery et al. 2022; Anand et al. 2017). Expressive writing helps a little (Frattaroli 2006, r = .075), two minutes on two
days was enough in Burton and King 2008, writing about a best possible self helps with less distress (King 2001), and
self-compassion after a failure raises the drive to do better (Breines and Chen 2012). The risk is rumination (Gortner et
al. 2006), which is why the questions lean toward what went right, what helped and what is ahead. Pull-down gestures are
hard to discover (Clear's review), hence the first-time line and the More row.

**For later, the owner's call:** whether writing in the journal feeds the flame (points for an entry, as for an honest
log); a tab layout with the journal as a tab of its own (the owner is open to it); "on this day" (a hopeful entry from a
month ago brought back); a Face ID lock for the journal; a slip's comeback offering a short structured entry.

## Notes with a voice, and the icon calendar (the owner, October 25 and 26, 2026)

The owner: the notifications are generic, the same thing every time, and should feel like Duolingo's, while staying
clear about what they ask and never flooding anyone; the icon should change now and then like Duolingo's owl; and a note
showed the app icon on both sides.

- **The double icon.** iOS shows a note's attached picture beside the app icon, and the flame picture was the icon's own
  art. The pictures are gone (`apps/mobile/assets/notify`, `flameNoteSvg`, `Nudge.pic`).
- **A title on every note** instead of "Daybook", and the flame speaking: warm, a little playful, one emoji in the
  title, never guilt. Every note says what it asks and how long it takes ("Tap to start", "A few minutes", "Under a
  minute"): a plain title doubled opens over a catchy one in Service NSW's test, and iOS's Reduce Interruptions filters
  vague notes. Five to eleven wordings per kind (core `NUDGE_WORDS.pick`), titles about 30 characters and bodies under 90.
  Some fit only a moment, the way Duolingo's templates sleep: "Day 12 ☀️" with three or more days in the run, the points
  to the next form when it is 60 or fewer away, the level from 3, morning and evening lines.
- **No repeat in a week.** A wording sent (or planned) in the last week is skipped while there are others, then the best
  scorer wins (Yancey and Settles 2020).
- **Fewer notes.** Apps people keep send one a day, and more get switched off (Localytics: 37% would turn them off at 2
  to 5 a week of marketing; Braze caps at one a day). Two a day at most now, three only with the heads-up before hard
  hours; the lesson and the check-in within two hours are one note; three come-back notes (days 2, 7 and 30, the last
  one saying so) instead of five. One evening note did not wear off over 30 days in Drink Less.
- **The icon calendar** (`docs/icon-calendar.md`). Duolingo's seasonal and melting icons ship as the app's own icon in
  an update, for everyone (the melting look was tried and dropped). An app switching its own icon shows a pop-up each time, cannot do it while closed, and has
  been turned down in review, so Daybook does it Duolingo's way: `npm run icons -- --look <look>` before an update.

## Weeks, rebuilt from its purpose (November 2, 2026, waits for the owner's pick)

Weeks is for seeing, week after week, that you are changing: hope after a hard week, and nothing all or nothing. Today it is a
stack of Sunday review cards and one week of four bare numbers. Research (How We Feel's weekly story, Apple's ring history and
Screen Time's one sentence, Oura and Whoop comparing you to your own range, the fresh start effect, the abstinence violation
effect) points to: one shape per week that reads before any number, newest first, a hard week drawn as embers and never red,
and one plain sentence per week. Each week's words come from the Sunday review's own read (`weekRead`, core sunday-read.ts),
so Weeks and the review always say the same thing. Weeks move to Monday to Sunday, the same weeks as the review.

Three directions, drawn with the real parts on a made-up nine-week log (pictures in docs/weeks-redesign):

- **A. Lit weeks (recommended).** The flame in its sky with the no-slip days kept ("48 days with no slip, in 9 weeks. They stay
  yours."), one sentence of change since the first week, then every week as a row of seven: a lit flame for a day with no
  slip, a small ember for a slip day. The week's sentence from `weekRead` under it, and its Sunday review as one line to open.
- **B. One week, big.** The flame over one week's seven flames, the week's sentence large, its Sunday review, and a strip of
  every week to pick from.
- **C. The climb.** Weeks as stops on a path, each a flame sized by its no-slip days. Rejected as drawn: a hard week becomes a
  small flame, which reads as loss, and the path echoes the lessons map.

Effort: medium (a screen and words; no data changes).

**The owner's word (November 2, 2026):** the little flames did not look good; the graph idea was liked but was hard to read;
keep all the same information. **Built (D):** a graph of every week, "Days with no slip, each week": one bar per week of seven
days, mint for no-slip days and amber for slip days (the Days calendar's colors), the count over each bar, the Monday's date
under it, a key. A tap picks a week, and under it that week is told in full: the review's sentence, its seven days as the
calendar draws them (a tap opens the day), the four counts, the average ratings, what the week shows, its Sunday review with
Change, an older review's answers, and the first week's Day 1 choice. Weeks are Monday to Sunday, like the review (core
`sunView`). Pictures: docs/weeks-redesign/d\*.jpg.

**Round 2 (November 2, 2026):** the owner did not take D and asked for other ideas. In each of these, a tap on a week opens a
page of its own with everything D shows under the graph, so Weeks itself only has to show the weeks:
E. Chapters (the flame's sky, then each week as a thin strip of its days, its sentence and the person's own words from its
review); F. A week per card (one tall card per week, swiped like Pattern); G. Line and list (no-slip days per week as one line,
then each week as a row with its strip). Pictures: docs/weeks-redesign/e, f, g.

**Built (G), the owner's pick (November 2, 2026):** Weeks is "Days with no slip, each week": what changed from the first week to
last week (or, when that is not up, the no-slip days kept), the finished weeks as one line, and every week newest first as a
row with its days as a strip. A tap opens the week's own page (app/weekly/[sun].tsx) with everything the old Weeks had. Checked
on the web (dark and light) and on an iPhone 17 Pro simulator, release build. Pictures: docs/weeks-redesign/g-ios-\*.png.

## Future you notes (#30, the owner, November 11, 2026)

On a good day the person leaves one short note, in their own voice or written, for the self who will face the next urge. In an
urge, SOS offers it as the page right after the first breath: one tap to hear it, never played by itself. The notes never leave
the phone.

**What the research supports** (a Sonnet research pass; nothing here is a trial of this exact feature, so it is measured, not
claimed):

- Notes made calm and used hot answer the hot-cold empathy gap: smokers who were not craving underrated what holding out would
  take once they were (Sayette and Loewenstein 2008). The hot self discounts calm advice more as the urge builds, so the note
  comes early, before the peak.
- Spoken to "you", a note borrows the calm of distanced self-talk (Kross 2014, replicated on EEG). Self-talk in sport: d = 0.48
  across 32 studies (Hatzigeorgiadis 2011).
- "What will the urge say, and what is your answer?" is an if-then plan (Gollwitzer and Sheeran 2006, d = 0.65; later bias-
  corrected estimates 0.15 to 0.35; alcohol g = 0.31).
- Picturing a specific good future lowers impulsive choice (episodic future thinking, g about 0.44 to 0.52); grim pictures do not.
  So the questions point at what is good.
- Letters to the future self: the original delinquency result did not replicate (2020, two preregistered studies); writing to a
  far self raised exercise once (Rutchick 2018). Weak, so the feature does not lean on it.
- Own voice: no study shows a recording of your own voice beats your own words written. So writing is an equal choice, and the
  web, which has no private place for a recording, writes.
- Identity nouns ("be a voter") are contested; the notes do not lean on them.

**The owner's answers (all four recommended):** the second page of the ride; invited after a win (the ridden-out page, a new level
or form), at most every couple of days while there is no note and then about once a week; up to five kept, the newest offered
first and then they take turns; one question at a time, in turn: "What does today feel like, free of it?", "What will the urge
say, and what is your answer?", "Who are you becoming?", each with a one-line example in the right tone.

**Built:**

- Core `future.ts`: the notes (newest first, at most `FUTURE_MAX` 5), which one SOS offers (`futurePick`: the newest until it has
  been offered once, then the one offered longest ago), when a win invites one (`futureAsk`: never in the hours after a slip,
  the same quiet as the tip), the questions, and "From you, 3 days ago". `ride.ts`: `RIDE_FUTURE` comes right after the breath
  when there is a note (faith's early page moves one later). Tests in `future.test.ts`.
- `app/future.tsx`: a page like the feedback page, the sun sky and the person's flame: the question at the top, the flame saying
  "The next time it gets hard, this is the first voice you hear. Yours.", Record low, "Write it instead" under it. Up to 45
  seconds; hear it back; nothing is kept until Keep it.
- SOS's page (`FutureMove`): "You left yourself a note", "From you, 3 days ago. Tap to hear it.", one big play button. A written
  note reads like Your words.
- The invitation (`future-invite.tsx`): one quiet row on the ridden-out page and in the level or form sheet, where the tip ask
  goes when there is none.
- My plan, Notes for hard moments: the written calm-day note as before, then the notes, each to hear or read and remove, and
  Leave a new note. The voice note from before becomes the first note, once.
- On the phone only: the list in AsyncStorage (`daybook.future.v1`), each recording a file beside the old voice note's. Never
  synced, never in the safe copy or an export. Delete everything removes them.
- Analytics: `future_kept` and `future_heard` (only `note`: voice or written), and `future` as an ask. On the privacy page.

**To measure:** how many leave a note after the invitation, how many play it in SOS, and whether rides that play it pass more
often than rides that do not.

Pictures: `docs/future-you/` (the page on the web, a written note in SOS on the web, a recorded note in SOS on an iPhone 17 Pro simulator, release build).

## Real love: ideas the owner is still weighing

From a quick look at the Real love page (November 15, 2026). The owner has not chosen any of these ("none just save the ideas ... i still
need to think about it"), so none is built. The page is labelled "Real love (beta)" in Settings meanwhile.

1. **Add a one-line reason under each video.** Right now it only says the artist. A line like "Watch how they look at each other. Nobody is performing."
   tells the person what to notice. This is the part that turns watching into remembering real love, so it would go first. The `LoveVideo` type already
   has a `note` field, so it is one line of words per video.
2. **Grow the list to about 8-10 videos, grouped in two sections.** The "People in love" and "Words that lift" headings are already built and only appear
   once both kinds exist. Two videos is a poster, not a feed.
3. **Add one question after each video, with no typing.** For example "What did you notice?" with 2-3 tap answers. It saves to the log and the person never
   sees it as homework. It is also how this page ties to the habit change. The biggest addition here; only if liked.
4. **Offer one video at the right moment.** After an urge is ridden out, or in the Sunday review, show "Remember what real love looks like" and open one
   video. Nobody finds a buried Settings row on a hard night. It keeps the page buried in Settings as wanted, with a second way in. The Sunday review and
   SOS work would need to agree to it.
5. **Handle videos that stop playing.** YouTube videos get taken down. Today a dead id shows an error inside the player. Add a quiet "This one is gone" line
   that skips to the next video, and hide a video whose still picture fails to load. Offline already shows a calm "No connection" message.
6. **FLAG: check the "Cry" picture before any store build.** Its YouTube still has the song's name written on it, "Cigarettes after S\*x", with the word
   partly starred out. The page is in Settings, not in the listing, but the store-text rule (no explicit words in anything the store might see) makes it worth
   a look. Fix: choose a different video, or hide the still picture for that one.

Not suggested: a "watch later" list. With about 10 videos it is clutter.
