const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let topThree = [...new Map([...buildBuckets(input).entries()].sort((a, b) => b[1] - a[1]))].slice(0,3);
    return(topThree.reduce((acc, [key, value]) => acc * key, 1));
}

function part2(input) {
    let bottomThree = [...new Map([...buildBuckets(input).entries()].sort((a, b) => a[1] - b[1]))].slice(0,3);
    return(bottomThree.reduce((acc, [key, value]) => acc * key, 1));
}

function buildBuckets(input) {
    let buckets = new Map();
    input.map((line) => {
        if (buckets.has(line)) {
            buckets.set(line, buckets.get(line) + 1);
        } else {
            buckets.set(line, 1);
        }
    });
    return buckets;
}

console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));