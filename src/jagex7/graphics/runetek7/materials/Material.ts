// 858 f.dys, g.fhv, bootstrap.hc (module 146)
import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap, type HeapBlock, type PackedField } from '../../../core/memory/BufferHeap';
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

let a: number | undefined;

export class Material {
    readonly member679: HeapBlock;

    constructor(raw: MaterialRaw | undefined, data?: Uint32Array) {
        if (a === undefined) {
            a = BufferHeap.member34(c);
        }
        if (raw !== undefined) {
            this.member679 = BufferHeap.allocate(a);
            BufferHeap.member37(c, this.member679);
            this.init(raw);
        } else if (data !== undefined) {
            this.member679 = BufferHeap.allocate(data.byteLength);
            BufferHeap.uints.set(data, this.member679.wordOffset);
        } else {
            throw new Error('1288 ');
        }
    }

    set(e: PackedField, d: number) {
        e.buffer[this.member679.wordOffset + e.wordOffset] = d;
    }

    get(d: PackedField) {
        return d.buffer[this.member679.wordOffset + d.wordOffset];
    }

    init(d: MaterialRaw) {
        this.set(c.materialID, d.getID());
        this.set(c.size, d.getSize());
        this.set(c.member1361, d.hasDiffuseMap() ? 1 : 0);
        this.set(c.member1362, d.hasSpecularMap() ? 1 : 0);
        this.set(c.member1363, d.hasTextureFlag4() ? 1 : 0);
        this.set(c.member1364, d.hasBloomMap() ? 1 : 0);
        this.set(c.isCubemap, d.hasCubemap() ? 1 : 0);
        this.set(c.speedU, d.getSpeedU() / 64);
        this.set(c.speedV, d.getSpeedV() / 64);
        this.set(c.member1366, d.isUnlit() ? 1 : 0);
        this.set(c.member1367, d.isEnvironmentMapped() ? 1 : 0);
        this.set(c.member1384, d.hasMaterialFlag4() ? 1 : 0);
        this.set(c.member1385, d.hasMaterialFlag8() ? 1 : 0);
        this.set(c.hdr, d.isHDR() ? 1 : 0);
        this.set(c.member1370, d.getSpecularParam1());
        this.set(c.member1371, d.getSpecularParam2());
        this.set(c.member1455, ((d.getColourSlot0() & 16777215) << 8) | ((d.getColourSlot0() >> 24) & 255));
        this.set(c.member1458, ((d.getColourSlot1() & 16777215) << 8) | ((d.getColourSlot1() >> 24) & 255));
        this.set(c.member1459, ((d.getColourSlot2() & 16777215) << 8) | ((d.getColourSlot2() >> 24) & 255));
        this.set(c.member1460, ((d.getColourSlot3() & 16777215) << 8) | ((d.getColourSlot3() >> 24) & 255));
        this.set(c.member1461, ((d.getColourSlot4() & 16777215) << 8) | ((d.getColourSlot4() >> 24) & 255));
        this.set(c.facetMode, d.getFacetMode());
        this.set(c.blendMode, d.getBlendMode());
        this.set(c.alphaMode, d.getAlphaMode());
        this.set(c.member1381, d.getAlphaThreshold());
        this.set(c.repeatS, d.getRepeatS());
        this.set(c.repeatT, d.getRepeatT());
        this.set(c.member1456, d.isHighDetail() ? 0 : 1);
        this.set(c.member1457, 0);
        this.set(c.member1462, d.hasLegacyMaterial() ? 1 : 0);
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
