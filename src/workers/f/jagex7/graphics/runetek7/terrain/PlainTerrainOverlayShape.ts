// 858 obf: f.dog.b
const field_6330 = {
    // 858 obf: f.dog._bzo
    tileNormal: new Float32Array(3)
};
// 858 obf: f.dog.d
const field_6331 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_6331.length; var1++) {
    field_6331[var1] = new Array<{ tileNormal: Float32Array }>(3);
    field_6331[var1][0] = field_6330;
    for (let var2 = 1; var2 < field_6331[var1].length; var2++) {
        field_6331[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}

// 858 obf: f.dog.e
// 858 obf: f.dog
export const PlainTerrainOverlayShape = (arg0: {
    // 858 obf: f.id
    id: number;
}) => {
    const var1: { id?: number } = {};

    if (arg0.id === undefined) {
        throw new Error('1899 ');
    }
    const var2 = (var1.id = arg0.id);
    (
        var1 as typeof var1 & {
            getTriangles: (
                arg0: {
                    // 858 obf: f._wu
                    materialRgba: number;
                },
                arg1: number,
                arg2: number,
                arg3: {
                    interpolateCentreVertex: (
                        arg0: { materialRgba: number },
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: { tileNormal: Float32Array },
                        arg6: { materialRgba: number }
                    ) => void;
                    getSharedVertex: (
                        arg0: { tileNormal: Float32Array },
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: { materialRgba: number }
                    ) => void;
                }
            ) => { tileNormal: Float32Array }[][] | undefined;
        }
    ).getTriangles = (arg0, arg1: number, arg2: number, arg3) => {
        arg3.interpolateCentreVertex(arg0, arg1, arg2, 0, 0, field_6330, arg0);
        if ((arg0.materialRgba & 255) === 0) {
            return undefined;
        }
        arg3.getSharedVertex(field_6331[0][1], arg1, arg2, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[0][2], arg1 + 1, arg2, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[1][1], arg1 + 1, arg2, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[1][2], arg1 + 1, arg2 + 1, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[2][1], arg1 + 1, arg2 + 1, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[2][2], arg1, arg2 + 1, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[3][1], arg1, arg2 + 1, arg1, arg2, arg0);
        arg3.getSharedVertex(field_6331[3][2], arg1, arg2, arg1, arg2, arg0);
        return field_6331;
    };
    const var3 = (var1 as typeof var1 & { addTile: unknown }).addTile;
    (var1 as typeof var1 & { getDominantSource: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown }).getDominantSource = (
        arg0: unknown,
        arg1?: unknown,
        arg2?: unknown
    ) => {
        return arg0;
    };
    const var4 = (var1 as typeof var1 & { getDominantSource: unknown }).getDominantSource;
    return var1;
};
