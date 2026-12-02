const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

const pattern = `roygbv`;

function part1(input) {
    let curLoc = 0, steps = 0;

    for (let i = 0; i < input.length; i++) {
        steps += dist(pattern[curLoc], input[i]);
        curLoc = pattern.indexOf(input[i]);
    }

    return steps;
}

function part2(input) {
    return part1(rearrange(input.split('')));
}

const buildBuckets = (input) => {
    return input.reduce((buckets, line) => buckets.set(line, (buckets.get(line) || 0) + 1), new Map());
};

const dist = (cur, next) => {
    let curLoc = pattern.indexOf(cur);
    let nextLoc = pattern.indexOf(next);
    if (nextLoc - curLoc > 0) {
        return nextLoc - curLoc;
    } else if (nextLoc - curLoc < 0) {
        return (pattern.length - curLoc) + nextLoc;
    } else {
        return 6;
    }
};

function rearrange(input) {
    let output = "", curLoc = 'r';
    let buckets = buildBuckets(input);
    for (let i = 0; i < input.length; i++) {
        let best = '', bestDist = -1;   
        buckets.forEach((value, key) => {
            let d = dist(curLoc, key);
            if (d > bestDist) {
                bestDist = dist(curLoc, key);
                best = key;
            }
        });
        let toAdd = buckets.get(best);
        output += best.repeat(toAdd);
        buckets.delete(best);
    }
    // console.log(`output: ${output}`);

    return output;
}

console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));