const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

const correct = (barcode) => { return barcode.indexOf('?') === -1 }
const allSameOrQuestionMark = (barcode) => {
    let charSet = new Set(barcode);
    if (charSet.size === 1 || (charSet.size === 2 && charSet.has('?'))) {
        return true;
    } else {
        return false;
    }
}

function part1(input) {
    console.log(input);
    let patternLengths = [];
    for (barcode of input) {
        console.log(`checking if ${barcode} is correct: ${correct(barcode)}`)
        if (correct(barcode)) {
            // this is no missing data
            let pattern = findPattern(barcode);
            console.log(`pattern is: ${pattern}`)
            patternLengths.push(pattern.length);
        } else if (allSameOrQuestionMark(barcode)) {
            console.log(`ALL SAME or QUESTIONMARK`)
            patternLengths.push(1);
        }
    }
    return patternLengths.reduce((a,b) => a+b);
}

function findPattern(barcode) {
    for (let i = 1; i < barcode.length; i++) {
        let pattern = barcode.slice(0,i);
        let dupes = Math.ceil(barcode.length / pattern.length);

        let guess = pattern.repeat(dupes).slice(0,barcode.length);
        if (guess == barcode) {
            return pattern;
        }
    }
    return barcode;
}

function part2(input) {
    return "tbd";
}

console.log("Part 1 - " + part1(testInput));
// console.log("Part 2 - " + part2(testInput));

// rbg
// vr
// ovyvo
// bvbg
// b
// r