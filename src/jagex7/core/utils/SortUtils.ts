// 858 f.dkt, g.fcw, bootstrap.ot (module 165)
import type { NumericArray } from '../../glMatrix/NumericArray';

function swap(values: NumericArray, a: number, b: number): void {
    const value = values[a];
    values[a] = values[b];
    values[b] = value;
}

function quicksort(keys: NumericArray, values: NumericArray, extra: NumericArray | undefined, first: number, last: number): void {
    if (!(first < last)) {
        return;
    }
    const middle = Math.floor((first + last) / 2);
    const pivot = keys[middle];
    swap(keys, middle, last);
    const pivotValue = values[middle];
    swap(values, middle, last);
    const pivotExtra = extra?.[middle];
    if (extra !== undefined) {
        swap(extra, middle, last);
    }

    let split = first;
    const tieBreak = pivot === Number.MAX_VALUE ? 0 : 1;
    for (let index = first; index < last; index++) {
        if (keys[index] < pivot + (index & tieBreak)) {
            swap(keys, index, split);
            swap(values, index, split);
            if (extra !== undefined) {
                swap(extra, index, split);
            }
            split++;
        }
    }
    keys[last] = keys[split];
    keys[split] = pivot;
    values[last] = values[split];
    values[split] = pivotValue;
    if (extra !== undefined) {
        extra[last] = extra[split];
        extra[split] = pivotExtra;
    }
    quicksort(keys, values, extra, first, split - 1);
    quicksort(keys, values, extra, split + 1, last);
}

export class SortUtils {
    static member1785(keys: NumericArray, values: NumericArray, first: number, last: number): void {
        quicksort(keys, values, undefined, first, last);
    }

    static member1786(keys: NumericArray, values: NumericArray, extra: NumericArray, first: number, last: number): void {
        quicksort(keys, values, extra, first, last);
    }

    static member1787<T>(compare: (left: T, right: T) => number, values: T[], ...parallel: unknown[][]): void {
        const comparisons: number[] = [];
        values.sort((left, right) => {
            const order = compare(left, right);
            comparisons.push(order);
            return order;
        });
        for (const array of parallel) {
            let index = 0;
            array.sort(() => comparisons[index++]);
        }
    }
}
