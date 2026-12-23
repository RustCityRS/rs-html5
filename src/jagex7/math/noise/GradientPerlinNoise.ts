// 858 bootstrap.bdr (module 394)
export class GradientPerlinNoise {
    static member4587(count: number, _seed: number, frequency: number): number[] {
        const values = new Array<number>(count);
        const permutation = createPermutation();
        for (let index = 0; index < count; index++) {
            values[index] = sample(permutation, (index / count) * frequency, 0.6, 0.8);
        }
        return values;
    }

    static member4588(_first: number, _second: number, _third: number): void {}
}

function createPermutation(): number[] {
    const permutation = new Array<number>(512);
    for (let i = 0; i < 255; i++) {
        permutation[i] = i;
    }
    for (let i = 0; i < 255; i++) {
        const last = 255 - i;
        const index = Math.floor(Math.random() * last);
        const value = permutation[index];
        permutation[index] = permutation[last];
        permutation[last] = permutation[511 - i] = value;
    }
    return permutation;
}

function sample(permutation: number[], x: number, y: number, z: number): number {
    const cellX = Math.floor(x) & 255;
    const cellY = Math.floor(y) & 255;
    const cellZ = Math.floor(z) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    z -= Math.floor(z);
    const u = fade(x);
    const v = fade(y);
    const w = fade(z);
    const a = permutation[cellX] + cellY;
    const aa = permutation[a] + cellZ;
    const ab = permutation[a + 1] + cellZ;
    const b = permutation[cellX + 1] + cellY;
    const ba = permutation[b] + cellZ;
    const bb = permutation[b + 1] + cellZ;
    const noise = lerp(
        w,
        lerp(
            v,
            lerp(u, gradient(permutation[aa], x, y, z), gradient(permutation[ba], x - 1, y, z)),
            lerp(u, gradient(permutation[ab], x, y - 1, z), gradient(permutation[bb], x - 1, y - 1, z))
        ),
        lerp(
            v,
            lerp(u, gradient(permutation[aa + 1], x, y, z - 1), gradient(permutation[ba + 1], x - 1, y, z - 1)),
            lerp(u, gradient(permutation[ab + 1], x, y - 1, z - 1), gradient(permutation[bb + 1], x - 1, y - 1, z - 1))
        )
    );
    return (1 + noise) / 2;
}

function fade(value: number): number {
    return value * value * value * (value * (value * 6 - 15) + 10);
}

function lerp(weight: number, start: number, end: number): number {
    return start + weight * (end - start);
}

function gradient(hash: number, x: number, y: number, z: number): number {
    const index = hash & 15;
    const u = index < 8 ? x : y;
    const v = index < 4 ? y : index === 12 || index === 14 ? x : z;
    return ((index & 1) === 0 ? u : -u) + ((index & 2) === 0 ? v : -v);
}
