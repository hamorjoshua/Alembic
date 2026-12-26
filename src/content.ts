import type { Action, Scenario } from './rules.ts'

export const id = 'alembic'
export const name = 'Alembic'
export const title = "The Alchemist’s Garden"
export const goal = "Brew two exact mixtures. A spark from one vessel can change the other."
export const unit = 'Drop'
export const limit = 6
export const help = "<h3>Read each vessel</h3><p>The large number is the current value. The smaller number and the line across each gauge mark the exact target. The tube between vessels shows the last spark. Each vessel has a free starter. Use six different shelf items, alternating A and B. Tapping an item commits it.</p>\n <h3>Follow the spark</h3><p>Add the five printed values. Check the ten rules in order once. If a rule fires, apply its changes before checking the next. Every number stays between 0 and 12.</p>\n <p>The <strong>first</strong> rule to fire sends one point of its triggering axis to the other vessel after the chain. It causes no immediate reactions there. A spark can change a vessel even after its third drop.</p>\n <h3>Two submissions</h3><p>Hit both targets after drop 6. A miss lets you study both vessels. Begin try 2 resets them and restores the same shelf for your final try. Check Notebook for your last attempt. Your first round is recorded separately from later retries. Abandoning a started round counts as a loss.</p>"
export const lessons = [
  "Start in A. Moon ink adds three Heat and one Order. No axis reaches four, so the other cup stays still.",
  "Now B. Copper star adds Brilliance and Resonance. Each ingredient can be used once per pair.",
  "In A, Bright thread triggers rule 5 first. Its spark adds one Resonance to B. See the chain in Notebook.",
  "Glass dew in B sends one Motion to A. A spark changes the number immediately. Its reactions wait.",
  "Blue mirror fills A and sends Heat to B. A is still one Heat short. One last spark can fix that.",
  "Tide prism in B sends Heat back to A. Only the final pair is judged. You can leave Cloud salt unused.",
]

export const guide: Scenario = {"ids":[12,2,5,8,3,4,1],"base":[5,12],"goals":[[6,3,4,5,5],[4,5,6,5,4]]}
export const line: Action[] = [1,2,5,3,8,12]

// Only the opening moves are shipped for practice. The player finds the ending.
export const practice: {scenario: Scenario, prefix: Action[], hint: string}[] = [
  {"scenario":{"ids":[9,4,6,16,15,1,13],"base":[11,6],"goals":[[5,4,5,5,5],[7,4,5,6,5]]},"prefix":[16,13,4,6],"hint":"One drop per cup. Remember that the final spark from B can still change A."},
  {"scenario":{"ids":[2,10,6,15,4,1,16],"base":[5,7],"goals":[[6,4,4,5,5],[5,6,6,3,5]]},"prefix":[10,6],"hint":"Four drops left. Watch which axis reaches four first. Its spark can set up a reaction in the other vessel."},
]

// Keep these in order. Case numbers are stable save and playtest identifiers.
export const cases: Scenario[] = [
  {"ids":[1,11,3,15,13,9,7],"base":[5,6],"goals":[[7,3,4,4,3],[5,5,7,5,7]]},
  {"ids":[13,5,10,7,6,15,3],"base":[6,4],"goals":[[6,5,5,4,4],[5,5,7,4,5]]},
  {"ids":[1,12,14,7,10,8,13],"base":[8,2],"goals":[[6,6,6,5,6],[4,6,8,4,5]]},
  {"ids":[2,15,14,1,3,6,10],"base":[1,9],"goals":[[8,6,6,5,6],[7,5,8,7,5]]},
  {"ids":[7,16,12,4,8,13,11],"base":[9,7],"goals":[[7,5,6,5,4],[7,5,6,7,4]]},
  {"ids":[8,5,13,10,3,15,2],"base":[7,11],"goals":[[5,4,6,4,5],[5,6,8,3,4]]},
  {"ids":[7,1,10,16,11,15,13],"base":[14,6],"goals":[[6,7,5,4,4],[6,4,6,6,4]]},
  {"ids":[6,15,14,12,16,2,9],"base":[3,13],"goals":[[5,4,6,5,4],[7,5,4,5,5]]},
  {"ids":[11,10,6,7,14,5,15],"base":[9,7],"goals":[[4,6,7,5,5],[5,5,6,4,6]]},
  {"ids":[7,5,14,6,16,10,3],"base":[7,15],"goals":[[7,4,6,7,5],[3,5,8,5,6]]},
  {"ids":[2,3,5,14,12,1,16],"base":[11,16],"goals":[[9,4,6,4,4],[6,5,9,5,5]]},
  {"ids":[5,8,9,7,16,3,11],"base":[7,5],"goals":[[6,4,6,4,5],[5,5,6,2,6]]},
  {"ids":[14,9,12,3,7,1,5],"base":[16,9],"goals":[[6,4,6,5,5],[6,5,10,5,4]]},
  {"ids":[4,10,8,15,16,14,3],"base":[16,10],"goals":[[6,5,7,4,5],[6,5,6,5,5]]},
  {"ids":[12,7,4,6,15,5,16],"base":[8,2],"goals":[[6,6,5,4,4],[7,5,7,6,5]]},
  {"ids":[7,10,4,12,9,16,15],"base":[8,15],"goals":[[7,4,6,5,4],[6,5,6,4,4]]},
  {"ids":[6,5,16,8,4,12,3],"base":[2,9],"goals":[[6,5,6,4,6],[7,5,6,5,4]]},
  {"ids":[13,10,9,2,7,4,3],"base":[2,6],"goals":[[6,6,6,3,5],[7,4,5,5,4]]},
  {"ids":[4,2,15,9,1,5,13],"base":[5,6],"goals":[[8,5,5,4,4],[7,4,6,6,5]]},
  {"ids":[15,1,10,16,7,3,2],"base":[15,6],"goals":[[8,5,6,5,5],[5,6,9,5,5]]},
  {"ids":[6,4,3,13,14,7,10],"base":[8,10],"goals":[[6,5,5,5,6],[6,6,8,4,5]]},
  {"ids":[16,7,5,1,8,15,13],"base":[2,13],"goals":[[6,4,7,5,5],[6,4,5,5,5]]},
  {"ids":[6,9,8,2,15,16,7],"base":[16,6],"goals":[[7,4,5,5,4],[6,7,7,3,4]]},
  {"ids":[3,9,2,14,10,6,1],"base":[13,11],"goals":[[7,5,6,3,5],[5,6,6,4,6]]},
]
