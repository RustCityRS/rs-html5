// 858 bootstrap.bks (module 371)
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { SequencePlayback } from './SequencePlayback';
import { SequenceRequest } from './SequenceRequest';
import { SequenceConstants } from './SequenceConstants';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { SoundShape } from '../audio/SoundShape';
export class AnimationWrapper {
    member4248: SequenceRequest = undefined;
    seq: number = -1;
    member4250: any = null;
    declare member4233: any;
    declare member4234: number;
    declare member4236: boolean;
    declare member4239: boolean;
    declare member4251: any;
    declare member4252: any;
    declare member4253: boolean;
    declare member4254: boolean;
    declare member4255: number;
    declare member4256: any;
    declare member4258: any;
    declare member4259: any;
    constructor(b) {
        this.member4233 = AnimationConstants.member368;
        this.member4234 = 0;
        this.member4236 = false;
        this.member4239 = false;
        this.member4251 = null;
        this.member4252 = null;
        this.member4253 = false;
        this.member4254 = false;
        this.member4255 = -1;
        this.member4256 = AnimationWrapper.prototype.member4257;
        this.member4258 = undefined;
        this.member4259 = undefined;
        this.member4260(b);
    }
    member4261() {
        return this.seq;
    }
    member4262() {
        return this.member4250;
    }
    member4263(b) {
        this.member4253 = b;
    }
    member4264() {
        return this.member4253;
    }
    isLoaded() {
        if (this.member4259 !== undefined) {
            return this.member4259.member4265(this);
        }
        return this.member4266();
    }
    member4266() {
        return this.member4250 !== null && this.member4251 !== null && this.member4252 !== null;
    }
    member4267() {
        if (this.member4259 !== undefined) {
            this.member4259.member4268(this);
            this.member4259 = undefined;
        }
    }
    build(g, j, b, i, d, h) {
        if (!this.member4266()) {
            if (this.member4250 === null) {
                this.member4270(g);
                if (this.member4250 === null) {
                    return false;
                }
            }
            const e = this.member4250.member2888();
            if (e !== undefined) {
                const c = e.member2894();
                if (c === null) {
                    return false;
                }
                this.member4248.member4227(c);
            }
            this.member4271(j, b, i, d, h);
        }
        return this.isLoaded();
    }
    member4270(b) {
        this.member4250 = b.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, this.seq);
    }
    member4271(g, b, e, c, d) {
        if (this.member4251 !== null && this.member4252 !== null) {
            return;
        }
        this.member4251 = this.member4250.member2910(g, b, e, c);
        if (this.member4251 === null) {
            return;
        }
        if (this.member4252 === null) {
            this.member4252 = SequencePlayback({
                member4232: this.member4251.member2004(),
                member4233: this.member4233,
                member4234: this.member4234,
                member4235: d,
                member4236: this.member4236,
                member4237: this.member4250.member2897(),
                member4238: this.member4250.member2900(),
                member4239: this.member4239
            });
        }
    }
    member2902() {
        if (this.member4250 === null) {
            return -1;
        }
        return this.member4250.member2902();
    }
    member1999() {
        if (this.member4254) {
            return true;
        }
        if (this.member4252 === null) {
            return false;
        }
        return this.member4252.member1999();
    }
    reset(c, b) {
        if (this.member4252 !== null) {
            this.member4252.reset(c, b);
        }
    }
    member4240() {
        this.member4252.member4240();
    }
    member4230() {
        return this.member4252.member4230();
    }
    member4231(b) {
        this.member4252.member4231(b);
    }
    isModifiesAlpha() {
        if (this.member4251 === null) {
            return false;
        }
        return this.member4251.isModifiesAlpha();
    }
    member4260(b) {
        if (b.member4272 === undefined) {
            b.member4272 = 0;
        }
        if (b.member4233 === undefined) {
            b.member4233 = AnimationConstants.member368;
        }
        if (b.member4236 === undefined) {
            b.member4236 = false;
        }
        if (b.member4239 === undefined) {
            b.member4239 = false;
        }
        if (b.id !== this.seq) {
            this.seq = b.id;
            this.member4270(b.configProvider);
            this.member4234 = b.member4272;
            this.member4233 = b.member4233;
            this.member4239 = b.member4239;
            this.member4236 = b.member4236;
            this.member4267();
            if (b.member4259 !== undefined) {
                this.member4259 = b.member4259;
                this.member4259.member4273(this);
            }
        }
        let c = 0;
        if (b.member4224 !== undefined) {
            c = b.member4224;
        }
        this.member4248 = new SequenceRequest(c, undefined);
        if (b.member4274 !== undefined) {
            this.member4275(b.member4274, b.member4276);
        }
    }
    member4277(d, c, b) {
        if (this.member4251 === null) {
            return;
        }
        this.reset(d, c);
        this.member4267();
        if (b !== undefined) {
            this.member4259 = b;
            this.member4259.member4273(this);
        }
    }
    update(c, b) {
        if (this.member4252 === null) {
            return;
        }
        if (this.member4250.member2901() === SequenceConstants.member2819) {
            if (b > 0) {
                this.member4254 = true;
                return;
            }
        }
        if (this.member4250.member2901() === SequenceConstants.member2817) {
            if (b > 0) {
                this.member4252.member4241(c);
            } else {
                this.member4252.member4231(0);
            }
        }
        this.member4252.update(c);
        if (!this.member4252.member2000()) {
            this.member4278();
        }
    }
    member4278() {
        const e = this.member4252.member2001();
        if (e !== this.member4255) {
            let b = this.member4255;
            let o = false;
            while (!o) {
                ++b;
                if (b >= e) {
                    o = true;
                }
                const g = this.member4250.member2896();
                if (this.member4250 === null || g === null || b >= g.length || g[b] === undefined) {
                    continue;
                }
                const n = g[b][0];
                let d = n >> 8;
                const m = (n >> 5) & 7;
                const c = n & 31;
                if (g[b].length > 1) {
                    const j = Math.floor(Math.random() * g[b].length);
                    if (j > 0) {
                        d = g[b][j];
                    }
                }
                const k = this.member4250.member2904();
                const h = k === null ? 255 : k[b];
                const i = this.member4250.member2905(b);
                if (this.member4258 !== undefined) {
                    if (this.member4258.member4279 === undefined || this.member4258.member4279()) {
                        this.member4256.call(
                            this.member4258,
                            d,
                            m,
                            h,
                            this.member4250.member2906(),
                            c,
                            this,
                            this.member4251,
                            this.member4252,
                            i
                        );
                    }
                } else {
                    this.member4256(d, m, h, this.member4250.member2906(), c, this, this.member4251, this.member4252, i);
                }
            }
        }
        this.member4255 = e;
    }
    member4257(k, c, g, e, m, d, b, i, h) {
        const j = e != -1 ? (g * e) / 100 : g;
        SoundSystem.playSound(
            SoundType.member3755,
            k,
            c,
            j,
            SubBussType.GENERAL_ANIMATION_SUB,
            SoundShape.member3893,
            undefined,
            null,
            0,
            h
        );
    }
    member4275(b, c) {
        this.member4256 = b;
        this.member4258 = c;
    }
    member1998(c, b) {
        if (!this.isLoaded()) {
            throw new Error('890 ');
        }
        this.member4248.member4228(b);
        this.member4251.member1998(this.member4252, c, this.member4248);
    }
    member4280(b) {
        if (this.isLoaded() && !this.member4252.member2000()) {
            return true;
        }
        if (b > 0) {
            if (this.member4250.member2901() === SequenceConstants.member2816) {
                return false;
            }
        } else if (this.member4250.member2902() === SequenceConstants.member2820) {
            return false;
        }
        return true;
    }
    member4281() {
        if (this.member4250 === null) {
            return false;
        }
        return this.member4250.member2902() === SequenceConstants.member2821;
    }
}
