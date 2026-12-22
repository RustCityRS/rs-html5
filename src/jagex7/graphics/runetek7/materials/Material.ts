// 858 f.dys, g.fhv, bootstrap.hc (module 146)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';
const c = {
    materialID: {
        type: BufferHeap.member12,
        member38: -1
    },
    size: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1361: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1362: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1363: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1364: {
        type: BufferHeap.member13,
        member38: 0
    },
    isCubemap: {
        type: BufferHeap.member13,
        member38: 0
    },
    speedU: {
        type: BufferHeap.member10,
        member38: 0
    },
    speedV: {
        type: BufferHeap.member10,
        member38: 0
    },
    member1366: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1367: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1384: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1385: {
        type: BufferHeap.member13,
        member38: 0
    },
    hdr: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1370: {
        type: BufferHeap.member10,
        member38: 0
    },
    member1371: {
        type: BufferHeap.member10,
        member38: 0
    },
    member1455: {
        type: BufferHeap.member13,
        member38: 0
    },
    facetMode: {
        type: BufferHeap.member13,
        member38: 0
    },
    blendMode: {
        type: BufferHeap.member13,
        member38: 0
    },
    alphaMode: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1381: {
        type: BufferHeap.member13,
        member38: 0
    },
    repeatS: {
        type: BufferHeap.member13,
        member38: 0
    },
    repeatT: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1456: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1457: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1458: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1459: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1460: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1461: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1462: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1463: {
        type: BufferHeap.member13,
        member38: 0
    },
    legacyWhiteness: {
        type: BufferHeap.member13,
        member38: 0
    },
    legacyBrightness: {
        type: BufferHeap.member13,
        member38: 0
    },
    member1464: {
        type: BufferHeap.member13,
        member38: 0
    }
};
let a = undefined;
export class Material {
    declare member679: any;
    constructor(e, d?: any) {
        if (a === undefined) {
            a = BufferHeap.member34(c);
        }
        if (e !== undefined) {
            this.member679 = BufferHeap.allocate(a);
            BufferHeap.member37(c, this.member679);
            this.init(e);
        } else if (d !== undefined) {
            this.member679 = BufferHeap.allocate(d.byteLength);
            BufferHeap.uints.set(d, this.member679.wordOffset);
        } else {
            throw new Error('1288 ');
        }
    }
    set(e, d) {
        e.buffer[this.member679.wordOffset + e.wordOffset] = d;
    }
    get(d) {
        return d.buffer[this.member679.wordOffset + d.wordOffset];
    }
    init(d) {
        this.set(c.materialID, d.getID());
        this.set(c.size, d.getSize());
        this.set(c.member1361, d.member1398() ? 1 : 0);
        this.set(c.member1362, d.member1399() ? 1 : 0);
        this.set(c.member1363, d.member1400() ? 1 : 0);
        this.set(c.member1364, d.member1401() ? 1 : 0);
        this.set(c.isCubemap, d.member1402() ? 1 : 0);
        this.set(c.speedU, d.member1404() / 64);
        this.set(c.speedV, d.member1405() / 64);
        this.set(c.member1366, d.member1406() ? 1 : 0);
        this.set(c.member1367, d.member1407() ? 1 : 0);
        this.set(c.member1384, d.member1408() ? 1 : 0);
        this.set(c.member1385, d.member1409() ? 1 : 0);
        this.set(c.hdr, d.isHDR() ? 1 : 0);
        this.set(c.member1370, d.member1411());
        this.set(c.member1371, d.member1412());
        this.set(c.member1455, ((d.member1413() & 16777215) << 8) | ((d.member1413() >> 24) & 255));
        this.set(c.member1458, ((d.member1014() & 16777215) << 8) | ((d.member1014() >> 24) & 255));
        this.set(c.member1459, ((d.member1015() & 16777215) << 8) | ((d.member1015() >> 24) & 255));
        this.set(c.member1460, ((d.member1013() & 16777215) << 8) | ((d.member1013() >> 24) & 255));
        this.set(c.member1461, ((d.member1414() & 16777215) << 8) | ((d.member1414() >> 24) & 255));
        this.set(c.facetMode, d.getFacetMode());
        this.set(c.blendMode, d.getBlendMode());
        this.set(c.alphaMode, d.getAlphaMode());
        this.set(c.member1381, d.member1418());
        this.set(c.repeatS, d.getRepeatS());
        this.set(c.repeatT, d.getRepeatT());
        this.set(c.member1456, d.isHighDetail() ? 0 : 1);
        this.set(c.member1457, 0);
        this.set(c.member1462, d.member1421() ? 1 : 0);
        this.set(c.member1463, (ColourUtils.member1441(d.getAverageColour()) << 8) | 255);
        this.set(c.legacyWhiteness, d.getSaturation());
        this.set(c.legacyBrightness, d.getLightness());
        this.set(c.member1464, d.isLowDetail() ? 1 : 0);
    }
    serialize() {
        return new Uint32Array(
            BufferHeap.buffer.slice(this.member679.wordOffset * 4, this.member679.wordOffset * 4 + this.member679.byteLength)
        );
    }
    getID() {
        return this.get(c.materialID);
    }
    getSize() {
        return this.get(c.size);
    }
    member1361() {
        return this.get(c.member1361) === 1;
    }
    member1362() {
        return this.get(c.member1362) === 1;
    }
    member1363() {
        return this.get(c.member1363) === 1;
    }
    member1364() {
        return this.get(c.member1364) === 1;
    }
    isCubemap() {
        return this.get(c.isCubemap) === 1;
    }
    member1404() {
        return this.get(c.speedU);
    }
    member1405() {
        return this.get(c.speedV);
    }
    member1465() {
        return this.get(c.member1366) === 1;
    }
    member1466() {
        return this.get(c.member1367) === 1;
    }
    member1467() {
        return this.get(c.member1384) === 1;
    }
    member1468() {
        return this.get(c.member1385) === 1;
    }
    isHdr() {
        return this.get(c.hdr) === 1;
    }
    member1411() {
        return this.get(c.member1370);
    }
    member1412() {
        return this.get(c.member1371);
    }
    member1470() {
        return this.get(c.member1455);
    }
    member1471() {
        return this.get(c.member1458);
    }
    member1472() {
        return this.get(c.member1459);
    }
    member1473() {
        return this.get(c.member1460);
    }
    member1474() {
        return this.get(c.member1461);
    }
    getFacetMode() {
        return this.get(c.facetMode);
    }
    getBlendMode() {
        return this.get(c.blendMode);
    }
    getAlphaMode() {
        return this.get(c.alphaMode);
    }
    member1418() {
        return this.get(c.member1381);
    }
    getRepeatS() {
        return this.get(c.repeatS);
    }
    getRepeatT() {
        return this.get(c.repeatT);
    }
    member1337() {
        return this.get(c.member1456) === 1;
    }
    member1475() {
        return this.get(c.member1457) === 1;
    }
    isLegacyMaterial() {
        return this.get(c.member1462) === 1;
    }
    member1476() {
        return this.get(c.member1463);
    }
    getSaturation() {
        return this.get(c.legacyWhiteness);
    }
    getLightness() {
        return this.get(c.legacyBrightness);
    }
    member1477() {
        return this.get(c.member1464) === 1;
    }
}
