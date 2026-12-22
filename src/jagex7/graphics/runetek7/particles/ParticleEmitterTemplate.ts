// 858 f.ees, g.fpz, bootstrap.byr (module 85)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ParticleConstants } from './ParticleConstants';
const d = {
    myID: {
        type: BufferHeap.member13,
        member38: BufferHeap.UINT32_MAX
    },
    member626: {
        type: BufferHeap.member10,
        member38: 0
    },
    member627: {
        type: BufferHeap.member10,
        member38: 0
    },
    member628: {
        type: BufferHeap.member10,
        member38: 0
    },
    member629: {
        type: BufferHeap.member10,
        member38: 0
    },
    member630: {
        type: BufferHeap.member10,
        member38: 0
    },
    member631: {
        type: BufferHeap.member10,
        member38: 0
    },
    member632: {
        type: BufferHeap.member13,
        member38: 0
    },
    member633: {
        type: BufferHeap.member10,
        member38: 0
    },
    member634: {
        type: BufferHeap.member10,
        member38: 0
    },
    member635: {
        type: BufferHeap.member10,
        member38: 0
    },
    member636: {
        type: BufferHeap.member10,
        member38: 0
    },
    member637: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member638: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member639: {
        type: BufferHeap.member10,
        member38: ParticleConstants.member620
    },
    member640: {
        type: BufferHeap.member10,
        member38: 0
    },
    member641: {
        type: BufferHeap.member10,
        member38: 0
    },
    member642: {
        type: BufferHeap.member10,
        member38: 0
    },
    member643: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member644: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member645: {
        type: BufferHeap.member13,
        member38: 0
    },
    member646: {
        type: BufferHeap.member13,
        member38: 0
    },
    member647: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_TRUE
    },
    member648: {
        type: BufferHeap.member13,
        member38: BufferHeap.UINT32_MIN
    },
    member649: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member650: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    textureID: {
        type: BufferHeap.member12,
        member38: -1
    },
    member652: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_TRUE
    },
    member653: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_TRUE
    },
    member654: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_FALSE
    },
    member655: {
        type: BufferHeap.member10,
        member38: 0
    },
    member656: {
        type: BufferHeap.member10,
        member38: 0
    },
    member657: {
        type: BufferHeap.member10,
        member38: 0
    },
    member658: {
        type: BufferHeap.member10,
        member38: 0
    },
    member659: {
        type: BufferHeap.member10,
        member38: 0
    },
    member660: {
        type: BufferHeap.member10,
        member38: 0
    },
    member661: {
        type: BufferHeap.member10,
        member38: 0
    },
    member662: {
        type: BufferHeap.member10,
        member38: 0
    },
    member663: {
        type: BufferHeap.member10,
        member38: 0
    },
    member664: {
        type: BufferHeap.member10,
        member38: 0
    },
    member665: {
        type: BufferHeap.member10,
        member38: 0
    },
    member666: {
        type: BufferHeap.member10,
        member38: 0
    },
    member667: {
        type: BufferHeap.member10,
        member38: 0
    },
    member668: {
        type: BufferHeap.member10,
        member38: 0
    },
    member669: {
        type: BufferHeap.member10,
        member38: 0
    },
    member670: {
        type: BufferHeap.member10,
        member38: 0
    },
    member671: {
        type: BufferHeap.member10,
        member38: 0
    },
    member672: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member673: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member674: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member675: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member676: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    member677: {
        type: BufferHeap.member10,
        member38: 0
    }
};
// BufferHeap.member39 fills in the array offsets and typed data view.
interface EmitterArrayLayout {
    type: typeof BufferHeap.member12;
    member38: number;
    member40?: number;
    member41?: number;
    member42?: number;
    member36?: number;
    buffer?: Int32Array;
}
const c: { member678: EmitterArrayLayout } = {
    member678: {
        type: BufferHeap.member12,
        member38: -1,
        member40: undefined
    }
};
let a = undefined;
export class ParticleEmitterTemplate {
    declare member679: any;
    constructor(e) {
        if (a === undefined) {
            BufferHeap.member39(c);
            a = BufferHeap.member34(d, c);
        }
        if (e.myID !== undefined) {
            c.member678.member36 = 0;
            if (e.member678 !== undefined) {
                c.member678.member36 = e.member678.length;
            }
            this.member679 = BufferHeap.member43(a, c);
            BufferHeap.member37(d, this.member679);
            BufferHeap.member44(c, this.member679);
            this.init(e);
        } else if (e.member680 !== undefined) {
            this.member679 = BufferHeap.allocate(e.member680.byteLength);
            BufferHeap.uints.set(e.member680, this.member679.wordOffset);
        } else {
            throw new Error('1617 ' + e.myID);
        }
    }
    set(g, e) {
        g.buffer[this.member679.wordOffset + g.wordOffset] = e;
    }
    get(e) {
        return e.buffer[this.member679.wordOffset + e.wordOffset];
    }
    init(g) {
        this.set(d.myID, g.myID);
        this.set(d.member626, g.member626);
        this.set(d.member627, g.member627);
        this.set(d.member628, g.member628);
        this.set(d.member629, g.member629);
        this.set(d.member630, g.member630);
        this.set(d.member631, g.member631);
        this.set(d.member632, g.member632);
        this.set(d.member633, g.member633);
        this.set(d.member634, g.member634);
        this.set(d.member635, g.member635);
        this.set(d.member636, g.member636);
        if (g.member637 !== undefined) {
            this.set(d.member637, g.member637);
        } else {
            this.set(d.member637, d.member637.member38);
        }
        if (g.member638 !== undefined) {
            this.set(d.member638, g.member638 / 50);
        } else {
            this.set(d.member638, d.member638.member38 / 50);
        }
        this.set(d.member639, g.member639);
        this.set(d.member640, g.member640);
        this.set(d.member641, g.member641);
        this.set(d.member642, g.member642);
        if (g.member643 !== undefined) {
            this.set(d.member643, g.member643);
        } else {
            this.set(d.member643, d.member643.member38);
        }
        if (g.member644 !== undefined) {
            this.set(d.member644, g.member644);
        } else {
            this.set(d.member644, d.member644.member38);
        }
        this.set(d.member645, g.member645);
        this.set(d.member646, g.member646);
        this.set(d.member647, g.member647 ? 1 : 0);
        if (g.member648 !== undefined) {
            this.set(d.member648, g.member648);
        } else {
            this.set(d.member648, d.member648.member38);
        }
        if (g.member649 !== undefined) {
            this.set(d.member649, g.member649);
        } else {
            this.set(d.member649, d.member649.member38);
        }
        if (g.member650 !== undefined) {
            this.set(d.member650, g.member650);
        } else {
            this.set(d.member650, d.member650.member38);
        }
        this.set(d.textureID, g.textureID);
        this.set(d.member652, g.member652 ? 1 : 0);
        this.set(d.member653, g.member653 ? 1 : 0);
        this.set(d.member654, g.member654 ? 1 : 0);
        this.set(d.member655, g.member655);
        this.set(d.member656, g.member656);
        this.set(d.member657, g.member657);
        this.set(d.member658, g.member658);
        this.set(d.member659, g.member659);
        if (g.member678 !== undefined) {
            const h = BufferHeap.uints[this.member679.wordOffset + c.member678.member41];
            for (let e = 0; e < g.member678.length; e++) {
                c.member678.buffer[this.member679.wordOffset + h + e] = g.member678[e];
            }
        }
        this.set(d.member660, (g.member645 >> 24) & 255);
        this.set(d.member661, (g.member646 >> 24) & 255);
        this.set(d.member662, this.get(d.member661) - this.get(d.member660));
        this.set(d.member663, (g.member645 >> 16) & 255);
        this.set(d.member664, (g.member646 >> 16) & 255);
        this.set(d.member665, this.get(d.member664) - this.get(d.member663));
        this.set(d.member666, (g.member645 >> 8) & 255);
        this.set(d.member667, (g.member646 >> 8) & 255);
        this.set(d.member668, this.get(d.member667) - this.get(d.member666));
        this.set(d.member669, (g.member645 >> 0) & 255);
        this.set(d.member670, (g.member646 >> 0) & 255);
        this.set(d.member671, this.get(d.member670) - this.get(d.member669));
        if (g.member648 !== undefined) {
            if (g.member648 === g.member645 && g.member648 === g.member646) {
                this.set(d.member648, d.member648.member38);
            } else {
                this.set(
                    d.member672,
                    ((((g.member648 >> 24) & 255) - (this.get(d.member660) + this.get(d.member662) / 2)) / g.member649) * 50
                );
                this.set(
                    d.member673,
                    ((((g.member648 >> 16) & 255) - (this.get(d.member663) + this.get(d.member665) / 2)) / g.member649) * 50
                );
                this.set(
                    d.member674,
                    ((((g.member648 >> 8) & 255) - (this.get(d.member666) + this.get(d.member668) / 2)) / g.member649) * 50
                );
                this.set(
                    d.member675,
                    ((((g.member648 >> 0) & 255) - (this.get(d.member669) + this.get(d.member671) / 2)) / g.member650) * 50
                );
            }
        }
        if (g.member637 !== undefined) {
            this.set(d.member676, ((g.member637 - (g.member635 + (g.member636 - g.member635) / 2)) / g.member638) * 50);
        } else {
            this.set(d.member676, d.member676.member38);
        }
        if (g.member643 !== undefined) {
            this.set(d.member677, ((g.member643 - (g.member641 + (g.member642 - g.member641) / 2)) / g.member644) * 50);
        } else {
            this.set(d.member677, d.member677.member38);
        }
    }
    serialize() {
        return new Uint32Array(
            BufferHeap.buffer.slice(this.member679.wordOffset * 4, this.member679.wordOffset * 4 + this.member679.byteLength)
        );
    }
    member682() {
        return this.get(d.myID);
    }
    member683() {
        return this.get(d.member626);
    }
    member684() {
        return this.get(d.member627);
    }
    member685() {
        return this.get(d.member628);
    }
    member686() {
        return this.get(d.member629);
    }
    member687() {
        return this.get(d.member630) + Math.random() * (this.get(d.member631) - this.get(d.member630));
    }
    member688() {
        return this.get(d.member632);
    }
    member689() {
        return this.get(d.member633) + Math.random() * (this.get(d.member634) - this.get(d.member633));
    }
    member690() {
        return this.get(d.member635) + Math.random() * (this.get(d.member636) - this.get(d.member635));
    }
    member691() {
        return this.get(d.member637);
    }
    member692() {
        return this.get(d.member638);
    }
    member693() {
        return this.get(d.member639);
    }
    member694() {
        return this.get(d.member640);
    }
    member695() {
        return this.get(d.member641) + Math.random() * (this.get(d.member642) - this.get(d.member641));
    }
    member696() {
        return this.get(d.member643);
    }
    member697() {
        return this.get(d.member644);
    }
    member698() {
        return this.get(d.member641);
    }
    member699() {
        return this.get(d.member642);
    }
    member700() {
        return this.get(d.member647) === 1;
    }
    getMaterialID() {
        return this.get(d.textureID);
    }
    member702() {
        return this.get(d.member654) === 1;
    }
    member703() {
        return this.get(d.member649);
    }
    member704() {
        return this.get(d.member650);
    }
    member705() {
        return this.get(d.member655) + Math.random() * (this.get(d.member656) - this.get(d.member655));
    }
    member706() {
        const e = this.get(d.member657);
        const h = this.get(d.member658);
        if (e === h) {
            return e;
        } else {
            const g = this.get(d.member659);
            if (g === 0) {
                return e + Math.random() * (h - e);
            } else {
                return e + Math.floor(Math.random() * (g + 1)) * ((h - e) / g);
            }
        }
    }
    member707() {
        return BufferHeap.uints[this.member679.wordOffset + c.member678.member42];
    }
    member708(e) {
        return c.member678.buffer[BufferHeap.uints[this.member679.wordOffset + c.member678.member41] + this.member679.wordOffset + e];
    }
    member709() {
        if (this.get(d.member647)) {
            const e = Math.random();
            return (
                ((this.get(d.member660) + Math.floor(e * this.get(d.member662))) << 24) |
                ((this.get(d.member663) + Math.floor(e * this.get(d.member665))) << 16) |
                ((this.get(d.member666) + Math.floor(e * this.get(d.member668))) << 8) |
                ((this.get(d.member669) + Math.floor(e * this.get(d.member671))) << 0)
            );
        } else {
            return (
                ((this.get(d.member660) + Math.floor(Math.random() * this.get(d.member662))) << 24) |
                ((this.get(d.member663) + Math.floor(Math.random() * this.get(d.member665))) << 16) |
                ((this.get(d.member666) + Math.floor(Math.random() * this.get(d.member668))) << 8) |
                ((this.get(d.member669) + Math.floor(Math.random() * this.get(d.member671))) << 0)
            );
        }
    }
    member710() {
        return this.get(d.member672);
    }
    member711() {
        return this.get(d.member673);
    }
    member712() {
        return this.get(d.member674);
    }
    member713() {
        return this.get(d.member675);
    }
    member714() {
        return this.get(d.member676);
    }
    member715() {
        return this.get(d.member677);
    }
}
