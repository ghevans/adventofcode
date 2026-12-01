const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

const buildBuckets = (input) => {
    return input.reduce((buckets, line) => buckets.set(line, (buckets.get(line) || 0) + 1), new Map());
};

function part1(input) {
    return [...buildBuckets(input).entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0,3)
        .reduce((acc, [key]) => acc * key, 1);
}

function part2(input) {
    return [...buildBuckets(input).entries()]
        .sort((a, b) => a[1] - b[1])
        .slice(0,3)
        .reduce((acc, [key]) => acc * key, 1);
}

console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));