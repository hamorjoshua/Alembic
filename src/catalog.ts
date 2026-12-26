export const axes = ["Heat", "Brilliance", "Motion", "Order", "Resonance"]
export const names = ["Moon ink","Copper star","Glass dew","Cloud salt","Bright thread","Quiet stone","Ember key","Blue mirror","Twilight bell","Ash pearl","Clock petal","Tide prism","Wind knot","Rose quartz","Sun flake","Silver hush"]
export const values = [
  [3,0,0,1,0],
  [0,3,0,0,1],
  [0,0,3,1,0],
  [0,0,0,3,1],
  [0,1,0,0,3],
  [2,1,0,0,1],
  [0,2,2,0,0],
  [1,0,2,0,1],
  [1,1,0,2,0],
  [0,2,0,1,1],
  [0,0,1,1,2],
  [2,0,1,0,1],
  [1,0,0,1,2],
  [0,1,1,2,0],
  [1,1,2,0,0],
  [1,0,1,2,0],
]
export const reactions: [number, number, number[]][] = [
  [0,4,[-1,2,0,0,0]],
  [1,4,[0,-2,3,0,0]],
  [2,4,[0,0,-1,2,0]],
  [3,4,[0,0,0,-2,3]],
  [4,4,[2,0,0,0,-1]],
  [0,6,[-2,0,1,1,0]],
  [1,6,[1,-2,0,0,2]],
  [2,6,[0,1,-2,1,0]],
  [3,6,[2,0,0,-1,0]],
  [4,6,[0,1,1,0,-2]],
]
