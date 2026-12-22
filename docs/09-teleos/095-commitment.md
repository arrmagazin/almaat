---
title: "Commitment and Result"
description: "How the outcome of a Solution is judged: its Result and Cost, Success that keeps Potency, and Victory against Synergy."
keywords: [teleos, result, success]
---

Result
: what executing a `Solution` produces.

```eton
"Result" := Solution ⇒ State
```

---

Cost *(Cana\*)*
: the `Resources` consumed in executing a `Solution`.

```eton
"Cost" := Solution ⇒ Resources
```

*NOTE*: deducted when evaluating whether a `Result` is `Success`. `Cost` is the bridge between `Resources` (a stock) and `Result` (a flow).

---

Success *(Pospex)*
: achievement of a `Goal` without worsening overall `Potency`.

```eton
"Success" := Agent ⨉ Solution ⇒ {U, Z}
```

*NOTE*: the baseline criterion for a sound `Solution` — a "success" that depletes future capability is not `Success`.

---

Victory *(Peremoga)*
: a `Solution` whose `Success` is at the expense of other `Agent`s.

```eton
"Victory" :: <A> Victory ∈ Solution ; Success[(A, Victory)] IS U ; ∃B ∈ Agent: Success[(B, Victory)] IS Z
```

*NOTE*: Zero-sum by construction, and structurally fragile — those it costs become future `Communication` against the victor. Contrast `Synergy` below.

---

Synergy *(Gorazd)*
: a `Solution` whose `Success` is shared by all participating `Agent`s.

```eton
"Synergy" :: <S> Synergy ∈ Solution ; ∀B ∈ S: Success[(B, Synergy)] IS U
```

*NOTE*: positive-sum: mutual benefit. The highest-quality `Solution` within a multi-`Agent` `System`.

Whether the `Agent` authored the `Solution` at all is taken up in [Free Will](100-free-will.md).
