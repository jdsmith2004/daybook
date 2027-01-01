# Launch: the App Store and the tip jar

Everything here works from a browser, on any computer: nothing is installed, so either of your computers (or a phone)
can publish. **You** means the owner (or Claude in Chrome, with the owner
watching). **Claude** means a Claude Code session on this repository.

**Never paste a password, key or token into a chat, a commit or a file in this repository.** Secrets go only into
GitHub's secret settings or into Expo. A project ID, an account name, the App Store app ID and the tip link are not
secrets, and can be sent to Claude in chat.

What it costs: the Apple Developer Program (already paid), the free Expo plan (15 iOS builds a month, and it never bills
for more: past that, builds wait for the next month), and free GitHub Actions and Codespaces hours for this public repository.

## 0. Decisions (in chat)

| Decision               | Suggested                                                                   | Why                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bundle ID              | `com.jdsmith2004.daybook` (set in `apps/mobile/app.json`)                   | It can never change once step 3 runs. Tell Claude before then if you want another.                                                                        |
| Name on the App Store  | Daybook: Master Yourself                                                    | The home screen still says Daybook. "Porn" stays out of the name, so it is not in anyone's purchase list.                                                 |
| Where it is offered    | The United States, then the UK, Canada, Australia and New Zealand (step 10) | The iPhone app shows the link out to pay on the web only on the US storefront (3.1.1(a)); everywhere else, Apple's in-app purchase alone.                 |
| Tip service            | Apple in-app purchase first, three Stripe links second                      | Kind $5, Generous $10, Amazing $20 (core `supporter.ts`); a tip of $5 or more makes a supporter. The statement says JEFFREY until Stripe accepts DAYBOOK. |
| Support email          | jeffreydsmith.cs@gmail.com (the owner's choice, October 19)                 | On the support, privacy and terms pages. A Daybook-only address can replace it later: change `SUPPORT_EMAIL` and the three pages.                         |
| Your developer account | Tell Claude: individual or organization                                     | An individual account shows your legal name as the seller on the App Store.                                                                               |

## 1. The tip page (done, October 19)

A Stripe Payment Link, "Tip for Daybook": the giver chooses the amount ($5 suggested), and the thank-you page says "Thank
you. Your tip keeps Daybook free and helps it reach the next person." It is in `SUPPORT_URL` in
`packages/core/src/support.ts`. Left to do in Stripe:

1. The **Action required** banner (identity or bank details): only you. Until it is cleared, payouts (and maybe payments)
   can be held.
2. Settings, Business details: set the website to `https://d3c9g6kent5bsr.cloudfront.net` and the public business name
   to **Daybook**. Then try the statement descriptor **DAYBOOK** again (it was refused while the website was a Ko-fi page);
   until then it says JEFFREY.
3. Settings, Branding: upload `apps/mobile/assets/images/icon.png` as the icon, with the accent color `#6247EA`.

## 2. Expo (you, about 10 minutes; done October 19 except the token)

The project is `daybook` under the Expo account `jeffspresso`, and its ID is in `apps/mobile/app.json`. Left to do: steps 3
and 4 below, with a token from the jeffspresso account (the secret saved earlier came from another account, so builds
would fail with it).

1. Sign up at expo.dev (the free plan).
2. Create a project named **daybook** (the name must match `slug` in app.json). Send Claude the **project ID** and your
   **account name**. Claude adds them to app.json.
3. Account settings, Access tokens: create a token named `github-store` and copy it.
4. On github.com/jdsmith2004/daybook: Settings, Secrets and variables, Actions, New repository secret. Name: `EXPO_TOKEN`.
   Value: the token. (This is what lets the App Store button build from any computer.)

## 3. Signing, once (you, about 15 minutes, in the browser; done October 19)

The first iPhone build needs your Apple sign-in once, to make the signing certificate. After this, no step needs it.

1. Wait until Claude says the project ID from step 2 is in `main`.
2. On github.com/jdsmith2004/daybook: Code, Codespaces, **Create codespace on main**. A terminal opens in the browser.
3. Run, one line at a time:

   ```sh
   npm ci
   cd apps/mobile
   npx eas-cli@24.10.0 login
   npx eas-cli@24.10.0 credentials -p ios
   ```

4. In the menus: choose the **production** profile, say yes to logging in to Apple (Apple ID, password, then the code on
   your phone), and set up everything needed to build (the distribution certificate and the provisioning profile). If it
   asks about push notifications, say no: Daybook's reminders are made on the phone.
5. Then, in the same menu: App Store Connect, manage your API key, set up your project to use an API key for EAS Submit,
   and let it make a new key. Expo keeps it; nothing goes in this repository.
6. If a question is unclear, copy it to Claude in chat (never a password). When done, delete the codespace (Codespaces
   list, the three dots, Delete).

## 4. The App Store record (you or Claude in Chrome, about 10 minutes; done October 19)

Made as "Daybook: Quit Without Shame", then "Daybook: Quit and Stay Free" (the owner, November 1, 2026), now "Daybook: Master Yourself" (the owner, November 2, 2026, from 1.3.1), free, United States first (more countries: step 10). Its Apple ID is `ascAppId` in `apps/mobile/eas.json`. Before
the first build, the Account Holder accepts the updated Apple Developer Program License Agreement in App Store Connect
(Apple refuses uploads until then).

1. appstoreconnect.apple.com, Apps, the plus button, **New App**:
   - Platform: iOS. Name: from step 0. Primary language: English (U.S.).
   - Bundle ID: `com.jdsmith2004.daybook` (it shows up after step 3). SKU: `daybook-ios`. User access: full.
2. App Information: copy the **Apple ID** (a number) and send it to Claude. Claude adds it to `apps/mobile/eas.json` as
   `ascAppId`, which lets the button send builds to TestFlight on its own.
3. Pricing and Availability: price **Free**; availability **United States**, plus the countries in step 10.

## 5. Build and test (you, from any computer or phone)

Before the build (Claude, on `main`): set the new version in `apps/mobile/app.json`, run `npm run icons -- --auto`
(docs/icon-calendar.md), and write the **What's new** entry for that exact version at the top of `WHATS_NEW` in
`packages/core/src/whats-new.ts`: the three changes a person updating would notice most (not setup, which they have
already done), each a short title and one plain line, shown to the owner first. A build with no entry shows nothing, so a
fix-only build can leave it out. The store's What's New box (step 6) says the same things in a sentence or two.

1. On github.com/jdsmith2004/daybook: Actions, **App Store**, Run workflow, on `main`.
2. It runs the checks, builds on Expo (the free queue can take a while), and sends the build to TestFlight. A green check
   means it is on its way. While it runs, the "Wait for the build" step prints the status every 30 seconds (the place in
   Expo's queue, then building), and the run's summary page lists each stage with its time and a link to the build on Expo.
3. In App Store Connect, TestFlight: when the build says Ready to test (about 15 minutes of processing), add yourself as a
   tester and install it with the TestFlight app. Walk it on your phone before anything goes to review.

## 6. The listing (Claude drafts, you or Claude in Chrome paste)

> **1.3.5 is next (listing ready November 15, 2026).** What changes from 1.3.4 in App Store Connect: the version number; What's New;
> the promotional text; one new line in the description (Friends); `accountability` in the Spanish (Mexico) keywords in place of
> `reset,days`; all eight screenshots in both slots (`ios69`, `ios63`; the Duo pair if used); two new paragraphs in the review notes
> (Friends, and how to see it); a second test account befriended with the review account; and the privacy label (Contact Info,
> Name; Usage Data, Product Interaction now linked; below). The name, subtitle, English keywords, URLs, age rating and the tips
> stay as they are. Every field and every picture was checked for porn, pornography, pornfree, NoFap, sex, nude, xxx, explicit,
> adult and erotic: none (the review notes say "adult" only where 1.3.4's did).

> **1.3.4 (listing ready November 14, 2026).** Apple turned down 1.3.3 on November 11, 2026 under Guideline 1.1 for
> the old subtitle ("Quit porn, live your potential") and `pornfree` in the keywords; the build itself was not the problem. Every
> field below is clean of the banned words (CLAUDE.md, the store listing rule), and so are the screenshots, checked by eye. The
> subtitle and keywords are the owner's pick of November 12, 2026 (option 1 in `docs/listing-update.md` in the daybook-shorts
> repository, which also has the Spanish (Mexico) locale). The name stays the same.
> Check every screenshot for the banned words before it goes in.

> **Submitted November 15, 2026: 1.3.4 (build 25, main dec56082), Waiting for Review.** Resubmitted on the same submission
> as 1.3.3 (it was Rejected with Unresolved Issues). Apple's full message for 1.3.3 (Resolution Center, November 11): Guideline
> 1.1, "the app's marketing includes terms or images that reference objectionable content", naming the **description, subtitle,
> What's New text and keywords**, "including, but not limited to"; reviewed on an iPad Air; marked Extended Review, with a
> warning that repeat submissions risk the developer account. The owner replied on November 11; Apple's answer was only
> "resubmit once adjusted".
>
> What changed in App Store Connect: the version number 1.3.3 to 1.3.4 and build 14 to 25; subtitle "Break a habit. Stay free."
> to "Quit a habit. Become free."; the keywords and What's New below; review notes (below); all seven screenshots in both slots
> (6.9-inch from `ios69`, 6.3-inch from `ios63`, which held older pictures) and the search results card; a new Spanish (Mexico)
> locale (subtitle, keywords, the English description and What's New, support URL and privacy policy URL; it uses the English
> pictures). **The Marketing URL is now empty in both locales**, because about.html names porn throughout and Apple said the
> list of fields was not complete; support.html, which is required, names it once and stays. **Age rating:** "Alcohol, Tobacco,
> or Drug Use or References" moved from None to Infrequent (the app has an alcohol mode); the rating stays 16+. Unchanged and
> read: name, description, promotional text (empty), copyright, header picture, app icon, the three tips (names and
> descriptions clean, already Approved), content rights, the privacy label. Release stays "automatically after approval",
> as it was set.
>
> The flag check: every field in both locales (name, subtitle, description, promotional text, What's New, keywords, URLs)
> searched for porn, nofap, sex, nude, xxx, explicit, adult, erotic and starred spellings: none. Every picture looked at:
> none. The review notes name "adult" only to say there is no adult content and to describe Apple's own adult-website filter.

- **Name:** Daybook: Master Yourself
- **Subtitle:** Quit a habit. Become free.
- **Category:** Health & Fitness. Second: Lifestyle.
- **Keywords:** `urges,surfing,sos,dopamine,detox,relapse,recovery,sobriety,streak,tracker,gambling,craving,clean`
  (no other app's name or trademark, by the store's rules)
- **Spanish (Mexico) locale** (the US storefront reads it too, for 100 more keyword letters): the same name and description,
  subtitle `Willpower for hard nights`, keywords `christian,lds,scripture,prayer,grace,purity,temptation,bible,accountability,breathe,resist,control` (98 letters; from 1.3.5,
  `accountability` for Friends in place of `reset,days`).
- **Promotional text:** New: Friends, in beta. Add a friend with a code and keep each other going. Free, with no ads and nothing
  sold. A slip is data, not a reset.
  **From 1.3.7 until December 31, 2026** (promotional text changes without a review, so put it back to the line above on
  January 1): `A gift until December 31: become a lifetime supporter for free. Sync, a safe copy of your log and your whole
pattern, yours for good. No payment, no catch.` (Nothing in it names a former price: Daybook Pattern is not on sale.)
- **1.3.8** (January 1, 2027; a TestFlight build first, not submitted): a brand new person's first week. The first open as one motion,
  their reasons feeding the flame in setup, a kinder first morning, one ending to the SOS practice, and Welcome back on the right
  day. No What's new page for it: nearly all of it is setup, which people updating have done. The 1.3.7 gift line now shows only
  while the gift can be claimed. The store's What's New text and the listing still need the owner before it is submitted.
- **What's New in This Version** (1.3.7, December 5, 2026):

  > A gift, for a limited time: become a lifetime supporter of Daybook for free. One tap on Today opens sync, a safe copy of
  > your log and your whole pattern, and they stay yours for good. No payment, no account needed, no catch.

  No date in the What's New or in the app build: the window's end is the sync server's setting (below), so it can move or
  end with no new build and no review (the owner, December 16, 2026). The promotional text may name a date, since it
  changes without a review; change it when the date changes.

  For 1.3.7 in App Store Connect: the version number, this What's New, the build, and the promotional text above. The privacy
  label does not change (one new count, `gift_claim`, is on the privacy page; it is product interaction, already Yes). Review
  notes: add "For a limited time, the supporter extras (normally opened by the tip in-app purchases) can be claimed for
  free with one tap on Today. Nothing is sold outside in-app purchase, and nothing is charged for the gift." Checked for porn,
  pornography, pornfree, NoFap, sex, nude, xxx, explicit, adult and erotic: none.

  **Submitted December 18, 2026:** 1.3.7 (build 28) is Waiting for Review in App Store Connect, with the new English (US) title, subtitle and keywords, the Spanish (Mexico) name and keywords, the 1.3.7 What's New in both locales, and the privacy label published (Device ID, Other Diagnostic Data and Product Interaction linked to the user, tracking No). Promotional text, screenshots and review notes were left as they were.

  **Also with 1.3.7: the new title, subtitle and keywords** (approved December 16, 2026; step 6b). Paste into the English (US)
  locale; they replace the Name, Subtitle and Keywords lines above.

  Name (27/30):

  ```
  Daybook: Quit Habit & Urges
  ```

  Subtitle (30/30):

  ```
  Private self control, no shame
  ```

  Keywords (97/100):

  ```
  relapse,recovery,craving,clean,sobriety,dopamine,detox,reboot,accountability,addiction,sos,streak
  ```

  **Spanish (Mexico) locale:** the keywords drop `control` (`self control` is now in the English subtitle). Its name follows the
  new name; its subtitle stays `Willpower for hard nights`. Keywords (90/100):

  ```
  christian,lds,scripture,prayer,grace,purity,temptation,bible,accountability,breathe,resist
  ```

- **Changing or ending the free gift** (no code change, no app build, works from the phone): in the GitHub app or on
  github.com, the repository's **Actions**, **Free gift**, **Run workflow** on `main`, and type the **last day** a claim is
  taken (`2027-01-15`, in Chicago time), or `off` to end it now. The run sets `PROMO_UNTIL` on the sync function
  (`daybook-sync`), waits for it, and prints what the server now answers. The app reads it each time it opens
  (`GET /sync/promo`), so the card, its date and the gift page follow within one app open; a gift already claimed stays for good
  whatever the date becomes. A Deploy keeps the value that is live (deploy.yml reads it back before Terraform runs); the first
  value is the end of December 31, 2026 (`promo_until` in infra/app/variables.tf). From a terminal, the same:

  ```sh
  gh workflow run promo.yml --ref main -f last_day=2026-12-31
  ```

  Then update the promotional text above if it names the day.

- **What's New** for 1.3.6 (December 4, 2026; main after f79859c0, the commit 1.3.5 was built from): December 4, 2026; main after f79859c0, the commit 1.3.5 was built from):

  > Today is calmer: fewer pop-ups, and the same order every day, hard day or not. Its lower half is redrawn, with who you are
  > becoming set in the light of your flame, a short line of your day, and one card for the whole evening.
  >
  > When a lesson's deed asks for words, there is a place to write them, saved straight into your journal. Every lesson asks
  > how long you have, and the lesson on where your phone sleeps has "I already do this".
  >
  > Listen plays a whole lesson, card to card, in the same calm voice.
  >
  > Also: coming back after a few days away is one light welcome and straight into today's lesson, and a winter look for the
  > icon.

  For 1.3.6 in App Store Connect: the version number, this What's New, the build, and **the privacy label**: the account key on
  events (since November 17, 2026; see the privacy label notes below) makes Identifiers, Device ID and Diagnostics, Other
  Diagnostic Data linked **Yes** before it goes to review (Product Interaction is already Yes; Tracking stays No). The name,
  subtitle, keywords, description, promotional text, screenshots and review notes stay as they were for 1.3.5. Checked for porn,
  pornography, pornfree, NoFap, sex, nude, xxx, explicit, adult and erotic: none.

- **What's New** for 1.3.5:

  > SOS breathes with you through a new living figure, with four patterns to pick from, and it puts the tools that help most
  > first. Self Talk is new, and Squeeze is rebuilt.
  >
  > Friends, in beta (Settings, Friends): add a friend with a code one of you sends, keep a streak of the days you both show up,
  > and send a spark that goes into their next lesson. Only your first name and your effort in Daybook are shared, and you
  > choose what.
  >
  > Opening Daybook is one smooth motion: your flame wakes and flies to Today, and there it blinks and hops when you tap it.
  >
  > Also: setup asks how long it usually lasts, and people who set up before ask it once, so Time given back shows for everyone who answers; reminders for every habit
  > you set up; and the website opens much faster.

- **What's New** for 1.3.4 (as submitted; 1.3.3 never went live, so it covered both):

  > Lessons are now stories, with pictures on the first lessons and a Short or a Long way through each one. Finishing a lesson
  > or a check-in is a calmer moment, and a new flame form, badge or level gets a celebration of its own.
  >
  > Setup takes about two minutes and ends with a short tour of Today. Mornings ask how last night went and who tonight is
  > for, and Good night puts the phone to bed in one page.
  >
  > Your journal is its own tab now, with Insights: tap the chart at the top to see the days you wrote and the feelings you
  > name most. Charts and numbers come alive as they appear, and Daybook answers your touch with light haptics (you can turn
  > them off in Settings).
  >
  > Also: the crisis line for your own country, tips in your own currency, fewer and more private reminders, and safer sync
  > on a weak signal.

- **Description:**

  > Daybook is a private, honest companion for quitting a habit for good, whether it is something you watch, drink, bet
  > on or do. Log urges and slips in a few taps, learn your pattern, and keep going after a hard day. A slip is data, not a reset: what you build stays yours.
  >
  > What is inside
  > • SOS: one guided ride that keeps going until the urge passes, with the reason behind every move.
  > • Rekindle: after a slip, name the feeling underneath it, see what it really gave you, and make one plan for next time.
  > • Your pattern: the hours and moments that are hardest for you, from your own log.
  > • Lessons built on good research, written plainly.
  > • Your own plan: why you are doing this, and what you will do when an urge comes.
  > • An evening check-in and wind-down, and a weekly review.
  > • Friends (beta): add a friend with a code, share only your effort, and keep each other going.
  > • Graduation: a permanent award at 90 days with no slip.
  >
  > Private by design
  > • No ads. Nothing is sold. Anonymous counts only.
  > • Your log stays on your phone. A free account is optional: sign in with Apple or an email, and it opens every
  > lesson. Delete my account removes everything.
  > • Face ID lock, and a plain name and icon on your home screen.
  >
  > Free, and you can become a supporter
  > Daybook is free, and everything for hard moments (SOS, logging, Rekindle, your plan, Today) is free for everyone.
  > A one-time tip of $5 or more makes you a supporter, which opens:
  > • Sync and a safe copy: your log the same on your phone and the web, kept safe if a phone is lost.
  > • Your whole pattern: when it happens, what sets it off, and what helps you most.
  > Tips are one-time in-app purchases (Kind $5, Generous $10, Amazing $20), with no subscription.
  >
  > Daybook is not medical care. If you are in crisis in the US, call or text 988.

- **Privacy Policy URL:** https://d3c9g6kent5bsr.cloudfront.net/privacy.html
- **Support URL:** https://d3c9g6kent5bsr.cloudfront.net/support.html
- **Marketing URL:** left empty since 1.3.4 (about.html names porn throughout; see the note at the top of this section).
- **Copyright:** 2026 Jeff Smith
- The three public pages (support, privacy, terms) are plain HTML in `apps/mobile/public`, published with every deploy
  (and on GitHub Pages under /daybook/). The app links to them from More (Help and support) and the privacy sheet.
- **Screenshots:** the eight in `store-assets/ios69/` (1290 × 2796, iPhone 6.9-inch), in order, made by `npm run shots:ios`
  then `npm run shots` (README, "Store screenshots"). If App Store Connect asks for the 6.1-inch or 6.3-inch slot, use the same
  eight from `store-assets/ios63/` (1206 × 2622) there. From 1.3.5: Today, SOS (the new breathing), a lesson card, Friends,
  Pattern, the morning plan, a slip, privacy. Download them from GitHub on whichever computer you are using.
- **iPhone Duo** (optional until April 2027, and only then for builds on the iOS 27.1 SDK or later): the same eight in
  `store-assets/duo-outer/` (1398 × 2034) and `store-assets/duo-inner/` (2007 × 2853). Sending them puts a badge on the listing
  saying the app is optimized for iPhone Duo, and the pictures show the iPhone screen, not a real Duo capture, since that takes
  Xcode 27.1.
- **Header and search results** (new in App Store Connect for iOS 27; optional, and reviewed like the rest): the header
  is `store-assets/ios-header/01-header.png` (3840 × 1646, 21:9) and the search card `store-assets/ios-search/01-search.png`
  (3840 × 2560, 3:2), on the version page's Header and Search Results tab. Apple asks that these suit a 4+ rating even
  when the app is rated higher, so they never name what Daybook is for; without them, search shows the screenshots.
- **Age rating:** answer the questions as they are: no nudity or sexual content; mature themes (porn is named and talked
  about plainly); medical or treatment information: infrequent (lessons on changing a habit, not treatment); no user
  chat, no web browsing, no gambling. Apple rated it 16+, so the terms and the privacy policy say Daybook is for anyone 16 or
  older. If the rating ever changes, tell Claude so the pages change with it; at 18+, teenagers could not get it.
- **Regulated medical device** (App Information, "Declare Regulated Medical Device"; required for the US, UK and EU):
  **No**. Daybook is a self-help habit tool, not a medical device, and the listing and terms say it is not medical care.
- **App Privacy** (what Apple shows as the privacy label). Data is collected only for people who make an account or
  leave a tip, only to make the app work, linked to that account, and never used to track:
  - Contact info: email address (the one typed in, or the one Sign in with Apple gives, which can be a Hide My Email
    address).
  - Health and fitness: health (the log of urges and slips is health data a person gives).
  - Sensitive info: religious beliefs (setup asks how much faith matters, and that answer syncs).
  - User content: other user content (the log, notes, plans).
  - Identifiers: user ID (the account ID, and Apple's ID for the person when they sign in with Apple).
  - Purchases: purchase history (the supporter record: a tip's amount, date, where it came from, and Apple's or Stripe's
    reference, kept under the account so the tip opens sync).
  - Usage data: product interaction (the anonymous counts, core `pulse.ts`): **not linked** to the person, used for
    analytics only, **not** used for tracking. Since November 4, 2026 every count is sent without asking (the owner),
    with no device ID, and More turns all of it off. So it is collected from everyone who has not turned it off: do not mark it optional. Add this before a
    build with `EXPO_PUBLIC_PULSE_URL` goes to review. The counts also cover each kind of
    reminder (arrived, opened from it, what it was for done that day), how SOS ended, tools and lessons opened and
    finished, the tabs, and the tip and account asks (shown, opened, an account made). Still product interaction, still
    not linked: no new category. A tip itself is never counted, so Purchases stays only the supporter record above.
  - User content: other user content also covers feedback (optional, not linked unless the person types an address;
    used for app functionality).
  - **What Daybook learns (the owner, November 9, 2026; core `events.ts`, privacy page "What Daybook learns").** Sent from
    everyone who has not turned it off in More, so nothing is "optional". Apple asks "linked to the user?" once for each data
    type, not for each purpose: a type already linked because accounts keep it stays linked, and only gains Analytics. Make
    these exact answers in App Store Connect, App Privacy, Edit, before the build with `EXPO_PUBLIC_EVENTS_URL` goes to review:
    - Identifiers, **Device ID** (new): purposes Analytics; linked to the user: **No**; tracking: **No**. (The random install
      id. Leave User ID as it is.)
    - Usage Data, **Product Interaction** (already there): purposes Analytics; linked: **No**; tracking: **No**. (Screens, setup,
      lessons, tools, charts, reminders, the asks; since November 12, 2026 also the hour a reminder came, which wording of a
      tested line was shown (`ab`), and a comeback after a slip: the same type, so the label needs no new answer.)
    - Diagnostics, **Other Diagnostic Data** (new): purposes Analytics; linked: **No**; tracking: **No**. (Which part had an error.)
    - Health and Fitness, **Health** (already there for accounts): add the purpose **Analytics**; linked stays **Yes**; tracking
      **No**. (Urges, slips, their strength and triggers, the check-in's numbers, the five questions, and since November 11, 2026
      the monthly "How free of this do you see yourself?" number with urges ridden out and slips in the last 30 days as counts,
      and since November 12, 2026 whether a slip came within the hour after a reminder (the reminder's kind and hour): the same
      Health type, so the label needs no new answer.)
    - Sensitive Info (already there for accounts): add **Analytics**; linked stays **Yes**; tracking **No**. (Faith, the habit.)
    - Purchases, **Purchase History** (already there): add **Analytics**; linked stays **Yes**; tracking **No**.
    - Then Publish. Nothing here is Apple Health data, and the label says nothing about HealthKit.
    - **Since November 17, 2026 (the account key, core `events.ts`):** a signed-in person's events carry a key made from their
      account, so before the next build goes to review change these to linked: Identifiers, **Device ID**: linked **Yes**;
      Usage Data, **Product Interaction**: linked **Yes** (already Yes since Friends); Diagnostics, **Other Diagnostic Data**:
      linked **Yes**. Tracking stays **No** everywhere: nothing leaves Daybook or is joined with other companies' data.
  - **Friends (beta), from 1.3.5** (core `friends.ts`, privacy page "Friends (beta)"). Friends needs an account, and what it keeps
    is kept under that account and shown to the friends the person added, so it is linked. Make these answers in App Store
    Connect, App Privacy, Edit, before 1.3.5 goes to review:
    - Contact Info, **Name** (new): purposes App Functionality; linked: **Yes**; tracking: **No**. (The first name a person gives
      for friends.)
    - Usage Data, **Product Interaction** (already there for Analytics, not linked): add the purpose **App Functionality** and set
      linked to **Yes**; tracking **No**. (The card's counts: lessons done, check-ins, days in Daybook, urges ridden out, the flame's
      level, and which days of the last two weeks Daybook was opened, kept under the account for the together streak. Apple asks
      "linked" once per type, so the whole type now says linked; the anonymous events stay as they are.)
    - User Content, **Other User Content** (already there): no new answer. (Friendships, how a person hears about each friend, the
      last spark, and a report's reason.)
    - Identifiers, **Device ID**: no new answer. The push token for friend notes is the address a note goes to, not an identifier
      collected for a purpose Apple lists; if the form asks, it is App Functionality, linked **Yes**, tracking **No**.
    - New events (`friend_added`, `friend_cheer`, `friend_spark_used`, `friend_hear`): Product Interaction, already on the label.
  - Tracking: **no**. Data used to track you: **none**.
  - Apple Health (November 9, 2026): **no change to the label.** Daybook reads only sleep, read only, and the nights stay on
    the phone, outside the log: never synced, backed up, counted or sent. Apple's label lists only data that leaves the
    device. The App ID needs the HealthKit capability (EAS turns it on from the entitlement on the next build; if the
    build says it is missing, tick HealthKit for `com.jdsmith2004.daybook` under Identifiers in the developer account).
- **Notes for App Review** (for 1.3.5: 1.3.4's notes as submitted on November 15, 2026, with the two Friends paragraphs added after
  "Journal Insights"):

  > Daybook is a private companion for changing a habit. A person logs urges and slips honestly, uses short guided tools to ride out an urge (SOS), learns their own pattern, and reads one short lesson a day. It has no explicit or adult content of any kind: no such images, media, links or descriptions, no web browsing, no user chat, and nothing in it can be used to make or find such content.
  >
  > Since the last review (Guideline 1.1): every reference to objectionable content is gone from the store listing. The subtitle, keywords, description, What's New and every screenshot speak only of quitting a habit.
  >
  > No account is needed: SOS, logging, Rekindle (after a slip), the plan and Today never ask for one. An optional free account (email, or Sign in with Apple) opens the lessons after the first eight; the demo account below reaches them, or a free account can be made in the app. Accounts can be deleted in the app: More, Settings, Sync, Delete my account (an account made with Apple asks Apple once more and revokes its token).
  >
  > Screen Time (new, an optional beta): in More, Settings, Screen Time, a person can choose to use Apple's Screen Time on their own iPhone (Family Controls, individual authorization). They pick their own apps, and can turn on Apple's own adult-website filter, and set a wait before those open, so that in a hard moment they meet a pause instead of the app. Only the person sets it up, for themselves; iOS asks their permission first, and it can be turned off at any time. Daybook never sees which apps were chosen or how the phone is used: the choice stays inside Apple's Screen Time.
  >
  > Tips: three non-consumable in-app purchases (daybook.tip.kind $5, daybook.tip.generous $10, daybook.tip.amazing $20). Any of them makes the person a supporter, which opens sync and a safe copy, and the full pattern page. Restore is on the tip sheet ("I already tipped" on the sync card does the same). To try it: sign in with the demo account below, open More, Support Daybook (or Settings, Sync), and buy any tip with the sandbox account; sync then turns on. On the United States storefront only, a second link under the in-app tips opens the same three tips on our web page (Stripe), as guideline 3.1.1(a) allows there. On every other storefront the app reads the storefront from StoreKit and shows the in-app tips alone.
  >
  > Apple Health: a person can let Daybook read sleep (read only, sleep only) from More, Apple Health. It fills the check-in's sleep question; the nights stay on the device and are never sent, synced or backed up.
  >
  > Journal Insights (new): open the journal and tap the chart at the top.
  >
  > Friends (new in 1.3.5, a beta; Settings, the gear at the top of Today, then Friends; it needs a free account): a person can add a few friends to keep each other going. Two people connect only by a short code one of them sends the other; there is no search, no contact upload and no list of who uses Daybook. Only a first name, a few numbers (lessons done, check-ins, days in Daybook, the flame's level) and a fixed spark pass between them: there is no chat and no free text beyond the first name, and that name is checked on the phone and on the server, which refuse links, email addresses, phone numbers and crude words. Each friend's page has Remove and Block or report; a block also stops that person from using the code again, and a report sends us the reason and the name they shared. Removing, blocking or deleting the account ends the friendship on both sides. A slip, an SOS, the journal and notes are never shared.
  >
  > To see Friends: sign in with the demo account below and open Settings, Friends. It is already friends with a second test account (Riley), so the friend's flame, the together streak, the spark and Remove, Block or report all show. Add a friend makes a code; entering a code works the same way from the other side.
  >
  > Bringing a Mithras journal (new): Mithras is our other app, from the same developer. From More, Save a copy, Bring a Mithras journal, a person signs in to their own Mithras account to copy their own journal and streak onto the phone once; no Mithras sign-in is kept. Without a Mithras account the page stops at the sign-in.
  >
  > The app has no ads. Reminders are local notifications made on the device, with plain words that do not say what the app is for. Support: https://d3c9g6kent5bsr.cloudfront.net/support.html

- **Second test account, for Friends (from 1.3.5):** in the TestFlight app on another phone, or on the web app, make a second
  test account (a new email you control; never put its password in a chat, a commit or this repository), open Settings, Friends,
  give the first name **Riley**, and add the review account by its code (on the review account: Settings, Friends, Add a friend).
  Do one lesson on Riley so the review account sees numbers. Review never signs in to Riley; only the friendship is needed.
- **Sign-in for App Review:** make a test account in the TestFlight app first (More, then Sync between devices), with a
  new email address you control, and type its email and password into App Review Information yourself. Never put that
  password in a chat, a commit or this repository. Make it new (after October 24, 2026) and do not tip with it: then
  sync shows as locked and the reviewer can buy a tip with their sandbox account and watch it open. An older account is
  grandfathered into sync and hides the tip flow.
- **In-app purchases** (Monetization, In-App Purchases): the three tips, each Non-Consumable, Family Sharing off, United
  States only, with the review screenshot `docs/shots/tip-review.png` and the review note from docs/plan.md ("The
  iPhone build and review"). A first in-app purchase can only be reviewed with an app version: tick all three in the
  version page's **In-App Purchases** section before submitting. They need the Paid Apps Agreement to be active
  (Business: agreement, bank and tax all done).

## 6b. Store page rework (drafted December 5, 2026; title, subtitle and keywords approved December 16, 2026; NOT live, nothing in App Store Connect changed)

Why: about 0 downloads in a week. With no ratings and no porn words, the page barely ranks in search, and it has to convert the few who land. This is a draft for the owner's yes. Every word below is clean of porn, pornography, pornfree, NoFap and sex.

### What the competitors' listings use (App Store, US, read December 5, 2026)

| App                                  | Title                            | Subtitle                                                             | Ratings |
| ------------------------------------ | -------------------------------- | -------------------------------------------------------------------- | ------- |
| Brainbuddy                           | Brainbuddy: Quit PMO             | Site Blocker Addiction Tracker                                       | 26,092  |
| Fortify                              | Fortify - Find Freedom           | Overcome Sexual Compulsivity                                         | 3,211   |
| Relay                                | Relay: Quit Lust & Addiction     | #1 Trusted by Therapists (also shows "Stay safe from adult content") | 3,595   |
| Unchaind (not asked for, same space) | Unchaind: Overcome Lust          | n/a                                                                  | 53,455  |
| Quittr                               | not found by name in a US search | n/a                                                                  | n/a     |

The hidden keyword field cannot be read from outside. What the visible fields show: **quit, addiction, recovery, tracker, blocker, freedom, lust, therapist, accountability**. They name PMO, lust and sexual words in the title and survive, but Daybook was rejected once under Guideline 1.1 with an Extended Review warning, so Daybook stays clean; that is the rule here, not what others get away with.

### Apple's guidelines on "lust" and "addiction"

Neither word is named in the App Review Guidelines (read December 5, 2026). The rules that decide it: **1.1** (offensive or upsetting content), **1.1.4** (overtly sexual material), **2.3.7** (keywords must describe the app accurately; no trademarks, other apps' names, pricing or irrelevant phrases; Apple may change keywords at any time) and **2.3.8** (metadata appropriate for all audiences, as if 4+). So:

- **"lust": do not use.** It is the word Apple's reviewer reads as sexual metadata (2.3.8), and it is what 1.3.3 was flagged near. Other apps use it; the risk is Daybook's alone.
- **"addiction": use only in the hidden keyword field, never in the title or subtitle.** It is a health term and common in titles (Relay, Brainbuddy's subtitle), but it is the one word in the draft I am less than sure of. If the owner wants zero risk, swap it for `dependence`.

### 1. Title, subtitle, keywords

- **Title (27/30):** `Daybook: Quit Habit & Urges`
  It was `Daybook: Master Yourself`, which holds no word anyone searches. "Quit habit" and "urges" are the two phrases in the listing's own words; they rank for the title, the heaviest field.
- **Subtitle (30/30):** `Private self control, no shame`
  Replaces `Quit a habit. Become free.` (that line moves into the description's first line, if it is not there already). It carries "private", "self control" and the no-shame promise, which is what the page converts on.
- **Keywords (97/100):** `relapse,recovery,craving,clean,sobriety,dopamine,detox,reboot,accountability,addiction,sos,streak`
  - No word repeats the title or subtitle (daybook, quit, habit, urges, private, self, control, no, shame): checked.
  - Dropped from the old field because the title now holds them or they were weak: `urges`, `surfing`, `tracker`, `gambling`. `gambling` goes because it points at the wrong people; put it back if the owner wants that reach.
  - `reboot` and `dopamine,detox` are words people search for this change; none is explicit.
  - Apple matches singular and plural, so `craving` covers cravings. Do not add spaces or other apps' names.
- **Spanish (Mexico) locale:** keep `Willpower for hard nights` and its keywords, less `control` (`self control` is now in the English subtitle). It is the US storefront's second keyword field. `accountability` is still in both keyword fields.
- **Not changed:** category, description, URLs, age rating, review notes. The first line of the description should lead with the same promise (private, no shame); that wording is for the owner to approve when the description is next touched.
- Checked for porn, pornography, pornfree, NoFap, sex, nude, xxx, explicit, adult, erotic, lust: none.
- **Cost of changing the title and subtitle:** they only change with a new version (1.3.7), so they ride the same review. A title change resets nothing on ratings. Keep the Marketing URL empty.

### 2. Promotional text for the gift (ready, NOT live)

Changes without a review. Put it live only after 1.3.7 is in the store and the Claim card is in the app; before that, 1.3.6 users would be told about something they cannot see.

- **Gift line (155/170):** `A gift until December 31: become a lifetime supporter for free. Sync, a safe copy of your log and your whole pattern, yours for good. No payment, no catch.`
  Names no former price (Daybook Pattern has never been on sale). Same line as the 1.3.7 entry in step 6.
- **From January 1, 2027, line (127/170):** `New: Friends, in beta. Add a friend with a code. Free, no ads, nothing sold. A slip is data, not a reset.`
  Put it back on January 1.

### 3. The first three screenshots

All three are the flame, big, at one scale across the set so the strip reads as one growing thing (CLAUDE.md: the flame is never a thumbnail). One plain headline each, in the top third, no caption under it, night colors, no device frame clutter. No screenshot shows a log, a count, a word from the banned list or any real person.

1. **Headline: `Hard night? Start here.`** The SOS screen with the flame small and steady, breathing; the one tap that starts it. Promise: help in the first tap, no account.
2. **Headline: `A slip is data, not the end.`** The same flame after a hard day, dimmer but still lit, with the comeback line under it. This is the no-shame screen and the one that sets Daybook apart from apps that wipe a streak to zero.
3. **Headline: `Stays on your phone.`** The flame at its biggest next to a calm Today, with one small line: "No account needed. Your log never leaves your phone unless you choose." That is true: the log stays on the device until the person makes an account, and the app never sends words, journal or notes (privacy page). It speaks to the leak of other apps' users' records without naming any app, and without a promise Daybook cannot keep (it does not say "no data", because the stat events and account sync exist).

Notes: the first slide is what shows in search results, so slide 1 carries the strongest promise. Slides 4 on stay as they are (lessons, friends, flame forms). Every picture is checked by eye for the banned words before upload, and the pictures go in both the 6.9 and 6.3 slots (`ios69`, `ios63`).

### Approved, and what still waits

**December 16, 2026:** asked "Use the new store title, subtitle and keywords with 1.3.7?", the owner answered "Yes, use them". Approved: title `Daybook: Quit Habit & Urges`, subtitle `Private self control, no shame`, and the keyword field as drafted, with `addiction` kept. The paste-ready fields are in the 1.3.7 checklist in step 6. The Spanish (Mexico) keywords drop `control`. That question did not cover the three screenshot headlines, so they still wait. Nothing has been changed in App Store Connect.

## 7. Submit for review (you, or Claude in Chrome with you watching, about 20 minutes)

Do this only after the TestFlight walk on your phone (step 5) looks right. Claude in Chrome may fill in and press
**Add for Review** and **Submit for Review** when you say so in that chat; it still never types a password, a 2-factor
code, bank or tax details, and never accepts an agreement or anything that costs money.

Paste this into Claude in Chrome, signed in to App Store Connect:

```
Daybook: update the App Store listing and submit the new iPhone build (tips and Sign in with Apple)
for App Review. Everything to paste is in github.com/jdsmith2004/daybook/blob/main/docs/launch.md,
step 6. Rules: never type a password, a 2-factor code, bank, tax or identity details; never accept
an agreement or terms; never change prices beyond what step 6 says; stop and ask me if anything
costs money or is unclear. Tell me what you did at each step and anything that did not match.

1. Business (Agreements, Tax, and Banking): tell me the status of the Paid Apps agreement, bank
   account and tax forms. If any is not Active, STOP and show me; tips cannot be reviewed without it.
2. Apps → Daybook: Master Yourself → TestFlight: tell me the newest build (version and build
   number) and its status. It must say Ready to Submit / Testing, and be the one I tested.
3. Monetization → In-App Purchases: check the three tips exist exactly as in step 6 ("In-app
   purchases": daybook.tip.kind, daybook.tip.generous, daybook.tip.amazing; Non-Consumable; $5, $10,
   $20; Family Sharing off). Set each one's availability to the same countries as the app (step 10 of
   launch.md). For each, tell me its status and whether it has a
   review screenshot and review note. Create any that are missing, but STOP before saving a price.
   I upload docs/shots/tip-review.png myself if one is missing.
4. Version 1.1.0 is live, so the update is a new version: the + next to iOS App, numbered exactly as the new
   build's version (1.2.0, from apps/mobile/app.json). If the newest build is still 1.1.0, STOP: the
   new build has not reached TestFlight yet.
5. Fill in from step 6: promotional text, description, keywords, support URL, marketing URL,
   copyright, and What's New (only if the box is there). Screenshots: leave the ones there unless a
   size is missing; tell me what Media Manager shows.
6. Build: choose the build from step 2.
7. In-App Purchases and Subscriptions section on that version page: add all three tips.
8. App Information: name and subtitle from step 6; category Health & Fitness, second Lifestyle;
   content rights: no third-party content; age rating answers as in step 6. Regulated medical
   device: No.
9. App Privacy: check the privacy policy URL, then make the data types match step 6 exactly,
   including the two that are new: Purchases → Purchase History, and the Apple ID under User ID
   (each: app functionality, linked to the user, not used for tracking). Publish it.
10. Pricing and Availability: Free, in the countries in step 10 of launch.md. Tell me if it is anything else.
11. App Review Information: notes from step 6 (replace the old notes). Contact: my name and email
    (ask me for the phone number and let me type it). Sign-in required: yes, and STOP so I type the
    demo account myself.
12. Version release: "Manually release this version".
13. Show me the whole page, then wait for me to say "submit". Then Add for Review → Submit for
    Review. Tell me the status it shows, for the version and for each in-app purchase.
```

Review usually takes one to three days. If Apple asks a question or rejects it, paste their message to Claude Code: the
reply, or the fix and a new build (step 5), goes from there. When it is approved, press **Release this version**.

## 7b. Daybook Pattern (you, or Claude in Chrome with you watching, about 40 minutes)

The one paid product beyond the tips (the owner, October 30, 2026; the decisions are in docs/plan.md). Monthly $3 (Apple only), or
lifetime, which is simply a tip of $10 or more: $10, or $30 to give more. A $5 tip stays as the quiet way in, and opens sync and
the safe copy. The code is in the app and turned off: until `PATTERN_FROM` is set in `packages/core/src/supporter.ts`, a tip opens
what it always did and nobody sees the product. Turn it on only after every step here, in this order.

**1. App Store Connect: the subscription, the one new product. Done October 30, 2026 (group 22530041, product 6829022289), waiting for an app version.** Apps, Daybook, Monetization, Subscriptions. The group shows as "Daybook" in the person's subscription list, not the full app name, so it says nothing about what Daybook is for.

- Create a subscription group. Reference name: `Daybook Pattern`. Under the group's App Store Localization, English (U.S.),
  display name `Daybook Pattern`.
- In the group, +, with these exact values:

  | Reference name  | Product ID                | Duration | Price | Display name    | Description                                            |
  | --------------- | ------------------------- | -------- | ----- | --------------- | ------------------------------------------------------ |
  | Pattern monthly | `daybook.pattern.monthly` | 1 month  | $3.00 | Daybook Pattern | Your whole pattern and a read of each month. Sync too. |

- Availability: the same countries as the app (step 10). Family Sharing off. No introductory offer.
- Review screenshot: the Daybook Pattern sheet on an iPhone (`docs/shots/pattern-review.png`). Review note: "Daybook is free
  and all care stays free. Daybook Pattern opens the deeper pages of the person's own pattern, a monthly read of what changed,
  and sync. To see it, use the demo account, log a few urges with a time, open Pattern, and tap See Daybook Pattern. Restore
  and Manage or cancel are on the same sheet."

**2. App Store Connect: the two tips that become lifetime.** Monetization, In-App Purchases. These are the live products, so nothing
new is made, and everyone who already bought one keeps it.

| Product ID             | Price                     | New display name      | New description                                               |
| ---------------------- | ------------------------- | --------------------- | ------------------------------------------------------------- |
| `daybook.tip.generous` | stays $10.00              | Daybook Lifetime      | Your whole pattern and a read of each month, for good.        |
| `daybook.tip.amazing`  | **$20.00 becomes $30.00** | Daybook Lifetime Plus | The same as Daybook Lifetime, with more to help Daybook grow. |

Change the price on the turn-on day: a change of price needs no review, but it takes effect for the app already out, where the
amazing tip still says the old words. The new names go to review with the next version (step 7), and Apple's pay sheet shows them.
`daybook.tip.kind` stays as it is. The word "donate" stays off all of it: Daybook is not a charity, and Apple keeps donations to
registered nonprofits. No name carries a word about what Daybook is for, because they show in the person's purchase list.

**3. The terms link Apple requires for a subscription.** On the version page, in the description's last line, add:
`Terms of use: https://d3c9g6kent5bsr.cloudfront.net/terms.html`. The privacy policy URL is already set. The sheet in the app
has both links, and says the price, the length and how it renews (Guideline 3.1.2).

**4. Stripe: a $30 link for the web.** Payment Links, New: a new product "Daybook Lifetime Plus", $30, one-time, USD, quantity not
adjustable, no address. Under **After payment**, "Don't show confirmation page", and enter exactly
`https://d3c9g6kent5bsr.cloudfront.net/tipped.html?session_id={CHECKOUT_SESSION_ID}`. Send Claude the link (it is public); it goes in
`TIP_LINKS.amazing`. The $5 and $10 links stay. Leave the old $20 link on, for app versions already out: any web payment of $10 or
more counts as lifetime. No monthly on the web for now (the owner, October 30, 2026): a web subscription would need a cancel page, a
wider Stripe key and a server check on renewals. The Stripe key stays as it is (Checkout Sessions: Read).

**5. What the statement says.** Apple's charge reads APPLE.COM/BILL. Stripe's reads JEFFREY until Stripe accepts DAYBOOK:
Settings, Business, Public details, Statement descriptor, try `DAYBOOK` again. Either way, no word about what Daybook is for.

**6. Claude turns it on, in one change,** once the link is sent (the subscription stays at Prepare for Submission, with Add for Review on, until it goes in with a version):

- Sets `TIP_LINKS.amazing`, and `PATTERN_FROM` to the moment of that change. It is never moved afterward, because a tip from
  before it keeps the whole pattern for good.
- Removes the old tip sheet from `app/tip.tsx` (`TipSheet`), since `PatternSheet` holds the tips from then on.
- Runs `npm run shots`-style pictures of the sheet for `docs/shots/pattern-review.png`.
- Changes the words that say a tip opens the pattern, on `about.html` (including "no subscription"), `support.html`,
  `terms.html`, `privacy.html` and `llms.txt`; the tip's words in the app change by themselves with `PATTERN_FROM`.
- Changes the listing (section 6): "$10 once opens your whole pattern (when it happens, what sets it off, what helps you most), a
  monthly read of what changed, and sync, for good. Or $3 a month. A $5 tip opens sync and a safe copy." "with no subscription"
  goes. Apple requires this text to be true on the day.
- Adds to App Privacy nothing new: Purchases, purchase history is already declared, and the Daybook Pattern record is the same kind.

**7. Submit.** On the version page, In-App Purchases and Subscriptions, select the subscription and the two renamed tips. A first
subscription goes to review with an app version.

**8. Test before the world sees it** (TestFlight, with the sandbox tester from docs/plan.md, "Payments"):

- [ ] Monthly: buy, the deep pages open, sync opens on a signed-in account (the server takes the Apple transaction).
- [ ] Sandbox renews a month in five minutes: leave it through two renewals, the record's end moves on, nothing asks again.
- [ ] Cancel from Manage or cancel: after the last renewal and the three grace days, the pages go back to the tip rules; the log,
      the points, the level and the finished month reads stay; sync says plainly it has stopped saving.
- [ ] Lifetime $10: buy, delete the app, install it, Restore. It comes back.
- [ ] A $5 tip, then lifetime on the same Apple Account: everything opens, and stays open after a restore.
- [ ] A tip from before `PATTERN_FROM`, restored on a new phone, still opens the whole pattern.
- [ ] Web: the $10 link in a test purchase, back through tipped.html, signed in and signed out.

The local StoreKit file (`apps/mobile/storekit/Daybook.storekit`) lets Xcode run all of the buying and lapsing on a simulator with
no App Store Connect, but those purchases are not signed by Apple, so the server refuses them, on purpose.

**What it costs to run:** nothing new. No webhook, no new AWS. Apple keeps 15% (Small Business Program), Stripe 2.9% + 30¢.

## 8. Google Play (Android)

The same app, built and sent by its own button: Actions, **Google Play**, Run workflow (`.github/workflows/play.yml`). It
builds on Expo, then sends the build to Google Play as a **draft on the internal testing track**; nothing reaches the
public until you roll it out in the Play Console. The package name is `com.jdsmith2004.daybook` (in `apps/mobile/app.json`),
the same as on iPhone, and like the bundle ID it can never change once the first build is uploaded.

**Build on this Mac.** Cloud Android builds ran out of memory twice on December 4, 2026, so build locally with
`scripts/android-local.sh` (it writes `~/daybook-android.aab`; give a path to put it elsewhere). It uses none of the 15
EAS builds, though it does take the next versionCode from Expo. It needs `brew install openjdk@17`, the Android SDK in
`/opt/homebrew/share/android-commandlinetools` and `npx eas-cli login` once. It trusts the certificates in the Mac's
keychain, retries downloads the network refuses (403 or timeout) where Gradle stopped, and deletes the signing key when it
ends. If the log stops moving for five minutes with Java idle, stop it and run it again. Then upload the `.aab` by hand:
Play Console, Testing, Internal testing, Create new release.

**Rules that change: check them before relying on them.** Two of Google's rules shape this plan, and both have changed
before. Read the current wording first:

- New **personal** developer accounts must run a **closed test** before they can publish to everyone: when this was
  written, at least 12 testers opted in for 14 days in a row. Organization accounts are exempt.
  [Google's help page](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).
- Google's API cannot create an app's first release, so **the first build is uploaded by hand** in the Play Console;
  after that the button sends builds itself. [Expo's Android submit docs](https://docs.expo.dev/submit/android/).

**No tip link on Android.** Google Play asks that tips to a developer go through its own billing, so the Android app shows
no tip link anywhere (Today, More, setup, graduation); iPhone and the web keep it. If tips on Android are wanted later,
they would be Play in-app products, and that is a separate piece of work.

1. **The developer account (only you).** play.google.com/console: sign up. It costs **$25, once**, and Google checks your
   identity (and asks for a phone and maybe a document). Choose **personal** unless you have a registered business.
   Claude in Chrome never pays or types identity details.
2. **The app.** In the Play Console: Create app. Name: Daybook: Master Yourself. Default language: English (United
   States). App, Free. Accept the declarations yourself.
3. **The key for the button (you, about 10 minutes).** It lets the workflow upload builds. It is a secret: it goes only into
   GitHub, never into a chat, a commit or a file in this repository.
   1. console.cloud.google.com: make (or pick) a project, then IAM and admin, Service accounts, Create service account
      (name: `daybook-play`). No roles are needed here.
   2. On that account: Keys, Add key, JSON. A file downloads.
   3. Play Console, Users and permissions, Invite new users: the service account's email, with access to Daybook and the
      **Release** permissions (release to testing tracks and production, manage testing tracks).
   4. github.com/jdsmith2004/daybook: Settings, Secrets and variables, Actions, New repository secret. Name:
      `GOOGLE_PLAY_KEY`. Value: the whole JSON file's text. Then delete the downloaded file.
4. **The first build, by hand.** Run the Google Play workflow. The build finishes, and the send step fails the first time,
   because Google has never seen the app. Open the Expo link in the run's summary, download the `.aab`, and in the Play
   Console: Testing, Internal testing, Create new release, upload it, save. From now on the button sends each build.
5. **Testers.** Internal testing: add yourself (and anyone helping) by Google account email and install from the link it
   gives. Then the closed test for production access: Testing, Closed testing, a track with at least the number of testers
   Google asks for, kept opted in for the days it asks. Ask people you trust; the testers' list is private.
6. **The listing and the forms (Claude drafts, you or Claude in Chrome paste).** Main store listing, plus every page in
   Policy, App content:
   - **App name:** Daybook: Master Yourself
   - **Short description** (80 letters at most): Private help to quit a habit. Log urges and slips, keep going.
   - **Full description:** the iPhone description from step 6, with the last part changed to: "Free for everyone. Daybook
     is free, with nothing to unlock." (no tips on Android).
   - **Graphics:** the app icon at 512 × 512 (from `apps/mobile/assets/images/icon.png`), the feature graphic
     `store-assets/play-feature/01-feature.png` (1024 × 500), and the seven phone screenshots in `store-assets/play-phone/`
     (1080 × 1920), all made by `npm run shots`. The Android ones show no tip button, as the Android app has none.
   - **Category:** Health & Fitness. **Contact email:** jeffreydsmith.cs@gmail.com. **Privacy policy:**
     https://d3c9g6kent5bsr.cloudfront.net/privacy.html
   - **App access:** some features need a sign-in (lessons after the first eight): give the review test account from step
     6, typed in by you.
   - **Ads:** no. **Target audience:** 16 and older (16 to 17, 18 and over), to match the App Store's 16+; not under 13, which would bring in
     the Families rules. **Content rating:** answer the questionnaire as in step 6 (porn is named and discussed plainly; no
     sexual images, no user chat). **Health apps:** declare it as a health and wellness app (habit change), not a medical
     device.
   - **Data safety** (collected only with an account; all of it optional, encrypted in transit, never shared, and people
     can delete it in the app or by email): personal info (email address, user IDs, religious beliefs from the faith
     question), health and fitness (health info: the log), app activity (other user-generated content: notes and plans).
     Used for app functionality and account management only.
     Once the anonymous counts are in a build: app activity, app interactions (collected for analytics, not shared,
     processed so it cannot be tied to a person; sent without asking, so not optional), and feedback as other user-generated content (optional).
7. **Production.** When the closed test is done, apply for production access in the Play Console's dashboard, then release
   the newest build to production (start at a staged rollout if it offers one). Review usually takes a few days; paste any
   message from Google to Claude Code.

## 9. Stats (you, once, about 10 minutes; then never sign in for stats again)

`gh workflow run Stats`, or Actions > Stats > Run workflow, prints Apple's daily downloads and Daybook's own anonymous daily
totals in the run's summary; Claude runs it and reads the result. Each half says "not set up yet" until its part is done.

1. **Apple's numbers.** In App Store Connect: Users and Access > Integrations > App Store Connect API > Team Keys > the plus
   button. Name it "Daybook stats", access **Sales**. Download the .p8 file (Apple lets you download it once). Note the Key ID and
   the Issuer ID on that page, and the vendor number (Payments and Financial Reports, top left). Then, in Terminal, in the
   repository (the key file never goes in the repository):

   ```sh
   gh secret set ASC_KEY_ID          # paste the Key ID
   gh secret set ASC_ISSUER_ID       # paste the Issuer ID
   gh secret set ASC_VENDOR          # paste the vendor number
   gh secret set ASC_KEY < ~/Downloads/AuthKey_XXXXXXXXXX.p8
   ```

   Then delete the .p8 from Downloads.

1b. **Leaving your own phones out (the usage report, November 17, 2026).** On each phone and browser you test on, open More and
hold your finger on the version line at the bottom for two seconds: "Tester phone: left out of the stats" shows under it, and
that phone, its whole history and any account signed in on it are left out of every number. Hold again to undo. A phone you
cannot reach any more can be listed instead: put its install id or account key (32 characters each) in the repository
variable, separated by spaces: `gh variable set STATS_TESTERS --body "key1 key2"`.

2. **Daybook's own counts.** Run the bootstrap once more (it adds the read-only `daybook-stats` role, which can read the
   anonymous totals and nothing else), and give the workflow its name:

   ```sh
   aws login --profile daybook --region us-east-2 --remote
   cd infra/bootstrap && AWS_PROFILE=daybook terraform apply
   gh secret set AWS_STATS_ROLE_ARN --body "$(AWS_PROFILE=daybook terraform output -raw AWS_STATS_ROLE_ARN)"
   ```

## 10. More countries on the App Store (iPhone; the owner chose to finish this, November 12, 2026)

Many people quitting live outside the United States, so opening more storefronts is free reach. What kept Daybook in the US alone
was the link out to pay on the web: Apple allows it on the US storefront only (Review Guidelines 3.1.1(a) and 3.1.3). The app reads
the storefront from StoreKit each time the tip or Daybook Pattern sheet opens, and shows that link, and any words about paying on the
web, only when the storefront is the United States. Anywhere else, or while the storefront is not known yet, a tip or Daybook Pattern
is Apple's in-app purchase alone (core `tipWaysFor`, tested in `packages/core/test/supporter.test.ts`). Care, logging and every free
part work the same in every country.

**Prices in the words.** Off the US storefront the asks name the tips in Apple's own price there ("A tip of £4.99 or more"), not in dollars (core `localTipWords`).

**Which build.** The builds already out hide the web link off the US storefront. Three lines in them still mention paying on the web
(Restore finding nothing, on the tip sheet and on the Daybook Pattern sheet, and the line under "I already tipped"); the next build
makes them neutral. Open the countries with the next build: it is the cleanest, and it is the one App Review sees with the new note.

**First, the crisis line.** The app's crisis line is 988, which works in the United States and Canada only. A person in the UK,
Australia or New Zealand who opens it in a bad hour would reach nothing. Claude has a follow-up for it (the line for the phone's
region: Samaritans 116 123 in the UK and Ireland, Lifeline 13 11 14 in Australia, 1737 in New Zealand, 988 by default). Recommended:
add Canada now if you want, and the other three once that is in a build.

**The countries.** The United Kingdom, Canada, Australia and New Zealand. All four are English-speaking storefronts with no extra
paperwork for a free app with tips.

**Ireland, and every EU country, need one decision first.** The EU's Digital Services Act makes App Store Connect ask whether the
developer is a trader. An app that takes payments is likely a trader's, and a trader's address, phone number and email are shown on
the app's EU App Store page. That is your choice (a business address or a PO box can be used). Until it is made, leave Ireland and
the EU off; adding them later is the same steps.

**What you set in App Store Connect** (you, or Claude in Chrome with you watching; about 15 minutes):

1. Apps, Daybook: Master Yourself, **Pricing and Availability**: the price stays Free. Under Availability, add the countries above
   (keep the United States). Save. Adding countries to an approved app needs no new review.
2. **Monetization, In-App Purchases**, each of the three tips (`daybook.tip.kind`, `daybook.tip.generous`, `daybook.tip.amazing`):
   **Availability**, the same countries as the app. Save each. The price stays on the US base ($5, $10, $20, and $30 for Amazing
   once Daybook Pattern is on sale, step 7b); Apple sets each country's price from it (for example £4.99 or A$7.99) and the sheet
   shows Apple's price. Any of the three makes a supporter in any country; a Generous or Amazing tip is lifetime in any currency,
   because the app counts the tier, not the amount paid.
3. **Monetization, Subscriptions**, Daybook Pattern, `daybook.pattern.monthly`: **Availability**, the same countries. Save.
4. **App Review Information**, notes: the tip paragraph from step 6 (it now says the web link shows on the US storefront only).
   Paste it with the next version.
5. Check the listing's words in step 6 say nothing about the US alone. They do not today, except the line "If you are in crisis in
   the US, call or text 988", which is true and can stay.

**What could not be tested here.** A non-US storefront can only be seen on a real phone with a development build (TestFlight uses
the country of your own Apple Account). In App Store Connect, Users and Access, Sandbox, make a tester whose country is the United
Kingdom. On the phone, Settings, Developer, Sandbox Apple Account, sign in with it. Open Daybook and Support Daybook: the three tips
show in pounds, with no "Prefer to tip on the web?" link. With a US sandbox tester the link is there.
