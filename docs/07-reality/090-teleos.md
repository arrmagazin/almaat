---
title: "Agency & Teleology"
description: "The anatomy of intentional action: who the Agent is, what drives motion toward a Future, what means are deployed, and how the outcome is judged."
keywords: [reality, teleos]
---

## The Agent

Agent *(Dzejaq)*
: a `Participant` able to commit to a projected `Goal`, to select a `Solution` reaching it, and to sustain that commitment via `Will`.

```aton
"Agent" :: Agent ∈ Participant ; Agent: Goal ⇒ Solution
```

*NOTE*: extends `Participant` with **telos**: the `Behavior` of an `Agent` is not solely a function of present `Communication` but is shaped by an internal model of an intended Future.

---

Opinion *(Merkovanne)*
: an `Expression` of `Language` associated with an evaluation of whether a `View` belongs to `Place`.

```aton
"Opinion" := Expression ⇒ View ⨉ Place ⇒ {U, Z}
```

---

Self-Efficacy *(Ragna)*
: `Opinion` about the possibility of an `Agent`'s personal influence on the Future.

```aton
"Self-Efficacy" := Agent ⨉ Future ⇒ Opinion
```

*NOTE*: the `Agent`'s belief about its own causal capacity. Distinct from `Potency`: `Self-Efficacy` is opinion about *self* as cause; `Potency` is opinion about *`Plan`* (or `Paradigm`, `Goal`) feasibility. `Self-Efficacy` is itself causal — believed efficacy shapes actual efficacy through `Will`.

---

Will *(Volia)*
: the sustained commitment of an `Agent` to a `Goal` across shifting `Circumstances`.

```aton
"Will" := Agent ⨉ Goal ⇒ Circumstances ⇒ Solution
```

*NOTE*: the `Agent`'s resistance to `Communication` from the `Environment` that would re-evaluate `Drive` toward competing `Core-Need`.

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

## Goal and Means

Circumstances *(Varunki)*
: the `State` bearing on a `Plan`'s evaluation that the `Plan` does not determine.

```aton
"Circumstances" :: <Plan> Circumstances ∈ State ; Circumstances ∈ DOM[Potency[Plan]]
```

*NOTE*: what an actor does not set — outcome, timing, and other participants' responses. `Circumstances` is what a `Paradigm` must track: see [Evolution](150-evolution.md).

---

Potency *(Magna)*
: an evaluation of a `Plan`, under given `Circumstances`.

```aton
"Potency" := Plan ⇒ Circumstances ⇒ Number
```

*NOTE*: written `Potency[Plan][Circumstances]` for one `Plan`, `Potency[Paradigm][Circumstances]` for the `Paradigm` as a whole, and `PotencyIn[Plan][Paradigm][Circumstances]` where a `Plan` is evaluated within a specific `Paradigm`.

---

Goal *(Ajmeta)*
: an image of a `Future` selected for achievement, given `Drive` and `Potency` across alternative `Plan`.

```aton
"Goal" := Drive ⨉ Potency ⇒ Future
```

*NOTE*: a top-level declaration of conditions to satisfy in a given Context.

---

Purpose *(Pryznaqenne)*
: any method of using a given Entity to achieve a `Goal`.

```aton
"Purpose" := Entity ⇒ Goal
```

*NOTE*: the role assigned to an Entity within a `Plan`. The same Entity may have many `Purposes` across different `Plan`s.

---

Quality-Attribute *(Jakost)*
: any evaluation of an Entity's suitability for a given `Purpose`.

```aton
"Quality-Attribute" := Entity ⨉ Purpose ⇒ Number
```

*NOTE*: always relative to a `Purpose` — there is no "quality" in the abstract, only fit-for-use.

---

Resources *(Majno)*
: a series of Entities available for use according to their `Purpose`.

```aton
"Resources" := Time ⇒ {Entity}
```

*NOTE*: Matter of any sort in possession, *consumed* along a `Plan`. `Resources` are a flow concept (drained across `Step`), not a static possession.

## Commitment and Result

Decision-Context *(Ataqenne Rashennia\*)*
: the conjunction of `Core-Need`, `Drive`, `Self-Efficacy`, `Potency`, and `Resources`.

```aton
"Decision-Context" := (Core-Need, Drive, Self-Efficacy, Potency, Resources)
```

*NOTE*: what an `Agent` surveys before committing; a `Solution` taken without all five is partial. Distinct from `Circumstances`, which is the situation the `Agent` does not set.

---

Solution *(Rashenne)*
: a commitment to a specific `Plan`, chosen by trading expected `Core-Value`-satisfaction across `Potency`-weighted `Futures` against anticipated `Resources` `Cost` and accepted risk under `Circumstances`.

```aton
"Solution" := Decision-Context ⨉ Circumstances ⇒ Plan
```

*NOTE*: the concrete commitment — `Solution` converts `Potency` (possibility) into action.

---

Result
: what executing a `Solution` produces.

```aton
"Result" := Solution ⇒ State
```

---

Cost *(Cana\*)*
: the `Resources` consumed in executing a `Solution`.

```aton
"Cost" := Solution ⇒ Resources
```

*NOTE*: deducted when evaluating whether a `Result` is `Success`. `Cost` is the bridge between `Resources` (a stock) and `Result` (a flow).

---

Success *(Pospex)*
: achievement of a `Goal` without worsening overall `Potency`.

```aton
"Success" := Agent ⨉ Solution ⇒ {U, Z}
```

*NOTE*: the baseline criterion for a sound `Solution` — a "success" that depletes future capability is not `Success`.

---

Victory *(Peremoga)*
: a `Solution` whose `Success` is at the expense of other `Agent`s.

```aton
"Victory" :: <A> Victory ∈ Solution ; Success[(A, Victory)] IS U ; ∃B ∈ Agent: Success[(B, Victory)] IS Z
```

*NOTE*: Zero-sum by construction, and structurally fragile — those it costs become future `Communication` against the victor. Contrast `Synergy` below.

---

Synergy *(Gorazd)*
: a `Solution` whose `Success` is shared by all participating `Agent`s.

```aton
"Synergy" :: <S> Synergy ∈ Solution ; ∀B ∈ S: Success[(B, Synergy)] IS U
```

*NOTE*: positive-sum: mutual benefit. The highest-quality `Solution` within a multi-`Agent` `System`.

Whether the `Agent` authored the `Solution` at all is taken up in [Free Will](100-free-will.md).
