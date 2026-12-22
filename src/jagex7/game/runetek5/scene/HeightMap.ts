// 858 bootstrap.bpz (module 497)
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
export function HeightMap(data) {
    const HeightMap = {} as {
        member4646: (z?: any, y?: any, x?: any, v?: any, u?: any) => any;
        member4086: (A?: any, y?: any, x?: any, v?: any, u?: any) => any;
        getFineWaterDepth: (y?: any, v?: any, u?: any) => any;
        getHeightMap: (level?: any, tileX?: any, tileZ?: any) => any;
        member8211: (A?: any, x?: any, z?: any, v?: any) => boolean;
        member4133: (x?: any, u?: any, J?: any, y?: any, z?: any, D?: any) => void;
        member4134: (x?: any, u?: any, J?: any, y?: any, z?: any, D?: any) => void;
    };
    let squares = null;
    let squaresMinX, squaresMaxX;
    let squaresMinZ, squaresMaxZ;
    if (
        data.squares !== undefined &&
        data.squaresMinX !== undefined &&
        data.squaresMaxX !== undefined &&
        data.squaresMinZ !== undefined &&
        data.squaresMaxZ !== undefined
    ) {
        squares = data.squares;
        squaresMinX = data.squaresMinX;
        squaresMaxX = data.squaresMaxX;
        squaresMinZ = data.squaresMinZ;
        squaresMaxZ = data.squaresMaxZ;
    } else {
        throw new Error('1335 ');
    }
    HeightMap.member4646 = function (z, y, x, v, u) {
        return e(z, y * MapConstants.FINE_PER_TILE, x * MapConstants.FINE_PER_TILE, v, u);
    };
    const h = HeightMap.member4646;
    HeightMap.member4086 = function (A, y, x, v, u) {
        if (
            !adjustFineForMapBoundary(
                Math.floor(y / MapConstants.FINE_PER_SQUARE),
                Math.floor(x / MapConstants.FINE_PER_SQUARE),
                y % MapConstants.FINE_PER_SQUARE,
                x % MapConstants.FINE_PER_SQUARE
            )
        ) {
            return -1;
        }
        let square = squares[d.squareX - squaresMinX];
        if (square === undefined) {
            return -1;
        }
        square = square[d.squareZ - squaresMinZ];
        if (square === undefined) {
            return -1;
        }
        return square.member4086(A, d.localFineX, d.localFineZ, v, u);
    };
    var e = HeightMap.member4086;
    HeightMap.getFineWaterDepth = function (y, v, u) {
        if (
            !adjustFineForMapBoundary(
                Math.floor(v / MapConstants.FINE_PER_SQUARE),
                Math.floor(u / MapConstants.FINE_PER_SQUARE),
                v % MapConstants.FINE_PER_SQUARE,
                u % MapConstants.FINE_PER_SQUARE
            )
        ) {
            return -1;
        }
        let x = squares[d.squareX - squaresMinX];
        if (x === undefined) {
            return -1;
        }
        x = x[d.squareZ - squaresMinZ];
        if (x === undefined) {
            return -1;
        } else {
            return x.getFineWaterDepth(y, d.localFineX, d.localFineZ);
        }
    };
    HeightMap.getHeightMap = function (level, tileX, tileZ) {
        const squareX = Math.floor((tileX * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (squareX < squaresMinX || squareX > squaresMaxX) {
            return null;
        }
        const squareZ = Math.floor((tileZ * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (squareZ < squaresMinZ || squareZ > squaresMaxZ) {
            return null;
        }
        const square = squares[squareX - squaresMinX][squareZ - squaresMinZ];
        if (square === undefined) {
            return null;
        } else {
            return square.getHeightMap(level);
        }
    };
    const a = HeightMap.getHeightMap;
    var d = {
        squareX: 0,
        squareZ: 0,
        localFineX: 0,
        localFineZ: 0
    };
    var adjustFineForMapBoundary = function (squareX, squareZ, localFineX, localFineZ) {
        let inBounds = false;
        if (squareX > squaresMaxX) {
            inBounds = true;
            squareX--;
            localFineX = MapConstants.FINE_PER_SQUARE;
        } else if (squareX < squaresMinX) {
            inBounds = true;
            squareX++;
            localFineX = -1;
        }
        if (squareZ > squaresMaxZ) {
            inBounds = true;
            squareZ--;
            localFineZ = MapConstants.FINE_PER_SQUARE;
        } else if (squareZ < squaresMinZ) {
            inBounds = true;
            squareZ++;
            localFineZ = -1;
        }
        if (!inBounds) {
            const outSquare = squares[squareX - squaresMinX][squareZ - squaresMinZ];
            if (
                outSquare === undefined ||
                outSquare.getTerrain() === undefined ||
                (outSquare.getTerrain() !== null && outSquare.getTerrain().member4650())
            ) {
                if (localFineX === 0) {
                    squareX--;
                    localFineX = MapConstants.FINE_PER_SQUARE;
                } else if (localFineX === MapConstants.FINE_PER_SQUARE - 1) {
                    squareX++;
                    localFineX = -1;
                }
                if (localFineZ === 0) {
                    squareZ--;
                    localFineZ = MapConstants.FINE_PER_SQUARE;
                } else if (localFineZ === MapConstants.FINE_PER_SQUARE - 1) {
                    squareZ++;
                    localFineZ = -1;
                }
            }
        }
        let square = squares[squareX - squaresMinX];
        if (square === undefined) {
            return false;
        }
        square = square[squareZ - squaresMinZ];
        if (square === undefined) {
            return false;
        }
        d.squareX = squareX;
        d.squareZ = squareZ;
        d.localFineX = localFineX;
        d.localFineZ = localFineZ;
        return true;
    };
    const q = new Float32Array(3);
    const o = new Float32Array(3);
    const s = new Float32Array(3);
    const r = function (v, x, y, u) {
        mat4.multiplyVec3(x, v);
        v[1] = e(y, v[0], v[2], u);
        if (v[1] === -1) {
            return false;
        }
        return true;
    };
    HeightMap.member8211 = function (A, x, z, v) {
        const maxPoint = x.getMaxPoint(),
            minPoint = x.getMinPoint();
        vec3.set(minPoint, o);
        if (!r(o, z, A, v)) {
            return false;
        }
        ((s[0] = minPoint[0]), (s[1] = minPoint[1]), (s[2] = maxPoint[2]));
        if (!r(s, z, A, v)) {
            return false;
        }
        ((q[0] = maxPoint[0]), (q[1] = minPoint[1]), (q[2] = minPoint[2]));
        if (!r(q, z, A, v)) {
            return false;
        }
        vec3.subtract(q, o, q);
        vec3.subtract(s, o, s);
        vec3.cross(s, q, o);
        vec3.normalize(q);
        vec3.normalize(o);
        vec3.normalize(s);
        ((z[0] = q[0]), (z[1] = q[1]), (z[2] = q[2]), (z[3] = 0));
        ((z[4] = o[0]), (z[5] = o[1]), (z[6] = o[2]), (z[7] = 0));
        ((z[8] = s[0]), (z[9] = s[1]), (z[10] = s[2]), (z[11] = 0));
        return true;
    };
    HeightMap.member4133 = function (x, u, J, y, z, D) {
        const E = Math.floor((u * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (E < squaresMinX || E > squaresMaxX) {
            return;
        }
        const C = Math.floor((J * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (C < squaresMinZ || C > squaresMaxZ) {
            return;
        }
        const I = u - E * MapConstants.TILES_PER_SQUARE,
            G = u + y - E * MapConstants.TILES_PER_SQUARE;
        const H = J - C * MapConstants.TILES_PER_SQUARE,
            F = J + z - C * MapConstants.TILES_PER_SQUARE;
        const B = squares[E - squaresMinX][C - squaresMinZ];
        if (B !== undefined) {
            B.member4133(x, I, H, y, z, D);
        }
        let A = false;
        if (G >= MapConstants.TILES_PER_SQUARE && E + 1 <= squaresMaxX && squares[E - squaresMinX + 1][C - squaresMinZ] !== undefined) {
            squares[E - squaresMinX + 1][C - squaresMinZ].member4133(
                x,
                0,
                J % MapConstants.TILES_PER_SQUARE,
                G - MapConstants.TILES_PER_SQUARE,
                z,
                D
            );
            A = true;
        }
        let v = false;
        if (F >= MapConstants.TILES_PER_SQUARE && C + 1 <= squaresMaxZ && squares[E - squaresMinX][C - squaresMinZ + 1] !== undefined) {
            squares[E - squaresMinX][C - squaresMinZ + 1].member4133(
                x,
                u % MapConstants.TILES_PER_SQUARE,
                0,
                y,
                F - MapConstants.TILES_PER_SQUARE,
                D
            );
            v = true;
        }
        if (A && v && squares[E - squaresMinX + 1][C - squaresMinZ + 1] !== undefined) {
            squares[E - squaresMinX + 1][C - squaresMinZ + 1].member4133(
                x,
                0,
                0,
                G - MapConstants.TILES_PER_SQUARE,
                F - MapConstants.TILES_PER_SQUARE,
                D
            );
        }
    };
    HeightMap.member4134 = function (x, u, J, y, z, D) {
        const E = Math.floor((u * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (E < squaresMinX || E > squaresMaxX) {
            return;
        }
        const C = Math.floor((J * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (C < squaresMinZ || C > squaresMaxZ) {
            return;
        }
        const I = u - E * MapConstants.TILES_PER_SQUARE,
            G = u + y - E * MapConstants.TILES_PER_SQUARE;
        const H = J - C * MapConstants.TILES_PER_SQUARE,
            F = J + z - C * MapConstants.TILES_PER_SQUARE;
        const B = squares[E - squaresMinX][C - squaresMinZ];
        if (B !== undefined) {
            B.member4134(x, I, H, y, z, D);
        }
        let A = false;
        if (G >= MapConstants.TILES_PER_SQUARE && E + 1 <= squaresMaxX && squares[E - squaresMinX + 1][C - squaresMinZ] !== undefined) {
            squares[E - squaresMinX + 1][C - squaresMinZ].member4134(
                x,
                0,
                J % MapConstants.TILES_PER_SQUARE,
                G - MapConstants.TILES_PER_SQUARE,
                z,
                D
            );
            A = true;
        }
        let v = false;
        if (F >= MapConstants.TILES_PER_SQUARE && C + 1 <= squaresMaxZ && squares[E - squaresMinX][C - squaresMinZ + 1] !== undefined) {
            squares[E - squaresMinX][C - squaresMinZ + 1].member4134(
                x,
                u % MapConstants.TILES_PER_SQUARE,
                0,
                y,
                F - MapConstants.TILES_PER_SQUARE,
                D
            );
            v = true;
        }
        if (A && v && squares[E - squaresMinX + 1][C - squaresMinZ + 1] !== undefined) {
            squares[E - squaresMinX + 1][C - squaresMinZ + 1].member4134(
                x,
                0,
                0,
                G - MapConstants.TILES_PER_SQUARE,
                F - MapConstants.TILES_PER_SQUARE,
                D
            );
        }
    };
    data = undefined;
    return HeightMap;
}
