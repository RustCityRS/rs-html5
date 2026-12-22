// 858 bootstrap.on (module 373)
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { AnimationWrapper } from './AnimationWrapper';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
const g = 0;
const b = 1;
const e = false;
export class AnimatedModel {
    declare configProvider: any;
    declare assetBuilder: any;
    declare member4299: LRUCache;
    declare member1728: AnimationBlender;
    declare member4239: any;
    declare member4233: any;
    declare member4274: any;
    declare member4276: any;
    declare member4300: any;
    declare member4301: number;
    declare member4302: boolean;
    declare member4303: AnimationWrapper;
    declare member4304: any;
    declare member4305: number;
    declare member4306: number;
    declare member4307: any;
    declare member4308: AnimationWrapper;
    declare member3405: ParticleSystem;
    declare member4236: any;
    declare member4309: boolean;
    declare member4310: any;
    declare member4311: any;
    declare member4312: any;
    declare member4313: any;
    declare member4234: number;
    constructor(configProvider, assetBuilder, k, i, n, j, h) {
        if (configProvider === undefined || assetBuilder === undefined) {
            throw new Error('1334 ');
        }
        this.configProvider = configProvider;
        this.assetBuilder = assetBuilder;
        this.member4299 = new LRUCache({
            cacheSize: 16
        });
        this.member1728 = new AnimationBlender();
        this.member4239 = k === undefined ? false : k;
        this.member4233 = AnimationConstants.member368;
        if (i !== undefined) {
            this.member4233 = i;
        }
        this.member4274 = n;
        this.member4276 = j;
        this.member4300 = null;
        this.member4301 = -1;
        this.member4302 = false;
        this.member4303 = null;
        this.member4304 = null;
        this.member4305 = -1;
        this.member4306 = 0;
        this.member4307 = undefined;
        this.member4308 = null;
        this.member3405 = null;
        this.member4236 = h === undefined ? false : h;
        this.member4309 = false;
        this.member4310 = null;
        this.member4311 = null;
        this.member4312 = null;
        this.member4313 = null;
        this.member4234 = 0;
    }
    member4314() {
        if (this.member4309) {
            return null;
        }
        return this.member4300;
    }
    member4315() {
        return this.member4303;
    }
    member4316() {
        return this.member4301 !== -1;
    }
    member4317() {
        return this.member4301;
    }
    member4318() {
        return this.member4304;
    }
    member4319() {
        return this.member4308;
    }
    member4320() {
        return this.member4305 !== -1;
    }
    member4321() {
        return this.member4305;
    }
    member4322() {
        return this.member3405;
    }
    member4323() {
        if (this.member4308 !== null) {
            this.member4308.member4267();
            this.member4308 = null;
        }
    }
    member4324() {
        this.member4323();
        this.member4305 = -1;
        this.member4306 = 0;
        this.member4307 = undefined;
    }
    member4325() {
        if (this.member4304 !== null) {
            return this.member4304;
        }
        return this.member4300;
    }
    member4326() {
        if (this.member4304 !== null) {
            return this.member4311;
        }
        return this.member4310;
    }
    setAnimation(i, j?: any, h?: any) {
        if (i === null) {
            this.member4324();
            c(this, null, null);
            this.member1728.member583();
            return false;
        }
        if (i === -1) {
            return false;
        }
        if (this.member4305 === i) {
            return true;
        }
        this.member4324();
        if (this.member4304 !== null && this.member4304.member4261() === i) {
            return false;
        }
        this.member4305 = i;
        this.member4306 = 0;
        this.member4307 = h;
        return true;
    }
    member4328(i, h?: any) {
        if (i === null) {
            this.member4303 = null;
            this.member4301 = -1;
            return;
        }
        if (i === -1) {
            return;
        }
        if (this.member4301 === i) {
            this.member4302 = h === true;
            return;
        }
        if (this.member4300 !== null && this.member4300.member4261() === i) {
            return;
        }
        this.member4303 = null;
        this.member4301 = i;
        this.member4302 = h === true;
        return;
    }
    member2662() {
        return (
            this.member4300 !== null ||
            this.member4303 !== null ||
            this.member4301 !== -1 ||
            this.member4304 !== null ||
            this.member4308 !== null ||
            this.member4305 !== -1
        );
    }
    member4329() {
        this.member4309 = true;
        this.member4303 = null;
        this.member4301 = -1;
        if (this.member4304 !== null) {
            this.member1728.member583();
        }
        c(this, null, null);
        this.member4324();
    }
    member4330(h, i) {
        return i + Math.pow(2, 33) * h;
    }
    member4331(h, i) {
        return this.member4299.find(this.member4330(h, i));
    }
    member4332(h, i) {
        this.member4299.put(h, 1, this.member4330(h.member4261(), i));
    }
    member4333(m, k, j, h) {
        if (this.member4301 !== -1 && this.member4303 === null) {
            var i = this.member4331(this.member4301, k);
            if (i !== null) {
                this.member4303 = i;
            } else {
                this.member4303 = new AnimationWrapper({
                    id: this.member4301,
                    configProvider: this.configProvider,
                    member4239: this.member4239,
                    member4274: this.member4274,
                    member4276: this.member4276,
                    member4233: this.member4233,
                    member4224: g,
                    member4236: this.member4236
                });
            }
            this.member4303.member4263(this.member4302);
        }
        if (this.member4303 !== null) {
            if (this.member4303.build(this.configProvider, this.assetBuilder, AssetPriority.member104, k, h, m)) {
                if (this.member4309 && (this.member4300 === null || this.member4300.member4261() !== this.member4303.member4261())) {
                    this.member4309 = false;
                }
                a(this, this.member4303, j);
                this.member4332(this.member4300, k);
                this.member4303 = null;
                this.member4301 = -1;
            }
        }
        if (this.member4305 !== -1 && this.member4308 === null) {
            var i = this.member4331(this.member4305, k);
            if (i !== null) {
                this.member4308 = i;
                this.member4308.member4277(m, this.member4306, this.member4307);
            } else {
                this.member4308 = new AnimationWrapper({
                    id: this.member4305,
                    configProvider: this.configProvider,
                    member4239: this.member4239,
                    member4274: this.member4274,
                    member4276: this.member4276,
                    member4233: this.member4233,
                    member4272: this.member4306,
                    member4224: b,
                    member4259: this.member4307
                });
            }
            this.member4308.member4263(false);
        }
        if (this.member4308 !== null) {
            if (this.member4308.build(this.configProvider, this.assetBuilder, AssetPriority.member104, k, h, m)) {
                this.member4308.update(m, false);
                if (!this.member4308.member4252.member2000()) {
                    c(this, this.member4308, j);
                    this.member4332(this.member4304, k);
                    this.member4324();
                    this.member1728.member583();
                }
            }
        }
    }
    build(j, rt7Core, i, h, _arg4?: unknown) {
        if (i !== this.member4312 || h !== this.member4313) {
            this.member4312 = i;
            this.member4313 = h;
            this.member4303 = null;
            this.member4323();
            if (!this.member4320() && this.member4304 !== null) {
                this.member4305 = this.member4304.member4261();
            }
            if (!this.member4316() && this.member4300 !== null) {
                this.member4301 = this.member4300.member4261();
                this.member4302 = this.member4300.member4264();
            } else if (!this.member4316()) {
                a(this, this.member4300, i);
            }
        }
        if (i !== null && i.member2101() !== undefined) {
            if (this.member3405 === null) {
                this.member3405 = new ParticleSystem({
                    rt7Core: rt7Core
                });
            }
        } else if (this.member3405 !== null) {
            this.member3405.destroy();
            this.member3405 = null;
        }
        if (h !== null && i !== null && (this.member4320() || this.member4316())) {
            this.member4333(j, h.member2198(), i, h);
            return (this.member4304 !== null && this.member4304.isLoaded()) || (this.member4300 !== null && this.member4300.isLoaded());
        }
        return true;
    }
    member4334(i, h) {
        if (this.member4304 !== null && this.member4304.isLoaded()) {
            if (this.member4234 > 0) {
                this.member4304.member4231(this.member4234);
            }
            this.member4234 = 0;
            this.member4304.update(i, h);
            if (this.member4304.member1999()) {
                this.member1728.member583();
                c(this, null, null);
            }
        }
        if (this.member4300 !== null && this.member4300.isLoaded()) {
            this.member4300.update(i, h);
            if (this.member4300.member1999()) {
                this.member4300.reset(i);
            }
        }
        return this.member4335();
    }
    member4335() {
        let i = false;
        if (this.member4300 !== null && this.member4300.isLoaded() && (this.member4304 === null || !this.member4300.member4264())) {
            this.member4300.member1998(this.member1728, false);
            i = true;
        }
        if (this.member4304 !== null && this.member4304.isLoaded()) {
            const h = this.member4300 !== null && !this.member4300.member4264();
            this.member4304.member1998(this.member1728, h);
            i = true;
        }
        if (i) {
            return this.member1728;
        } else {
            return null;
        }
    }
    member4336(i, h) {
        this.member4337(h);
        this.member4338(i);
    }
    member4337(h) {
        if (this.member3405 !== null && this.member4326() !== null && this.member4303 === null && this.member4308 === null) {
            this.member4326().member2128(this.member3405, h, this.member4335());
        }
    }
    member4339(j, h, i?: any) {
        if (this.member3405 !== null && this.member4326() !== null && this.member4303 === null && this.member4308 === null) {
            this.member3405.gatherDrawCommands(j, h, i);
        }
    }
    member4338(h) {
        if (this.member3405 !== null && this.member4326() !== null && this.member4303 === null && this.member4308 === null) {
            this.member3405.mainDraw(h);
        }
    }
    member4340() {
        let h = false;
        if (this.member4308 !== null && this.member4308.member4281()) {
            this.member4324();
            h = true;
        }
        if (this.member4304 !== null && this.member4304.member4281()) {
            c(this, null, null);
            this.member1728.member583();
            if (this.member4308 === null) {
                h = true;
            }
        }
        return h;
    }
    isModifiesAlpha() {
        if (this.member4304 !== null) {
            return this.member4304.isModifiesAlpha();
        }
        if (this.member4300 !== null) {
            return this.member4300.isModifiesAlpha();
        }
        return false;
    }
    member4341(h) {
        this.member4234 = h;
    }
    destroy() {
        if (this.member3405 !== null) {
            this.member3405.destroy();
            this.member3405 = null;
        }
        c(this, null, null);
        a(this, null, null);
    }
}
var a = function (h, j, i) {
    if (h.member3405 !== null) {
        h.member3405.member3424();
    }
    const k = h.member4310;
    h.member4300 = j;
    h.member4310 = i;
    if (i !== null) {
        i.incRefCount();
    }
    if (k !== null) {
        k.decRefCount();
    }
};
var c = function (h, j, i) {
    if (h.member3405 !== null) {
        h.member3405.member3424();
    }
    const k = h.member4311;
    h.member4304 = j;
    h.member4311 = i;
    if (i !== null) {
        i.incRefCount();
    }
    if (k !== null) {
        k.decRefCount();
    }
};
