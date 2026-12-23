// 858 f.efl, g.ftb, bootstrap.bml (module 198)
const WALL_X = [1, 0, -1, 0];
const WALL_Z = [0, -1, 0, 1];
const DIAGONAL_X = [1, -1, -1, 1];
const DIAGONAL_Z = [-1, -1, 1, 1];

interface LocPlacement {
    rotation: number;
    offsetX: number;
    offsetZ: number;
}

export class LocShape {
    static readonly WALL_STRAIGHT = 0;
    static readonly WALL_DIAGONALCORNER = 1;
    static readonly WALL_L = 2;
    static readonly WALL_SQUARECORNER = 3;
    static readonly WALLDECOR_STRAIGHT_NOOFFSET = 4;
    static readonly WALLDECOR_STRAIGHT_OFFSET = 5;
    static readonly WALLDECOR_DIAGONAL_OFFSET = 6;
    static readonly WALLDECOR_DIAGONAL_NOOFFSET = 7;
    static readonly WALLDECOR_DIAGONAL_BOTH = 8;
    static readonly WALL_DIAGONAL = 9;
    static readonly CENTREPIECE_STRAIGHT = 10;
    static readonly CENTREPIECE_DIAGONAL = 11;
    static readonly ROOF_STRAIGHT = 12;
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE = 13;
    static readonly ROOF_DIAGONAL = 14;
    static readonly ROOF_L_CONCAVE = 15;
    static readonly ROOF_L_CONVEX = 16;
    static readonly ROOF_FLAT = 17;
    static readonly ROOFEDGE_STRAIGHT = 18;
    static readonly ROOFEDGE_DIAGONALCORNER = 19;
    static readonly ROOFEDGE_L = 20;
    static readonly ROOFEDGE_SQUARECORNER = 21;
    static readonly GROUNDDECOR = 22;

    static isWall(shape: number): boolean {
        return (shape >= LocShape.WALL_STRAIGHT && shape <= LocShape.WALL_SQUARECORNER) || shape === LocShape.WALL_DIAGONAL;
    }

    static isWallDecor(shape: number): boolean {
        return shape >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && shape <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    static isRoof(shape: number): boolean {
        return shape >= LocShape.ROOF_STRAIGHT && shape <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    static isRoofEdge(shape: number): boolean {
        return shape >= LocShape.ROOFEDGE_STRAIGHT && shape <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    static isWallDecorOffset(shape: number): boolean {
        return shape === LocShape.WALLDECOR_STRAIGHT_OFFSET || shape === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    static isDiagonalWallDecor(shape: number): boolean {
        return (
            shape === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            shape === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            shape === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    static isCentrepiece(shape: number): boolean {
        return shape === LocShape.CENTREPIECE_STRAIGHT || shape === LocShape.CENTREPIECE_DIAGONAL;
    }

    static getLayer(shape: number): number {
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

    static getModelShape(shape: number): number {
        if (shape === LocShape.CENTREPIECE_DIAGONAL) {
            return LocShape.CENTREPIECE_STRAIGHT;
        }
        return LocShape.isWallDecor(shape) ? LocShape.WALLDECOR_STRAIGHT_NOOFFSET : shape;
    }

    static getPlacement(
        shape: number,
        angle: number,
        wallWidth: number,
        offsetDiagonal: boolean,
        out: Partial<LocPlacement> = {}
    ): LocPlacement {
        let rotation = (angle * Math.PI) / 2;
        let wallX = 0,
            wallZ = 0;
        let diagonalX = 0,
            diagonalZ = 0;
        if (LocShape.isWallDecor(shape)) {
            if (shape === LocShape.WALLDECOR_STRAIGHT_OFFSET) {
                const distance = wallWidth !== -1 ? wallWidth + 1 : 65;
                wallX = distance * WALL_X[angle];
                wallZ = distance * WALL_Z[angle];
            } else if (shape === LocShape.WALLDECOR_DIAGONAL_OFFSET || offsetDiagonal) {
                const distance = wallWidth !== -1 ? wallWidth / 2 + 1 : 33;
                wallX = distance * DIAGONAL_X[angle];
                wallZ = distance * DIAGONAL_Z[angle];
            }
            if (LocShape.isDiagonalWallDecor(shape)) {
                if (shape === LocShape.WALLDECOR_DIAGONAL_NOOFFSET) {
                    rotation += Math.PI;
                }
                // Diagonal decorations pivot around a point offset from the tile centre.
                const pivotX = 180,
                    pivotZ = -180;
                diagonalX = pivotX * Math.cos(-rotation) - pivotZ * Math.sin(-rotation);
                diagonalZ = pivotX * Math.sin(-rotation) + pivotZ * Math.cos(-rotation);
                rotation += Math.PI / 4;
            }
        }
        if (shape === LocShape.CENTREPIECE_DIAGONAL) {
            rotation += Math.PI / 4;
        }

        out.rotation = rotation;
        out.offsetX = wallX + diagonalX;
        out.offsetZ = wallZ + diagonalZ;
        return out as LocPlacement;
    }
}
