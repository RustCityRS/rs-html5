// 858 f.efl, g.ftb, bootstrap.bml (module 198)
export class LocShape {
    declare static WALL_STRAIGHT: number;
    declare static WALL_DIAGONALCORNER: number;
    declare static WALL_L: number;
    declare static WALL_SQUARECORNER: number;
    declare static WALL_DIAGONAL: number;
    declare static WALLDECOR_STRAIGHT_NOOFFSET: number;
    declare static WALLDECOR_STRAIGHT_OFFSET: number;
    declare static WALLDECOR_DIAGONAL_OFFSET: number;
    declare static WALLDECOR_DIAGONAL_NOOFFSET: number;
    declare static WALLDECOR_DIAGONAL_BOTH: number;
    declare static ROOF_STRAIGHT: number;
    declare static ROOF_DIAGONAL_WITH_ROOFEDGE: number;
    declare static ROOF_DIAGONAL: number;
    declare static ROOF_L_CONCAVE: number;
    declare static ROOF_L_CONVEX: number;
    declare static ROOF_FLAT: number;
    declare static ROOFEDGE_STRAIGHT: number;
    declare static ROOFEDGE_DIAGONALCORNER: number;
    declare static ROOFEDGE_L: number;
    declare static ROOFEDGE_SQUARECORNER: number;
    declare static CENTREPIECE_STRAIGHT: number;
    declare static CENTREPIECE_DIAGONAL: number;
    declare static GROUNDDECOR: number;
    static isWall(shape) {
        return (shape >= LocShape.WALL_STRAIGHT && shape <= LocShape.WALL_SQUARECORNER) || shape === LocShape.WALL_DIAGONAL;
    }
    static isWallDecor(shape) {
        return shape >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && shape <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }
    static isRoof(shape) {
        return shape >= LocShape.ROOF_STRAIGHT && shape <= LocShape.ROOFEDGE_SQUARECORNER;
    }
    static isRoofEdge(shape) {
        return shape >= LocShape.ROOFEDGE_STRAIGHT && shape <= LocShape.ROOFEDGE_SQUARECORNER;
    }
    static isWallDecorOffset(shape) {
        return shape === LocShape.WALLDECOR_STRAIGHT_OFFSET || shape === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }
    static member2359(shape) {
        return (
            shape === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            shape === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            shape === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }
    static isCentrepiece(shape) {
        return shape === LocShape.CENTREPIECE_STRAIGHT || shape === LocShape.CENTREPIECE_DIAGONAL;
    }
    static getLayer(shape) {
        if (shape <= LocShape.WALL_SQUARECORNER) {
            return 0;
        }
        if (shape <= LocShape.WALLDECOR_DIAGONAL_BOTH) {
            return 1;
        }
        if (shape <= LocShape.ROOFEDGE_SQUARECORNER) {
            return 2;
        }
        return 3;
    }
    static member2362(n, k, t, s, u) {
        if (u === undefined) {
            u = {};
        }
        let h = 0,
            g = 0;
        let j = 0,
            i = 0;
        let r = 0;
        let m = (k * Math.PI) / 2;
        if (LocShape.isWallDecor(n)) {
            if (n === LocShape.WALLDECOR_STRAIGHT_OFFSET) {
                if (t !== -1) {
                    r = t + 1;
                } else {
                    r = 65;
                }
                h = r * b[k];
                g = r * e[k];
            } else if (n === LocShape.WALLDECOR_DIAGONAL_OFFSET || s) {
                if (t !== -1) {
                    r = t / 2 + 1;
                } else {
                    r = 33;
                }
                h = r * c[k];
                g = r * a[k];
            }
            if (LocShape.member2359(n)) {
                if (n === LocShape.WALLDECOR_DIAGONAL_NOOFFSET) {
                    m += Math.PI;
                }
                const q = 180,
                    o = -180;
                j = q * Math.cos(-m) - o * Math.sin(-m);
                i = q * Math.sin(-m) + o * Math.cos(-m);
                m += Math.PI / 4;
            }
        }
        if (n === LocShape.CENTREPIECE_DIAGONAL) {
            m += Math.PI / 4;
        }
        u.member2363 = m;
        u.member2364 = h + j;
        u.member2365 = g + i;
        return u;
    }
}
LocShape.WALL_STRAIGHT = 0;
LocShape.WALL_DIAGONALCORNER = 1;
LocShape.WALL_L = 2;
LocShape.WALL_SQUARECORNER = 3;
LocShape.WALL_DIAGONAL = 9;
LocShape.WALLDECOR_STRAIGHT_NOOFFSET = 4;
LocShape.WALLDECOR_STRAIGHT_OFFSET = 5;
LocShape.WALLDECOR_DIAGONAL_OFFSET = 6;
LocShape.WALLDECOR_DIAGONAL_NOOFFSET = 7;
LocShape.WALLDECOR_DIAGONAL_BOTH = 8;
LocShape.ROOF_STRAIGHT = 12;
LocShape.ROOF_DIAGONAL_WITH_ROOFEDGE = 13;
LocShape.ROOF_DIAGONAL = 14;
LocShape.ROOF_L_CONCAVE = 15;
LocShape.ROOF_L_CONVEX = 16;
LocShape.ROOF_FLAT = 17;
LocShape.ROOFEDGE_STRAIGHT = 18;
LocShape.ROOFEDGE_DIAGONALCORNER = 19;
LocShape.ROOFEDGE_L = 20;
LocShape.ROOFEDGE_SQUARECORNER = 21;
LocShape.CENTREPIECE_STRAIGHT = 10;
LocShape.CENTREPIECE_DIAGONAL = 11;
LocShape.GROUNDDECOR = 22;
var b = [1, 0, -1, 0],
    e = [0, -1, 0, 1];
var c = [1, -1, -1, 1],
    a = [-1, -1, 1, 1];
