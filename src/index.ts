import { merge } from "./merge.js";

const result = merge([0, 3, 6, 9], [0, 2, 4, 8], [10, 7, 5, 1, 0]);
console.log(result.join(", "));
