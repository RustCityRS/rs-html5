// 858 bootstrap.vw (module 593)
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import type { InterfaceList } from '../../game/runetek5/config/iftype/InterfaceList';
import type { Component } from '../../game/runetek5/config/iftype/Component';

type PooledComponent = Component;
type ComponentConstructor = new (
    list: InterfaceList | undefined,
    interfaceId: number,
    parent: number,
    layer: number,
    staticId: number,
    type: number
) => PooledComponent;
type ComponentFactory = (type: number, clientCode: number) => ComponentConstructor;
type ComponentDecorator = (type: number, clientCode: number) => ((component: PooledComponent) => void) | undefined;

const b = false;
const e = 10;
const q = 5;
const d = 100;
const j = 500;
const g = 300;

export class ComponentPool {
    static member6988(x: InterfaceList, v: number, u: number, t: number, r: number, z: number): PooledComponent {
        if (o === undefined) {
            throw new Error('935 ');
        }
        if (o[z] === undefined) {
            throw new Error('936 ' + z);
        }
        const s = o[z];
        if (s.member9067[s.member9070] === undefined) {
            m(z);
            return ComponentPool.member6988(x, v, u, t, r, z);
        }
        const y = s.member9067[s.member9070];
        y.bindComponent(x, v, u, t, r);
        s.member9067[s.member9070++] = undefined;
        s.member9070 = s.member9070 % s.member9067.length;
        return y;
    }

    static member7459(r: Component) {
        i.member2698(r);
    }

    static member9065() {
        return i.getLength();
    }

    static init(getConstructor: ComponentFactory, getDecorator: ComponentDecorator) {
        o[ComponentType.LINE] = new ComponentBucket(e, getConstructor(ComponentType.LINE, 0), getDecorator(ComponentType.LINE, 0));
        o[ComponentType.MODEL] = new ComponentBucket(q, getConstructor(ComponentType.MODEL, 0), getDecorator(ComponentType.MODEL, 0));
        o[ComponentType.RECTANGLE] = new ComponentBucket(
            d,
            getConstructor(ComponentType.RECTANGLE, 0),
            getDecorator(ComponentType.RECTANGLE, 0)
        );
        o[ComponentType.SPRITE] = new ComponentBucket(j, getConstructor(ComponentType.SPRITE, 0), getDecorator(ComponentType.SPRITE, 0));
        o[ComponentType.TEXT] = new ComponentBucket(g, getConstructor(ComponentType.TEXT, 0), getDecorator(ComponentType.TEXT, 0));
        let u: ComponentBucket | undefined;
        for (let r = 0; r < o.length; r++) {
            if (o[r] === undefined) {
                continue;
            }
            u = o[r];
            for (let t = 0; t < u.member9066; t++) {
                u.member9067[t] = new u.member9068(undefined, -1, -1, -1, -1, r);
                if (u.member9069 !== undefined) {
                    u.member9069(u.member9067[t]);
                }
            }
        }
    }

    static service() {
        while (true) {
            const t = i.member2699();
            if (t === undefined) {
                break;
            }
            if (o === undefined) {
                throw new Error('939 ');
            }
            const s = t.member2776();
            if (o[s] === undefined) {
                throw new Error('940 ' + s);
            }
            const r = o[s];
            if (r.member9067[r.member9071] !== undefined) {
                continue;
            }
            t.member6909();
            r.member9067[r.member9071++] = t;
            r.member9071 = r.member9071 % r.member9067.length;
        }
    }
}
const o = new Array<ComponentBucket | undefined>(5);
const i = new ArrayQueue<PooledComponent>(false);

class ComponentBucket {
    member9067: (PooledComponent | undefined)[];
    member9070 = 0;
    member9071 = 0;

    constructor(
        readonly member9066: number,
        readonly member9068: ComponentConstructor,
        readonly member9069: ((component: PooledComponent) => void) | undefined
    ) {
        this.member9067 = new Array(member9066);
    }
}

function m(u: number) {
    if (o === undefined) {
        throw new Error('937 ');
    }
    if (o[u] === undefined) {
        throw new Error('938 ' + u);
    }
    const s = o[u];
    const t = new Array<PooledComponent | undefined>(s.member9066);
    s.member9067 = t.concat(s.member9067);
    for (let r = 0; r < s.member9066; r++) {
        s.member9067[r] = new s.member9068(undefined, -1, -1, -1, -1, u);
        if (s.member9069 !== undefined) {
            s.member9069(s.member9067[r]);
        }
    }
    s.member9070 = 0;
    s.member9071 = s.member9066;
    if (b) {
        console.debug('Extended pool size of type ' + u + ' to size ' + s.member9067.length);
    }
}
