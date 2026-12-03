const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let grid = input.split('\n').map(line => line.split(''));
    console.log(grid)

    let squares = 0;
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            if (grid[y][x] === '#') {
                for (x2 = x+1; x2 < grid[0].length; x2++) {
                    if (grid[y][x2] === '#') {
                        let space = x2 - x;
                        if (y+space < grid.length) {
                            if (grid[y+space][x] === '#' && grid[y+space][x2] === '#') {
                                squares++;
                            }
                        }
                    }
                }
            }
        }
    }

    return squares;
}

function part2(input) {
    return "tbd";
}

console.log("Part 1 - " + part1(input));
// console.log("Part 2 - " + part2(testInput));