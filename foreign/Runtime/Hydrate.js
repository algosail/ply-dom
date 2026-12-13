export function sameOrder(prior, next) {
  const count = prior.length;
  if (count !== next.length) return false;
  for (let i = 0; i < count; i += 1) {
    if (prior[i] !== next[i]) return false;
  }
  return true;
}
