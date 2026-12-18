---
title: "Value and Goal"
description: "What moves an Agent toward a Future: Core-Value, Core-Need and Drive, and the Goal they select."
keywords: [teleos, value, goal]
---

## Value and Drive

Core-Value *(Skarb)*
: any criterion for ranking `Future` such that, if a `Future` violates it, continued participation in the `System` is rated worse than ceasing.

```aton
"Core-Value" := Future ⨉ Future ⇒ {U, Z}
```

*NOTE*: the non-negotiable ranker over `Future` — not a `Future` state itself, but the rule by which `Futures` are compared. Identity is constituted by `Core-Value`: what an `Agent` ranks above survival defines who that `Agent` is.

---

Core-Need *(Patreba)*
: what is deemed necessary for satisfying `Core-Value`.

```aton
"Core-Need" := Core-Value ⇒ {State}
```

*NOTE*: the derived non-negotiables — concrete conditions that make a `Core-Value`-aligned `Future` attainable.

---

Drive *(Prugna)*
: a tension between evaluations of Being (actual) and Needed (required).

```aton
"Drive" := State ⨉ Core-Need ⇒ Number
```

*NOTE*: the gap between current `State` and required `State` — the fundamental deficit that drives action.

## Goal

Goal *(Ajmeta)*
: an image of a `Future` selected for achievement, given `Drive` and `Potency` across alternative `Plan`.

```aton
"Goal" := Drive ⨉ Potency ⇒ Future
```

*NOTE*: a top-level declaration of conditions to satisfy in a given Context.
