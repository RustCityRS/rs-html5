// 858 f.dyv, g.eon, bootstrap.blm (module 71)
import type { RT7Core } from '../RT7Core';
import { QuadBuffers } from './QuadBuffers';

export class ScreenQuad {
    readonly rt7Core: typeof RT7Core;

    x: number;
    y: number;
    width: number;
    height: number;
    member493: number | undefined;
    member494: number | undefined;
    member495: number | undefined;
    member496: number | undefined;
    member491: WebGLBuffer | undefined;
    member492: WebGLBuffer | undefined;

    constructor(rt7Core: typeof RT7Core) {
        this.rt7Core = rt7Core;
    }

    set(i: number, h: number, width: number, height: number, c?: number, b?: number, k?: number, j?: number) {
        if (
            this.x !== i ||
            this.y !== h ||
            this.width !== width ||
            this.height !== height ||
            this.member493 !== c ||
            this.member494 !== b ||
            this.member495 !== k ||
            this.member496 !== j
        ) {
            this.member497();
            this.x = i;
            this.y = h;
            this.width = width;
            this.height = height;
            this.member493 = c;
            this.member494 = b;
            this.member495 = k;
            this.member496 = j;
            const d = QuadBuffers.member490(this.rt7Core, i, h, width, height, c, b, k, j);
            this.member491 = d.member491;
            this.member492 = d.member492;
        }
    }

    bind() {
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ARRAY_BUFFER, this.member491);
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ELEMENT_ARRAY_BUFFER, this.member492);
    }

    member497() {
        if (this.member491 !== undefined) {
            this.rt7Core.gl.deleteBuffer(this.member491);
        }
        if (this.member492 !== undefined) {
            this.rt7Core.gl.deleteBuffer(this.member492);
        }
        this.member491 = undefined;
        this.member492 = undefined;
    }
}
