const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers');
const { setUnion } = require('mathjs');

function part1(input) {
    let sequence = input.seed;

    let step = 0;
    while (sequence.length <= (input.start + input.length)) {
        let toAdd = '';
        for (let i = 0; i < step + 1; i++) {
            toAdd += sequence[step+i];
        }
    
        sequence += toAdd.split('').reverse().join('');
        step++;
    }
    
    return sequence.slice(input.start-1,(input.start+input.length-1));
}

function part2(input) {
    let shift = 100000000000000;
    return "tbd";
}

// console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(testInput));
