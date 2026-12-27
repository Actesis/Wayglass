# Migration guidance

The first public release was `0.1.0`, so it has no consumer migration path.

## `0.1.0` to `0.1.1`

No API changed, and most applications need no change. A grid or flex container that your application
authors now sees the real minimum width of Wayglass content. If a data table sits directly in your
own `1fr` grid track, use `minmax(0, 1fr)` or give the item `min-inline-size: 0`. See the
[0.1.1 release notes](https://wayglass.hoagsoftworks.com/maintenance/release-0.1.1).

## What each release documents

Every later release with a consumer-visible change must document:

- affected packages and exact previous and new version ranges;
- changed imports, names, attributes, properties, events, slots, parts, tokens, themes, or behavior;
- whether the change is compatible, deprecated, or breaking under the accepted SemVer policy;
- ordered before-and-after examples and any temporary compatibility path;
- accessibility, state-model, styling, and framework-binding implications; and
- the release where a deprecated path may be removed.

Migration guidance cannot silently redefine condition, knowledge, activity, domain value, or
requested-versus-confirmed state. Safety or security removals that cannot offer a deprecation period
must state the reason and the immediate consumer action.
