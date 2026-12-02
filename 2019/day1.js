import fs from 'fs';
import path from 'path';
const modules = fs
  .readFileSync(path.join(import.meta.dirname, 'inputs', 'day1-input.txt'))
  .toString()
  .split('\n');

// Part A
let fuel = 0;

modules.forEach((moduleMass) => {
  fuel = fuel + (Math.floor(moduleMass / 3) - 2);
});

console.log(`Total Fuel: ${fuel}`);

// Part B
// TODO: Fails under ESM strict mode — totalFuel, moduleFuelMass and additionalFuelMass are
// never declared (ReferenceError). totalFuel also needs initialising to 0.
modules.forEach((moduleMass) => {
  moduleFuelMass = calcFuelNeeded(moduleMass);
  totalFuel = totalFuel + moduleFuelMass;
  additionalFuelMass = calcFuelNeeded(moduleFuelMass);

  while (Math.floor(additionalFuelMass / 3) - 2 > 0) {
    totalFuel = totalFuel + additionalFuelMass;
    additionalFuelMass = calcFuelNeeded(additionalFuelMass);
  }

  totalFuel = totalFuel + additionalFuelMass;
});

console.log(`Total Fuel: ${totalFuel}`);

function calcFuelNeeded(inputMass) {
  return Math.floor(inputMass / 3) - 2;
}
