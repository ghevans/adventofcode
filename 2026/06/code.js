const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let grid = buildGrid(buildMap(input));
    // printGrid(grid);
    return grid[Math.floor(grid.length/2)][Math.floor(grid[0].length/2)];
}

function buildMap(input) {
    let grid = new Map();
    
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

    return grid;
}

function buildGrid(nodes) {
    // Corners will always have only 2 neighbors
    const corner = [...nodes.keys()].find(k => nodes.get(k).size === 2);
    const visited = new Set([corner]);
    const rows = [[corner]];

    // Trace the top row along boundary nodes until the next corner
    let curr = corner;
    while (true) {
        const next = findNeighbor(nodes, curr, visited, 3);
        if (next === undefined) break;

        rows[0].push(next);
        visited.add(next);
        curr = next;

        // We've  hit the other corner
        if (nodes.get(curr).size === 2) 
            break;
    }

    // Build each row downward, going left->right until we've used the full grid
    while (visited.size < nodes.size) {
        let prevRow = rows[rows.length - 1];
        let nextRow = [];

        for (let node of prevRow) {
            let belowNode = findNeighbor(nodes, node, visited, 4); // size doesn't matter
            visited.add(belowNode);
            nextRow.push(belowNode);
        }

        rows.push(nextRow);
    }

    return rows;
}

function findNeighbor(grid, node, visited, size) {
  for (const neighbor of grid.get(node)) {
    if (!visited.has(neighbor) && grid.get(neighbor).size <= size) {
      return neighbor;
    }
  }
  return undefined;
}

function printGrid(grid) {
    // Draw grid with padding for different 
    const padWidth = Math.max(...[...grid.keys()].map(k => String(k).length));
    const pad = str => String(str).padStart(padWidth, ' ');

    let printedGrid = '';
    for (let i = 0; i < grid.length; i++) {
        let curRow = grid[i], curLine = '';
        for (let j = 0; j < curRow.length; j++) {
            curLine += pad(curRow[j]);
            curLine += (j < curRow.length-1) ? '--' : '';
        }
        curLine +='\n';
        printedGrid += curLine;
    }
    console.log(printedGrid)
}

function findLoc(grid, val) {
    for (let i = 0; i < grid.length; i++) {
        for(let j = 0; j < grid[0].length; j++) {
            if (grid[i][j] === val) {
                return [i,j];
            }
        }
    }
}

// The light with ID 1 goes at coordinates 47,30. (testData 11,20)
// The light with ID 2 goes at coordinates 29,59. (testData 10,22)
// The light with ID 3 goes at coordinates 56,35. (testData 12,22)
// Find where 2026 is (testData 7)

function part2(input) {
    let grid = buildGrid(buildMap(input));
    // console.log(grid);
    // printGrid(grid);
    let [loc1y, loc1x] = findLoc(grid,1);
    let [loc2y, loc2x] = findLoc(grid,2);
    let [loc3y, loc3x] = findLoc(grid,3);
    let [ansy, ansx] = findLoc(grid,2026);

    let deltaY12 = loc2y - loc1y, deltaX12 = loc2x - loc1x;
    let deltaY13 = loc3y - loc1y, deltaX13 = loc3x - loc1x;
    
    let [act1y, act1x] = [47,30];
    let [act2y, act2x] = [29,59];
    let [act3y, act3x] = [56,35];

    let actY12 = act2y - act1y, actX12 = act2x - act1x;
    let actY13 = act3y - act1y, actX13 = act3x - act1x;

    let det = (deltaY12 * deltaX13) - (deltaY13 * deltaX12)

    // Transformation coefficients
    const a = (actY12 * deltaX13 - actY13 * deltaX12) / det;
    const b = (deltaY12 * actY13 - deltaY13 * actY12) / det;
    const d = (actX12 * deltaX13 - actX13 * deltaX12) / det;
    const e = (deltaY12 * actX13 - deltaY13 * actX12) / det;

    let dyT = ansy - loc1y;
    let dxT = ansx - loc1x;

    const finalX = Math.round(act1y + a * dyT + b * dxT);
    const finalY = Math.round(act1x + d * dyT + e * dxT);

    return `${finalX},${finalY}`;
}


// console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));