# Alembic · First experiments

[Read the design brief](DESIGN.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Bottle | Refill | Pick | Holds tint | Still capacity | Pour |
| Shelf | Slide in | Slide out | Heat zone | Red count | Reserve a bottle |
| Still | Empty after sale | Fill | Holds heat | Three slots | Sell |
| Tint | Pour, Soot | Empty | Meets order | Recipe | Sale |
| Heat | Left seats | Frost | Decides safety | Boil threshold | Boil |
| Sediment | Boil | Substitution | Flexible color | One per sale | Soot |
| Order | Reveal | Sell | Directs drafting | Payout | Sale |
| Cork | Wax or empty | Reserve | Threatens removal | — | Delay a pour |
| Silver | Sale | — | Score | Race to 18 | — |

Corks must change the rival’s options. If they are routinely stockpiled, test a strict single-cork limit before inventing another use.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Glaziers + Furnaces | Boil spare batches into color changes. |
| Glaziers + Cellarers | Cool a full still and retint its last slot. |
| Glaziers + Coopers | Reserve one tint and synthesize the other. |
| Furnaces + Cellarers | Boil one still while preserving its neighbor. |
| Furnaces + Coopers | Delay a hot pick until the other still can use the residue. |
| Cellarers + Coopers | Keep a coolant out of reach until the larger order appears. |

## Questions before writing the engine

Where does residue live after a sale? Does a reserved bottle retain the heat of its original seat? What happens when both stills are full and the only legal reaction is cooling?

## Test the defining restriction

Deal each distiller an independent shelf with matched tint frequencies and the same hot seats. Keep public orders contested. Count pours that sacrifice a better recipe to change the rival’s next shelf.

Compare a recipe-only picker with one that predicts the next shelf. Count refusals to pour, use of private orders and profitable deliberate boils. Reject a shelf where taking the rarest tint is almost always right.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “Both distillers must pour from the same moving shelf. Nobody owns a hand of ingredients.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | If you leave the bottle there, what do you expect Mica to do with it? |
