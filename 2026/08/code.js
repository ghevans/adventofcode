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

// Find which step a specific index in the future (just the number of steps)
function findStepNumber(sequence, index) {
    let steps = 1, totalLength = sequence.length + 1;
    while (totalLength < index) {
        steps += 1;
        totalLength += steps;
    }
    
    return steps;
}

function getCharacterAtIndex(sequence, index) {
    let startLength = sequence.length;
    
    while (index > startLength) {
        let step = findStepNumber(sequence, index);

        let prevLength = startLength + ((step - 1) * step) / 2;

        // console.log(`index was at ${index} which is in the step of length ${prevLength}`)
        index = prevLength + (2 * step ) - index;
        // console.log(`and location ${index}`)
    }
    // console.log(`which finally maps to ${index-1} and character ${sequence[index-1]}`)
    return sequence[index - 1];
}

function part2(input) {
    let sequence = input.seed;
    let start = input.start + 100000000000000;
    // let start = input.start
    // find the number of steps it would take to get to this point (the last point we'll need to read)
    // let finalStep = findStepNumber(sequence, start+input.length);
    
    // 
    let password = "";
    for (let i = 0; i < input.length; i++) {
        password += getCharacterAtIndex(sequence, start + i);
    }

    return password;
}

// console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));