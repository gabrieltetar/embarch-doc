# embarch-desk: open

**Status:** active, 2026-10-22.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **One client's own Linear workspace still goes through its hosted connector** ([decision 32](decisions.md)). Its desk signs in through Linear's MCP server instead (68), for real since 2026-10-31; removing the hosted connector is the owner's call.
- **Two of Linear's MCP writes are unseen** (68). Reads ran live on 2026-10-31 — connector check, an issue with comments oldest first, assigned issues, search, projects by UUID, cards with their state ids, a 97-issue reference index — a tool call needs no `initialize`, and a status move from a card went through the same day. A sent comment's and a sent issue's answers are read for a link and a key never seen; the first of each settles it. The refresh token's life is unknown; the connector check renews the day-long token, so it never sits idle.
- **Clockify's paging is untested against the real API** ([decision 95](decisions.md)). The first ✓ made its entry and the day's read brought it back, with its project, client and task named by `hydrated=true` [measured 2026-12-22], but no read has yet crossed a page of 200 entries, so the `Last-Page` header's handling has met only synthetic pages.
- **A workspace on a regional Clockify host is not reached** (95). The desk calls `api.clockify.me`; Clockify documents regional hosts (`euc1`, `use2`, `euw2`, `apse2`) but not how a key finds its own, so a regional workspace's connector check or entry fails with Clockify's error. A per-connector host is the fix if one turns up.
- **A workspace that forces tags or holds a required custom field refuses ✓'s entry** (95): ✓ sends neither, and shows Clockify's refusal. An edit from the day list keeps what an entry already has.
- **Two items worked at once make entries that overlap in time** (95). Clockify takes them; whether an overlap matters to whoever reviews the timesheet is the owner's call.
- **Draft image uploads have met only fakes** ([decision 96](decisions.md)): GraphQL `fileUpload` and the MCP sign-in's assumed `prepare_file_upload`; the first real send on each backend settles them. The Desk tab shows the images only as `{{image:N}}` in the text (`embarch-ui` work).
- **The polish prompt has never run against real Clockify targets.** Whether Claude picks the right project and task from assignments and recent entries is unmeasured.
- **Is 8 hours the right gap?** ([decision 23](decisions.md)) A guess; a week of real tiles says whether overnight sessions leak in or long afternoons drop out.
- **`embarch setup` installs it, and has never run for real** ([`embarch-umbrella` decision 58](../embarch-umbrella/decisions/setup-reversal.md)): the service and the plugin, both mocked in tests. Adding the `embarch` marketplace, now in `embarch-umbrella` (`embarch-promptu` decision 20), stays by hand.
- **A repo with several `embarch-api` projects** answers an unnamed build with the list (`embarch-api` decision 85). Whether a desk should name its default build project is unasked.
- **A mark alone answers 400.** A resumed `embarch-chat` chat sends only `client` to `POST /sessions/{sid}/assign`; the desk records it, then refuses for the missing item, so the panel reads the mark back from `GET /sessions/{sid}` ([interfaces.md](interfaces.md)). Whether a mark alone should be a 200 is the owner's call.
- **Keep archived issues in the reference index?** ([decision 56](decisions.md)) They are in it — 69 of 178 on the first desk [measured 2026-10-25] — because a reference to old finished work is the point, and that is the recommendation; the owner has not said.

