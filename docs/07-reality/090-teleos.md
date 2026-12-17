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

Self-Efficacy *(Ragna)*
: `Opinion` about the possibility of an `Agent`'s personal influence on the Future.

```aton
"Self-Efficacy" :: Self-Efficacy: Agent ⨉ Future ⇒ Opinion
```

*NOTE*: the `Agent`'s belief about its own causal capacity. Distinct from `Potency`: `Self-Efficacy` is opinion about *self* as cause; `Potency` is opinion about *`Plan`* (or `Paradigm`, `Goal`) feasibility. `Self-Efficacy` is itself causal — believed efficacy shapes actual efficacy through `Will`.

---

Will *(Volia)*
: the sustained commitment of an `Agent` to a `Goal` across shifting `Circumstances`.

```aton
"Will" :: Will: Agent ⨉ Goal ⇒ Circumstances ⇒ Solution
```

*NOTE*: the `Agent`'s resistance to `Communication` from the `Environment` that would re-evaluate `Drive` toward competing `Core-Need`.

## Value and Drive

Core-Value *(Skarb)*
: any criterion for ranking `Future` such that, if a `Future` violates it, continued participation in the `System` is rated worse than ceasing.

```aton
"Core-Value" :: Core-Value: Future ⨉ Future ⇒ {U, Z}
```

*NOTE*: the non-negotiable ranker over `Future` — not a `Future` state itself, but the rule by which `Futures` are compared. Identity is constituted by `Core-Value`: what an `Agent` ranks above survival defines who that `Agent` is.

---

Core-Need *(Patreba)*
: what is deemed necessary for satisfying `Core-Value`.

```aton
"Core-Need" :: Core-Need: Core-Value ⇒ {State}
```

*NOTE*: the derived non-negotiables — concrete conditions that make a `Core-Value`-aligned `Future` attainable.

---

Drive *(Prugna)*
: a tension between evaluations of Being (actual) and Needed (required).

```aton
"Drive" :: Drive: State ⨉ Core-Need ⇒ Number
```

*NOTE*: the gap between current `State` and required `State` — the fundamental deficit that drives action.

---

Decision-Context *(Ataqenne Rashennia\*)*
: the conjunction of `Core-Need`, `Drive`, `Self-Efficacy`, `Potency`, and `Resources`.

```aton
"Decision-Context" := (Core-Need, Drive, Self-Efficacy, Potency, Resources)
```

*NOTE*: what an `Agent` surveys before committing; a `Solution` taken without all five is partial. Distinct from `Circumstances`, which is the situation the `Agent` does not set.

## Goal and Means

Goal *(Ajmeta)*
: an image of a `Future` selected for achievement, given `Drive` and `Potency` across alternative `Plan`.

```aton
"Goal" :: Goal: Drive ⨉ Potency ⇒ Future
```

*NOTE*: a top-level declaration of conditions to satisfy in a given Context.

---

Purpose *(Pryznaqenne)*
: any method of using a given Entity to achieve a `Goal`.

```aton
"Purpose" :: Purpose: Entity ⇒ Goal
```

*NOTE*: the role assigned to an Entity within a `Plan`. The same Entity may have many `Purposes` across different `Plan`s.

---

Quality-Attribute *(Jakost)*
: any evaluation of an Entity's suitability for a given `Purpose`.

```aton
"Quality-Attribute" :: Quality-Attribute: Entity ⨉ Purpose ⇒ Number
```

*NOTE*: always relative to a `Purpose` — there is no "quality" in the abstract, only fit-for-use.

---

Resources *(Majno)*
: a series of Entities available for use according to their `Purpose`.

```aton
"Resources" :: Resources: Time ⇒ {Entity}
```

*NOTE*: Matter of any sort in possession, *consumed* along a `Plan`. `Resources` are a flow concept (drained across `Step`), not a static possession.

## Commitment and Result

Solution *(Rashenne)*
: a commitment to a specific `Plan`, chosen by trading expected `Core-Value`-satisfaction across `Potency`-weighted `Futures` against anticipated `Resources` `Cost` and accepted risk under `Circumstances`.

```aton
"Solution" :: Solution: Decision-Context ⨉ Circumstances ⇒ Plan
```

*NOTE*: the concrete commitment — `Solution` converts `Potency` (possibility) into action.

---

Result
: what executing a `Solution` produces.

```aton
"Result" :: Result: Solution ⇒ State
```

---

Success *(Pospex)*
: achievement of a `Goal` without worsening overall `Potency`.

```aton
"Success" :: Success: Agent ⨉ Solution ⇒ {U, Z}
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

---

Cost *(Cana\*)*
: the `Resources` consumed in executing a `Solution`.

```aton
"Cost" :: Cost: Solution ⇒ Resources
```

*NOTE*: deducted when evaluating whether a `Result` is `Success`. `Cost` is the bridge between `Resources` (a stock) and `Result` (a flow).

Whether the `Agent` authored the `Solution` at all is taken up below, in `Free-Will`.

---

Free-Will *(Svabodnaja Volia\*)*
: the claimed capacity of an `Agent` to select a `Solution` independent of its prior `State`.

```aton
"Free-Will" :: COD[Free-Will] ⊆ Solution ; ∀s, t ∈ U: Free-Will[s] IS Free-Will[t]
```

*NOTE*: a free `Solution` in this strong sense requires a chooser exempt from physical law — a cause that is itself uncaused. The burden of proof rests on whoever asserts such a cause. No such uncaused cause has been demonstrated, so `Free-Will` taken literally is unsupported. What survives is a weaker, useful sense given below.

---

Determinism *(Pradvyznaqanasc\*)*
: every `Transition`, including a `Solution`, follows necessarily from the prior `State` under fixed law.

```aton
"Determinism" :: ∀s, t ∈ U: s IS t ⟹ Determinism[s] IS Determinism[t]
```

*NOTE*: the brain is a physical `System` and runs by the same law as the rest of the world. Given the exact same brain `State`, the same `Solution` results, however often it is rerun. The sense that one *could have done otherwise* compares the past `State` against present `Knowledge` the past `State` did not contain; with the actual prior `State`, no other branch was available. `Determinism` does not entail fatalism: see `Computational-Irreducibility` below.

---

Authorship-Illusion *(Maroka Dzejstva\*)*
: the conscious sense of being the source of a `Solution` that was in fact produced unconsciously.

```aton
"Authorship-Illusion" :: Authorship-Illusion: Solution ⇒ Opinion
```

*NOTE*: most `Cognition` runs below awareness. The conscious `Agent` is shown a finished result and reads it as its own command.

- Choosing between options (tea or coffee) is a contest between competing `Neuron` ensembles with **no internal judge** that surveys and decides — which is exactly how a `Solution` is chosen: a trade-off over `Plans`, an optimization with no homunculus. Subjectively this contest is felt as "agonizing over the choice"; mechanically nothing was chosen, the stronger pull won.

---

Veto *(Zaborona\*)*
: the proposed capacity to cancel an impulse after it surfaces — "free won't" rather than free will.

```aton
"Veto" :: Veto: Thought ⇒ {U, Z}
```

*NOTE*: offered as a fallback once initiation was shown to be unconscious. But the cancellation, too, is initiated unconsciously before the `Agent` is aware of vetoing. Across initiation and veto alike, awareness reads as a live report of work already done, not the order that started it.

---

Forward-Responsibility *(Napieradnaja Adkaznasc\*)*
: responsibility treated as a lever to change future `Behavior`, not as retributive blame for a freely chosen past act.

```aton
"Forward-Responsibility" :: Forward-Responsibility: Result ⇒ Behavior
```

*NOTE*: dropping `Free-Will` does not abolish responsibility; it changes its purpose. If the aim is to assign ultimate blame, the only true culprit recedes to the first cause. If the aim is practical — to prevent recurrence — the `Agent` is still responsible in the way failed brakes are responsible for a crash: we isolate and repair what is dangerous without hating it. Reward and punishment remain valid as programming, shaping the `System` toward useful `Behavior`. This reframes punishment from suffering inflicted for its own sake toward rehabilitation.

---

Computational-Irreducibility *(Nieskaratnasc Liku\*)*
: the only way to learn what a `System` will do is to let it run; no shortcut predicts it.

```aton
"Computational-Irreducibility" :: Computational-Irreducibility: System ⨉ Time ⇒ State
```

*NOTE*: why `Determinism` need not feel like a sealed fate. A perfect predictor of every particle — a Laplace's demon — is not buildable: the brain's `Neuron` count and its links give a state space beyond enumeration, coupled to an environment that feeds back each instant. A determined future therefore stays practically unknowable. Moreover the universe may not be deterministic at all: at the smallest scale events appear genuinely random, and randomness can propagate upward (e.g. mutation). But randomness does not restore `Free-Will` — a `Solution` driven partly by chance is still not authored by the `Agent`; it is merely unpredetermined.

## The Useful Illusion

Why carry an `Authorship-Illusion` at all? A `System` whose parts each act on momentary impulse, with no part answerable for outcomes, degrades.

To bind a constantly-renewing process to its own future, one part must hold a unified, time-extended view and feel itself to be the whole that persists. The felt single `Agent` is that locus: the thing for which consequences land, so that long-range `Core-Value` can outrank short-range impulse.

This makes the illusion functionally real. Believing one is the author strengthens the control and motivation that produce better `Solution` — the same point as `Self-Efficacy` being itself causal.

So even if `Free-Will` is not metaphysically given, it earns its keep: an illusion that reliably shapes `Behavior` is, on the plane where the `Agent` lives, real. Compare the idealist framing in [Metaphysics](https://gumanitarium.web.app/15-meta/220-metaphysics.md), where the choice is yours because it follows from what you are.

## Compassion as Corollary

If no `Agent` selected the prior `State` that produced its acts, two practical attitudes follow. Toward the past self: there is nothing to forgive, because given that exact `State` no other `Solution` was possible — judging it with present `Knowledge` it did not have is incoherent. Toward others: the cruel, lazy, or careless did not choose their `State` any more than one chooses one's own; were choosing truly free, all would choose to be their best.

Understanding the limits of agency thus returns a workable freedom: freedom from grinding over a past that could not have gone otherwise.
