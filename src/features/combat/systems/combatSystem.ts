export const processCombat = (attacker: any, defender: any) => {
  // Logic for hit detection and RNG damage calculation
  const damage = Math.floor(Math.random() * attacker.strength);
  return defender.health - damage;
};