import fs from 'fs';
import path from 'path';

let input = fs.readFileSync(path.join(import.meta.dirname, 'inputs', 'day3-input.txt')).toString().split('\n');

let info = {
  wires: {
    wireOne: input[0].split(','),
    wireTwo: input[1].split(','),
  },
};

console.log(info);

// ToDo: Find the intersections

// ToDo: calculate Manhattan distance to each intersection

// ToDo: Output Shortest distance
