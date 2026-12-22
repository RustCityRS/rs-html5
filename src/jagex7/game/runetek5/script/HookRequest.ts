// 858 bootstrap.gd (module 549)
export class HookRequest {
    member8695: boolean = false;
    member8696: boolean = false;
    declare member8697: any;
    declare member8698: any;
    declare member8699: any;
    declare member8700: any;
    declare member8701: any;
    declare member8702: any;
    declare member8703: any;
    declare member8704: any;
    declare member8705: any;
    declare member8706: any;
    declare member8707: any;
    declare member2145: any;
    declare hookDepth: any;
    constructor(c, d, n?: any, k?: any, m?: any, i?: any, b?: any, h?: any, g?: any, e?: any, o?: any, hookDepth?: any, q?: any, r?: any) {
        if (n !== undefined && k !== undefined && m !== undefined && i !== undefined && b !== undefined) {
            this.member8697 = n;
            this.member8698 = k;
            this.member8699 = m;
            this.member8700 = i;
            this.member8695 = b;
        } else if (n !== undefined && m !== undefined && i !== undefined && b !== undefined) {
            this.member8697 = n;
            this.member8698 = null;
            this.member8699 = m;
            this.member8700 = i;
            this.member8695 = b;
        } else if (n !== undefined && h !== undefined && g !== undefined) {
            this.member8697 = n;
            this.member8698 = null;
            this.member8701 = h;
            this.member8702 = g;
        } else if (n !== undefined && q !== undefined && r !== undefined) {
            this.member8697 = n;
            this.member8703 = q;
            this.member8704 = r;
        } else if (n !== undefined && e !== undefined && o !== undefined) {
            this.member8697 = n;
            this.member8698 = null;
            this.member8705 = e;
            this.member8706 = o;
        } else if (n !== undefined && k !== undefined) {
            this.member8697 = n;
            this.member8698 = k;
        } else if (n !== undefined) {
            this.member8697 = n;
            this.member8698 = null;
        }
        if (c === undefined || d === undefined) {
            throw new Error('1207 ');
        } else {
            this.member8707 = c;
            this.member2145 = d;
        }
        this.hookDepth = hookDepth;
    }
    member8709() {
        return this.member8707;
    }
    member8710() {
        return this.member8695;
    }
    member8711() {
        return this.member8696;
    }
    cancel() {
        this.member8696 = true;
    }
    member8712() {
        return this.member8697;
    }
    member8713() {
        return this.member8699;
    }
    member8714() {
        return this.member8700;
    }
    member8715() {
        return this.member8705;
    }
    member8716() {
        return this.member8698;
    }
    member8717() {
        return this.member8701;
    }
    member8718() {
        return this.member8702;
    }
    member8719() {
        return this.member8703;
    }
    member8720() {
        return this.member8704;
    }
    member8721() {
        return this.member8706;
    }
    member8722() {
        return this.hookDepth;
    }
    getTriggerId() {
        return this.member2145;
    }
}
