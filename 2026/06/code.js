const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    const grid = new Map();
    
    for (inst of input) {
        let [key,values] = inst.split('-');
        key = Number(key);
        values = values.split(',').map(Number);
        
        if (grid.has(key)) {
            grid.set(key, new Set([...grid.get(key),...values]));
        } else {
            grid.set(key,new Set(values));
        }

        for (val of values) {
            if (grid.has(val)) {
                grid.set(val, new Set([...grid.get(val), key]))
            } else {
                grid.set(val, new Set([key]));
            }
        }
    }
    console.log(grid);
    return "tbd";
}

function part2(input) {
    return "tbd";
}

console.log("Part 1 - " + part1(testInput));
// console.log("Part 2 - " + part2(testInput));