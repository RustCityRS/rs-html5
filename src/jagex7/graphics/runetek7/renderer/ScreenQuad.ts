// 858 f.dyv, g.eon, bootstrap.blm (module 71)
import { QuadBuffers } from './QuadBuffers';
export class ScreenQuad {
    declare rt7Core: any;
    declare x: any;
    declare y: any;
    declare width: any;
    declare height: any;
    declare member493: any;
    declare member494: any;
    declare member495: any;
    declare member496: any;
    declare member491: any;
    declare member492: any;
    constructor(rt7Core) {
        this.rt7Core = rt7Core;
    }
    set(i, h, width, height, c, b, k, j) {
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
