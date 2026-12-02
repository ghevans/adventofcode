const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

const pattern = `roygbv`;

function part1(input) {
    let curLoc = 0, steps = 0;

    for (let i = 0; i < input.length; i++) {
        let nextLoc = pattern.indexOf(input[i]);
        if (nextLoc === curLoc) {
            steps += 6;
        } else if (nextLoc - curLoc > 0) {
            steps += nextLoc - curLoc;
        } else if (nextLoc - curLoc < 0) {
            steps += (pattern.length - curLoc) + nextLoc;
        }
        curLoc = nextLoc;
    }

    return steps;
}

function part2(input) {
    return "tbd";
}

console.log("Part 1 - " + part1(input));
// console.log("Part 2 - " + part2(testInput));