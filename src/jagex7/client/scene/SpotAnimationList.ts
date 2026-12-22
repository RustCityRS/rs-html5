// 858 bootstrap.rf (module 707)
import { IndexedList } from '../../datastructure/IndexedList';
import { vec3 } from '../../glMatrix/vec3';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
export class SpotAnimationList {
    static init(k) {
        b = k;
    }
    static changeMainState(n, m) {
        let k = j.getFirst();
        while (k !== undefined) {
            k.destroy();
            k = j.getNext();
        }
        j.reset();
    }
    static mainDraw() {
        const gameCycle = b.gameStateManager.getGameCycle();
        let k = j.getFirst();
        while (k !== undefined) {
            k.build(gameCycle);
            if (k.member1999()) {
                k.destroy();
                j.remove();
            }
            k = j.getNext();
        }
    }
    static add(m) {
        if (
            m.entity === undefined ||
            m.member6315 === undefined ||
            m.member6322 === undefined ||
            m.member6331 === undefined ||
            m.member6323 === undefined ||
            m.member6332 === undefined ||
            m.member1788 === undefined ||
            m.level === undefined ||
            m.member4234 === undefined ||
            (m.entity !== null && m.slotID === undefined)
        ) {
            throw new Error('1354 ');
        }
        let k = null;
        const graphNode = new GraphNode();
        const activeWorld = b.sceneManager.getActiveWorld();
        if (m.entity === null) {
            if (activeWorld !== null) {
                k = activeWorld.getSceneRootNode();
            }
        } else {
            k = m.entity.getNode();
        }
        k.addChild(graphNode);
        m.client = b;
        m.parent = m.entity;
        m.world = activeWorld;
        m.node = graphNode;
        const o = SpotAnimation(m);
        graphNode.setEntity(o);
        if (m.entity === null) {
            j.member2038(o);
        } else {
            m.entity.member7705(o, m.slotID);
        }
    }
    static member6337(m) {
        if (
            m.entity === undefined ||
            m.member6315 === undefined ||
            m.member6322 === undefined ||
            m.member6331 === undefined ||
            m.member6323 === undefined ||
            m.member6332 === undefined ||
            m.member1788 === undefined ||
            m.level === undefined ||
            m.member4234 === undefined ||
            m.slotID === undefined
        ) {
            throw new Error('1355 ');
        }
        let k = true;
        const n = m.entity.member7704(m.slotID);
        if (n !== undefined && m.member6315 !== -1) {
            if (n.member8345() === m.member6315) {
                const configType = b.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, m.member6315);
                if (configType !== null && configType.member8347()) {
                    if (n.member2903() === AnimationConstants.member371 || n.member2903() === AnimationConstants.member373) {
                        k = false;
                    }
                }
            } else {
                const s = b.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, m.member6315);
                if (s !== null) {
                    const r = b.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, s.getSeq());
                    const o = n.member8350();
                    if (r !== null && o !== null) {
                        if (o.getPriority() > r.getPriority()) {
                            k = false;
                        }
                    }
                }
            }
        }
        if (k) {
            if (n !== undefined) {
                n.destroy();
                m.entity.member7705(undefined, m.slotID);
            }
            if (m.member6315 !== -1) {
                i(m);
            }
        }
    }
    static member7920(u, t, o, q, s, k, m, r, n) {
        d({
            member6315: u,
            member4234: o,
            member6322: 0,
            member6323: 0,
            member6331: t,
            level: m.getLevel(),
            member1788: q,
            member6332: k,
            entity: m,
            slotID: r,
            member4259: n
        });
    }
    static member9935(n, k) {
        let m = j.getFirst();
        while (m !== undefined) {
            if (m.member8346()) {
                m.getNode().getTranslation(g);
                if (g[0] === n && g[2] === k) {
                    return m;
                }
            }
            m = j.getNext();
        }
        return null;
    }
    static member6330(n, k) {
        const m = a(n, k);
        if (m !== null) {
            m.destroy();
            j.remove();
        }
    }
}
var b;
var j = new IndexedList();
var g = vec3.create();
const c = SpotAnimationList.init;
const h = SpotAnimationList.changeMainState;
var i = SpotAnimationList.add;
var d = SpotAnimationList.member6337;
var a = SpotAnimationList.member9935;
