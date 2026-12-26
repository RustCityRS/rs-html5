import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { InventoryManager } from '../../../inventories/InventoryManager';

import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { PlayerEntity } from '../../../../../client/scene/entities/PlayerEntity';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../../constants/Priority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ParticleSystem } from '../../../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationBlender } from '../../../animation/AnimationBlender';
import { AnimationWrapper } from '../../../animation/AnimationWrapper';
import { AssetPriority } from '../../../assetbuilder/AssetPriority';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { Component } from '../Component';
import { ComponentModelType } from '../ComponentModelType';

// 858 obf: bootstrap.bpb
export interface IfModel extends Component {
    // 858 obf: bootstrap.bpb._kbf
    method_1554(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 858 obf: bootstrap.bpb._kbg
    method_1555(): void;

    // 858 obf: bootstrap.bpb._kcm
    method_1556(): void;

    // 858 obf: bootstrap.bpb._kcn
    decodeSpecific(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_1344: number; alpha: number };

    // 858 obf: bootstrap.bpb._vtq
    method_1711(arg0: number): void;

    // 858 obf: bootstrap.bpb._jol
    method_566(): number;

    // 858 obf: bootstrap.bpb._vtr
    method_1712(arg0: number): void;

    // 858 obf: bootstrap.bpb._vts
    method_1713(): number;

    // 858 obf: bootstrap.bpb._vtu
    method_1714(arg0: number): void;

    // 858 obf: bootstrap.bpb._vtv
    method_1715(): number;

    // 858 obf: bootstrap.bpb._vtx
    method_1716(arg0: Float32Array): void;

    // 858 obf: bootstrap.bpb._vtz
    method_1717(): Float32Array;

    // 858 obf: bootstrap.bpb._vua
    method_1718(): number;

    // 858 obf: bootstrap.bpb._vub
    method_1719(arg0: number): void;

    // 858 obf: bootstrap.bpb._vuc
    method_1720(): Float32Array;

    // 858 obf: bootstrap.bpb._vud
    method_1721(arg0: Float32Array): void;

    // 858 obf: bootstrap.bpb._vue
    method_1722(): number;

    // 858 obf: bootstrap.bpb._vug
    method_1723(arg0: number): void;

    // 858 obf: bootstrap.bpb._vuh
    method_1724(): number;

    // 858 obf: bootstrap.bpb._vui
    method_1725(arg0: number): void;

    // 858 obf: bootstrap.bpb._vuk
    method_1726(): boolean;

    // 858 obf: bootstrap.bpb._vul
    method_1727(arg0: boolean): void;

    // 858 obf: bootstrap.bpb._vun
    method_1728(): boolean;

    // 858 obf: bootstrap.bpb._vup
    method_1729(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 858 obf: bootstrap.bpb._vuq
    method_1730(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 858 obf: bootstrap.bpb._vur
    method_1731(): number;

    // 858 obf: bootstrap.bpb._vut
    method_1732(arg0: number): void;

    // 858 obf: bootstrap.bpb._vuu
    method_1733(): number;

    // 858 obf: bootstrap.bpb._vuw
    method_1734(arg0: number): void;

    // 858 obf: bootstrap.bpb._vuy
    method_1735(): number;

    // 858 obf: bootstrap.bpb._vva
    method_1736(arg0: number): void;

    // 858 obf: bootstrap.bpb._vvb
    method_1737(): number;

    // 858 obf: bootstrap.bpb._vvc
    method_1738(arg0: number): void;

    // 858 obf: bootstrap.bpb._vve
    method_1739(): boolean;

    // 858 obf: bootstrap.bpb._vvg
    method_1740(): unknown;

    // 858 obf: bootstrap.bpb._vvi
    method_1741(arg0: unknown): void;

    // 858 obf: bootstrap.bpb._hog
    method_1550(): number;

    // 858 obf: bootstrap.bpb._kdo
    method_1572(arg0: number): void;

    // 858 obf: bootstrap.bpb._kdq
    method_1573(): number;

    // 858 obf: bootstrap.bpb._kds
    method_1574(arg0: number): void;

    // 858 obf: bootstrap.bpb._kdx
    method_1577(): boolean;

    // 858 obf: bootstrap.bpb._kdz
    method_1578(arg0: boolean): void;

    // 858 obf: bootstrap.bpb._vvk
    method_1742(arg0: number): void;

    // 858 obf: bootstrap.bpb._vvl
    method_1743(): number;

    // 858 obf: bootstrap.bpb._vvn
    method_1744(): Float32Array;

    // 858 obf: bootstrap.bpb._vvo
    method_1745(arg0: Float32Array): void;

    // 858 obf: bootstrap.bpb._leg
    loadModel(arg0: number): Model | null;

    // 858 obf: bootstrap.bpb._vvq
    method_1746(arg0?: ModelRT7 | null | undefined): void;

    // 858 obf: bootstrap.bpb._vvs
    method_1747(arg0?: ModelRT7 | null | undefined): void;

    // 858 obf: bootstrap.bpb._vvu
    method_1748(): void;

    // 858 obf: bootstrap.bpb._vvw
    method_1749(): void;

    // 858 obf: bootstrap.bpb._vvx
    method_1750(arg0: unknown): boolean;

    // 858 obf: bootstrap.bpb._vvy
    method_1751(): boolean;

    // 858 obf: bootstrap.bpb._vwa
    method_1752(arg0: unknown, arg1: unknown): boolean;

    // 858 obf: bootstrap.bpb._vwc
    method_1753(arg0: unknown, arg1: PlayerEntity): boolean;

    // 858 obf: bootstrap.bpb._vwe
    method_1754(arg0: unknown): boolean;

    // 858 obf: bootstrap.bpb._vwf
    method_1755(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 858 obf: bootstrap.bpb._lel
    method_1600(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 858 obf: bootstrap.bpb._vwh
    method_1756(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 858 obf: bootstrap.bpb._meh
    method_1250(arg0: unknown): AnimationBlender | null;

    // 858 obf: bootstrap.bpb._mej
    method_1251(arg0: Float32Array, arg1: unknown): undefined;

    // 858 obf: bootstrap.bpb._vwj
    method_1757(arg0: unknown): void;

    // 858 obf: bootstrap.bpb._iv
    destroy(): void;
    // 858 obf: bootstrap.bpb._jli
    field_1150: number;
    // 858 obf: bootstrap.bpb._vrz
    field_1616: number;
    // 858 obf: bootstrap.bpb._vsb
    field_1617: number;
    // 858 obf: bootstrap.bpb._vsc
    field_1618: Float32Array;
    // 858 obf: bootstrap.bpb._vse
    field_1619: Float32Array;
    // 858 obf: bootstrap.bpb._vsf
    field_1620: number;
    // 858 obf: bootstrap.bpb._vsh
    field_1621: number;
    // 858 obf: bootstrap.bpb._iur
    field_1337: number;
    // 858 obf: bootstrap.bpb._vsj
    field_1622: boolean;
    // 858 obf: bootstrap.bpb._vsl
    field_1623: boolean;
    // 858 obf: bootstrap.bpb._vsn
    field_1624: unknown[] | null;
    // 858 obf: bootstrap.bpb._vsp
    field_1625: unknown[] | null;
    // 858 obf: bootstrap.bpb._vsq
    field_1626: unknown[] | null;
    // 858 obf: bootstrap.bpb._vsr
    field_1627: unknown[] | null;
    // 858 obf: bootstrap.bpb._vss
    field_1628: number;
    // 858 obf: bootstrap.bpb._vsu
    field_1629: number;
    // 858 obf: bootstrap.bpb._vsw
    field_1630: number;
    // 858 obf: bootstrap.bpb._vsx
    field_1631: number;
    // 858 obf: bootstrap.bpb._vsy
    field_1632: boolean;
    // 858 obf: bootstrap.bpb._vta
    field_1633: number;
    // 858 obf: bootstrap.bpb._kbt
    field_1566: number;
    // 858 obf: bootstrap.bpb._kbu
    field_1567: number;
    // 858 obf: bootstrap.bpb._kbx
    field_1569: boolean;
    // 858 obf: bootstrap.bpb._jtm
    field_840: ParticleSystem | null;
    // 858 obf: bootstrap.bpb._vtc
    field_1634: unknown;
    // 858 obf: bootstrap.bpb._vte
    field_1635: Float32Array;
    // 858 obf: bootstrap.bpb._vtg
    field_1636: boolean;
    // 858 obf: bootstrap.bpb._nk
    renderModel: ModelRT7 | null | undefined;
    // 858 obf: bootstrap.bpb._no
    sourceModel: Model | null;
    // 858 obf: bootstrap.bpb._vti
    field_1637: AnimationWrapper | null;
    // 858 obf: bootstrap.bpb._frq
    field_527: AnimationBlender;
    // 858 obf: bootstrap.bpb._vtk
    field_1638: ModelRT7 | null | undefined;
    // 858 obf: bootstrap.bpb._vtm
    field_1639: Model | null;
    // 858 obf: bootstrap.bpb._vtn
    field_1640: AnimationWrapper | null;
    // 858 obf: bootstrap.bpb._vtp
    field_1641: number;
}

// 858 obf: bootstrap.bpb

// 858 obf: bootstrap.bpb.c
const field_4083 = [
    {
        // 858 obf: bootstrap.bpb._pzg
        field_1615: -1
    },
    {
        // 858 obf: bootstrap.bpb._pzg
        field_1615: -1
    },
    {
        // 858 obf: bootstrap.bpb._pzg
        field_1615: -1
    }
];
// 858 obf: bootstrap.bpb.d
const field_4084 = 5;
// 858 obf: bootstrap.bpb.a
const field_4085 = 5;

// 858 obf: bootstrap.bpb.<init>
// 858 obf: bootstrap.bpb
export const IfModel = function IfModelInitializer(
    this: IfModel,
    arg0: unknown,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: Packet,
    arg8: unknown,
    arg9: unknown,
    arg10: number
): void {
    this.method_1555();
    BrowserRuntime.method_15(
        this,
        Component,
        arg0,
        arg1,
        arg2,
        arg3,
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9 as (arg0: number | string) => void,
        arg10
    );
} as {
    // 858 obf: bootstrap.bpb.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ): IfModel;

    // 858 obf: bootstrap.bpb.<init>
    (
        this: IfModel,
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ): void;
    // 858 obf: bootstrap.bpb.prototype
    prototype: Pick<
        IfModel,
        | 'method_1554'
        | 'method_1555'
        | 'method_1556'
        | 'decodeSpecific'
        | 'method_1711'
        | 'method_566'
        | 'method_1712'
        | 'method_1713'
        | 'method_1714'
        | 'method_1715'
        | 'method_1716'
        | 'method_1717'
        | 'method_1718'
        | 'method_1719'
        | 'method_1720'
        | 'method_1721'
        | 'method_1722'
        | 'method_1723'
        | 'method_1724'
        | 'method_1725'
        | 'method_1726'
        | 'method_1727'
        | 'method_1728'
        | 'method_1729'
        | 'method_1730'
        | 'method_1731'
        | 'method_1732'
        | 'method_1733'
        | 'method_1734'
        | 'method_1735'
        | 'method_1736'
        | 'method_1737'
        | 'method_1738'
        | 'method_1739'
        | 'method_1740'
        | 'method_1741'
        | 'method_1550'
        | 'method_1572'
        | 'method_1573'
        | 'method_1574'
        | 'method_1577'
        | 'method_1578'
        | 'method_1742'
        | 'method_1743'
        | 'method_1744'
        | 'method_1745'
        | 'loadModel'
        | 'method_1746'
        | 'method_1747'
        | 'method_1748'
        | 'method_1749'
        | 'method_1750'
        | 'method_1751'
        | 'method_1752'
        | 'method_1753'
        | 'method_1754'
        | 'method_1755'
        | 'method_1600'
        | 'method_1756'
        | 'method_1250'
        | 'method_1251'
        | 'method_1757'
        | 'destroy'
    >;
};
BrowserRuntime.method_14(Component, IfModel);
// 858 obf: bootstrap.bpb
class IfModelMethods {
    // 858 obf: bootstrap.bpb._kbf
    method_1554(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1495(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: bootstrap.bpb._kbg
    method_1555(this: IfModel): void {
        this.field_1150 = ComponentModelType.MODEL;
        this.field_1616 = -1;
        this.field_1617 = -1;
        this.field_1618 = new Float32Array(3);
        this.field_1619 = new Float32Array(3);
        this.field_1620 = 100;
        this.field_1621 = 0;
        this.field_1337 = 0;
        this.field_1622 = false;
        this.field_1623 = false;
        this.field_1624 = null;
        this.field_1625 = null;
        this.field_1626 = null;
        this.field_1627 = null;
        this.field_1628 = 0;
        this.field_1629 = 0;
        this.field_1630 = 0;
        this.field_1631 = 0;
        this.field_1632 = false;
        this.field_1633 = -1;
        this.field_1566 = -1;
        this.field_1567 = 0;
        this.field_1569 = false;
        this.field_840 = null;
        this.field_1634 = undefined;
        this.field_1635 = new Float32Array(2);
        this.field_1636 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_1637 = null;
        this.field_840 = null;
        this.field_527 = new AnimationBlender();
        this.field_1638 = null;
        this.field_1639 = null;
        this.field_1640 = null;
        this.field_1641 = -1;
    }

    // 858 obf: bootstrap.bpb._kcm
    method_1556(this: IfModel): void {
        this.method_1555();
        this.method_1496();
    }

    // 858 obf: bootstrap.bpb._kcn
    decodeSpecific(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_1344: number; alpha: number } {
        this.field_1150 = ComponentModelType.MODEL;
        this.field_1616 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_1632 = (var1 & 2) === 2;
        this.field_1622 = (var1 & 4) === 4;
        this.field_1623 = (var1 & 8) === 8;
        if (var2) {
            this.field_1619[0] = arg0.g2s();
            this.field_1619[1] = arg0.g2s();
            this.field_1618[0] = arg0.g2();
            this.field_1618[1] = arg0.g2();
            this.field_1618[2] = arg0.g2();
            this.field_1620 = arg0.g2();
        } else if (this.field_1632) {
            this.field_1619[0] = arg0.g2s();
            this.field_1619[1] = arg0.g2s();
            this.field_1619[2] = arg0.g2s();
            this.field_1618[0] = arg0.g2();
            this.field_1618[1] = arg0.g2();
            this.field_1618[2] = arg0.g2();
            this.field_1620 = arg0.g2s();
        }

        this.field_1633 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_1621 = arg0.g2();
        }
        if (arg3 !== 0) {
            this.field_1337 = arg0.g2();
        }
        return {
            field_1344: 0,
            alpha: 255
        };
    }

    // 858 obf: bootstrap.bpb._vtq
    method_1711(this: IfModel, arg0: number): void {
        if (this.field_1150 !== arg0) {
            this.method_1748();
            this.method_1747(null);
            this.field_1150 = arg0;
        }
    }

    // 858 obf: bootstrap.bpb._jol
    method_566(this: IfModel): number {
        return this.field_1150;
    }

    // 858 obf: bootstrap.bpb._vtr
    method_1712(this: IfModel, arg0: number): void {
        if (this.field_1616 !== arg0) {
            this.method_1748();
            this.method_1747(null);
            this.field_1616 = arg0;
        }
    }

    // 858 obf: bootstrap.bpb._vts
    method_1713(this: IfModel): number {
        return this.field_1616;
    }

    // 858 obf: bootstrap.bpb._vtu
    method_1714(this: IfModel, arg0: number): void {
        if (this.field_1617 !== arg0) {
            this.method_1748();
            this.method_1747(null);
            this.field_1617 = arg0;
        }
    }

    // 858 obf: bootstrap.bpb._vtv
    method_1715(this: IfModel): number {
        return this.field_1617;
    }

    // 858 obf: bootstrap.bpb._vtx
    method_1716(this: IfModel, arg0: Float32Array): void {
        this.field_1618 = arg0;
    }

    // 858 obf: bootstrap.bpb._vtz
    method_1717(this: IfModel): Float32Array {
        return this.field_1618;
    }

    // 858 obf: bootstrap.bpb._vua
    method_1718(this: IfModel): number {
        return this.field_1620;
    }

    // 858 obf: bootstrap.bpb._vub
    method_1719(this: IfModel, arg0: number): void {
        this.field_1620 = arg0;
    }

    // 858 obf: bootstrap.bpb._vuc
    method_1720(this: IfModel): Float32Array {
        return this.field_1619;
    }

    // 858 obf: bootstrap.bpb._vud
    method_1721(this: IfModel, arg0: Float32Array): void {
        this.field_1619 = arg0;
    }

    // 858 obf: bootstrap.bpb._vue
    method_1722(this: IfModel): number {
        return this.field_1621;
    }

    // 858 obf: bootstrap.bpb._vug
    method_1723(this: IfModel, arg0: number): void {
        this.field_1621 = arg0;
    }

    // 858 obf: bootstrap.bpb._vuh
    method_1724(this: IfModel): number {
        return this.field_1337;
    }

    // 858 obf: bootstrap.bpb._vui
    method_1725(this: IfModel, arg0: number): void {
        this.field_1337 = arg0;
    }

    // 858 obf: bootstrap.bpb._vuk
    method_1726(this: IfModel): boolean {
        return this.field_1622;
    }

    // 858 obf: bootstrap.bpb._vul
    method_1727(this: IfModel, arg0: boolean): void {
        this.field_1622 = arg0;
    }

    // 858 obf: bootstrap.bpb._vun
    method_1728(this: IfModel): boolean {
        return this.field_1623;
    }

    // 858 obf: bootstrap.bpb._vup
    method_1729(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_4085) {
            return;
        }
        if (this.field_1624 === null) {
            this.field_1624 = new Array<unknown>(field_4085);
            this.field_1625 = new Array<unknown>(field_4085);
        }
        this.field_1624[arg0] = arg1;
        this.field_1625![arg0] = arg2;
        this.method_1748();
    }

    // 858 obf: bootstrap.bpb._vuq
    method_1730(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_4084) {
            return;
        }
        if (this.field_1626 === null) {
            this.field_1626 = new Array<unknown>(field_4084);
            this.field_1627 = new Array<unknown>(field_4084);
        }
        this.field_1626[arg0] = arg1;
        this.field_1627![arg0] = arg2;
        this.method_1748();
    }

    // 858 obf: bootstrap.bpb._vur
    method_1731(this: IfModel): number {
        return this.field_1628;
    }

    // 858 obf: bootstrap.bpb._vut
    method_1732(this: IfModel, arg0: number): void {
        this.field_1628 = arg0;
    }

    // 858 obf: bootstrap.bpb._vuu
    method_1733(this: IfModel): number {
        return this.field_1629;
    }

    // 858 obf: bootstrap.bpb._vuw
    method_1734(this: IfModel, arg0: number): void {
        this.field_1629 = arg0;
    }

    // 858 obf: bootstrap.bpb._vuy
    method_1735(this: IfModel): number {
        return this.field_1630;
    }

    // 858 obf: bootstrap.bpb._vva
    method_1736(this: IfModel, arg0: number): void {
        this.field_1630 = arg0;
    }

    // 858 obf: bootstrap.bpb._vvb
    method_1737(this: IfModel): number {
        return this.field_1631;
    }

    // 858 obf: bootstrap.bpb._vvc
    method_1738(this: IfModel, arg0: number): void {
        this.field_1631 = arg0;
    }

    // 858 obf: bootstrap.bpb._vve
    method_1739(this: IfModel): boolean {
        return this.field_1632;
    }

    // 858 obf: bootstrap.bpb._vvg
    method_1740(this: IfModel): unknown {
        return this.field_1634;
    }

    // 858 obf: bootstrap.bpb._vvi
    method_1741(this: IfModel, arg0: unknown): void {
        if (this.field_1634 !== arg0) {
            this.method_1748();
            this.field_1634 = arg0;
        }
    }

    // 858 obf: bootstrap.bpb._hog
    method_1550(this: IfModel): number {
        return this.field_1566;
    }

    // 858 obf: bootstrap.bpb._kdo
    method_1572(this: IfModel, arg0: number): void {
        if (this.field_1566 !== arg0) {
            this.method_1748();
            this.method_1747(null);
            this.field_1566 = arg0;
        }
    }

    // 858 obf: bootstrap.bpb._kdq
    method_1573(this: IfModel): number {
        return this.field_1567;
    }

    // 858 obf: bootstrap.bpb._kds
    method_1574(this: IfModel, arg0: number): void {
        if (this.field_1567 !== arg0) {
            this.method_1748();
            this.field_1567 = arg0;
        }
    }

    // 858 obf: bootstrap.bpb._kdx
    method_1577(this: IfModel): boolean {
        return this.field_1569;
    }

    // 858 obf: bootstrap.bpb._kdz
    method_1578(this: IfModel, arg0: boolean): void {
        this.field_1569 = arg0;
    }

    // 858 obf: bootstrap.bpb._vvk
    method_1742(this: IfModel, arg0: number): void {
        if (this.field_1633 !== arg0) {
            this.field_1633 = arg0;
            this.method_1748();
        }
    }

    // 858 obf: bootstrap.bpb._vvl
    method_1743(this: IfModel): number {
        return this.field_1633;
    }

    // 858 obf: bootstrap.bpb._vvn
    method_1744(this: IfModel): Float32Array {
        return this.field_1635;
    }

    // 858 obf: bootstrap.bpb._vvo
    method_1745(this: IfModel, arg0: Float32Array): void {
        this.field_1635 = arg0;
    }

    // 858 obf: bootstrap.bpb._leg
    loadModel(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_1497() as {
                getJs5ResourceProvider: () => {
                    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
                };
            }
        )
            .getJs5ResourceProvider()
            .getFile(Js5Archive.JS5_MODELS, arg0, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.getModelVersion() < 13) {
            var2.scaleByPowerOfTwo(2);
        }
        return var2;
    }

    // 858 obf: bootstrap.bpb._vvq
    method_1746(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.incRefCount();
        }
        if (this.field_1638 !== null && this.field_1638 !== undefined) {
            this.field_1638.decRefCount();
        }
        this.field_1638 = arg0;
    }

    // 858 obf: bootstrap.bpb._vvs
    method_1747(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.incRefCount();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.decRefCount();
        }
        this.renderModel = arg0;
    }

    // 858 obf: bootstrap.bpb._vvu
    method_1748(this: IfModel): void {
        this.field_1636 = true;
        this.method_1746(null);
        this.field_1639 = null;
        this.field_1640 = null;
    }

    // 858 obf: bootstrap.bpb._vvw
    method_1749(this: IfModel): void {
        this.method_1746(undefined);
        this.field_1639 = this.field_1640 = null;
    }

    // 858 obf: bootstrap.bpb._vvx
    method_1750(this: IfModel, arg0: unknown): boolean {
        if (!this.field_1636) {
            return true;
        }
        const var1 = (this.method_1497() as { getVarTypeProvider: () => { getConfigType: (arg0: number, arg1: number) => unknown } })
            .getVarTypeProvider()
            .getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, this.field_1566);
        if (var1 === null) {
            return false;
        }
        this.field_1639 = (var1 as typeof var1 & { getUnlitStackModel: (arg0: number, arg1: unknown) => Model | null }).getUnlitStackModel(
            this.field_1567,
            this.field_1569 ? arg0 : undefined
        );
        if (this.field_1639 === null) {
            return false;
        }
        this.field_1641 = (var1 as typeof var1 & { getCountObj: (arg0: number) => { getID: () => number } })
            .getCountObj(this.field_1567)
            .getID();
        return true;
    }

    // 858 obf: bootstrap.bpb._vvy
    method_1751(this: IfModel): boolean {
        if (this.field_1616 === -1) {
            this.method_1749();
            return true;
        }
        if (!this.field_1636) {
            return true;
        }
        this.field_1639 = this.loadModel(this.field_1616);
        if (this.field_1639 === null) {
            return false;
        }
        if (this.field_1624 !== null) {
            (this.field_1639.recolour as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_1639.recolour)(
                this.field_1624 as number[],
                this.field_1625
            );
        }
        if (this.field_1626 !== null) {
            (this.field_1639.retexture as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_1639.retexture)(
                this.field_1626 as number[],
                this.field_1627
            );
        }
        this.field_1641 = this.field_1616;
        return true;
    }

    // 858 obf: bootstrap.bpb._vwa
    method_1752(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_1641 = this.field_1616;
        const var1 = (this.method_1497() as { getVarTypeProvider: () => { getConfigType: (arg0: number, arg1: number) => unknown } })
            .getVarTypeProvider()
            .getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, this.field_1616);
        if (var1 === null) {
            return false;
        }
        if (this.field_1150 === ComponentModelType.NPC_HEAD) {
            this.method_1746(
                (var1 as typeof var1 & { method_1707: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1707(
                    arg0,
                    this.field_1634
                )
            );
            if (this.field_1638 === null) {
                return false;
            }
            if (this.field_1636) {
                this.field_1639 = (var1 as typeof var1 & { getHeadModel: (arg0: unknown) => Model | null }).getHeadModel(this.field_1634);
            }
        } else {
            this.method_1746(
                (
                    var1 as typeof var1 & {
                        method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1710(arg0, arg1, AssetPriority.field_1187, this.field_1634)
            );
            if (this.field_1638 === null) {
                return false;
            }
            if (this.field_1636) {
                this.field_1639 = (
                    var1 as typeof var1 & { getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).getBodyModel(arg0, arg1, AssetPriority.field_1187, this.field_1634);
            }
        }
        if (!this.field_1636) {
            this.method_1747(this.field_1638);
            this.method_1746(null);
        }
        return true;
    }

    // 858 obf: bootstrap.bpb._vwc
    method_1753(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._vmg
            method_1633: () => {
                getBodyModel: () => Model | null;
                method_1707: (arg0: unknown) => ModelRT7 | null | undefined;
                getHeadModel: (arg0?: { field_1615: unknown }[]) => Model | null;
                method_1708: (arg0: AnimationWrapper | null) => void;
                method_1709: () => void;
                method_1710: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_1633();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.getBodyModel();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1194();
        if (var3 !== this.field_1641) {
            this.field_1636 = true;
            this.field_1641 = var3;
        }
        if (this.field_1150 === ComponentModelType.PLAYER_HEAD) {
            this.method_1746(var1.method_1707(arg0));
            if (this.field_1638 === null) {
                return false;
            }
            if (this.field_1636) {
                this.field_1639 = var1.getHeadModel();
                if (this.field_1639 === null) {
                    return false;
                }
            }
        } else if (this.field_1150 === ComponentModelType.PLAYER_BODY) {
            if (this.field_1637 !== null) {
                var1.method_1708(this.field_1637);
            } else {
                var1.method_1709();
            }
            this.method_1746(var1.method_1710(arg0));
            if (this.field_1638 === null) {
                return false;
            }
            if (this.field_1636) {
                this.field_1639 = var1.getBodyModel();
                if (this.field_1639 === null) {
                    return false;
                }
            }
        } else {
            this.field_1641 |= this.field_1617 << 16;
            if (!this.field_1636) {
                return true;
            }
            const var4 = this.field_1616 >>> 16;
            const var5 = this.field_1616 & 65535;
            const var6 = this.field_1617;
            field_4083[0].field_1615 = var4;
            field_4083[1].field_1615 = var5;
            field_4083[2].field_1615 = var6;
            this.field_1639 = var1.getHeadModel(field_4083);
            if (this.field_1639 === null) {
                return false;
            }
        }

        if (!this.field_1636) {
            this.method_1747(this.field_1638);
            this.method_1746(null);
        }
        return true;
    }

    // 858 obf: bootstrap.bpb._vwe
    method_1754(this: IfModel, arg0: unknown): boolean {
        if (!this.field_1636) {
            return true;
        }
        const var1 = (this.method_1497() as { getVarTypeProvider: () => { getConfigType: (arg0: number, arg1: number) => unknown } })
            .getVarTypeProvider()
            .getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, this.field_1616);
        if (var1 === null) {
            return false;
        }
        this.field_1639 = (var1 as typeof var1 & { getUnlitStackModel: (arg0: number, arg1: unknown) => Model | null }).getUnlitStackModel(
            10,
            arg0
        );
        if (this.field_1639 === null) {
            return false;
        }
        this.field_1641 = (var1 as typeof var1 & { getCountObj: (arg0: number) => { getID: () => number } }).getCountObj(10).getID();
        return true;
    }

    // 858 obf: bootstrap.bpb._vwf
    method_1755(
        this: IfModel,
        arg0: {
            // 858 obf: bootstrap._qnl
            getInventory: (arg0: number, arg1: boolean) => { getBodyModel: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_1636) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_1616, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_1749();
            return true;
        }
        this.field_1639 = (
            var1.getBodyModel as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.getBodyModel>) & typeof var1.getBodyModel
        )(this.field_1150 === ComponentModelType.field_1609, this.field_1569 ? arg1 : undefined) as Model | null;
        if (this.field_1639 === null) {
            return false;
        }
        this.field_1641 = this.field_1616 | ((this.field_1150 === ComponentModelType.field_1609 ? 1 : 0) << 16);
        return true;
    }

    // 858 obf: bootstrap.bpb._lel
    method_1600(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_1633();
        if (this.field_1566 !== -1) {
            if (!this.method_1750(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_1150;
            if (selector === ComponentModelType.MODEL) {
                if (!this.method_1751()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.NPC_HEAD || selector === ComponentModelType.field_1607) {
                if (!this.method_1752(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.PLAYER_HEAD || selector === ComponentModelType.PLAYER_BODY || selector === ComponentModelType.PLAYER_HEAD_IGNORE_WORN) {
                if (!this.method_1753(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.OBJECT) {
                if (!this.method_1754(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1608 || selector === ComponentModelType.field_1609) {
                if (!this.method_1755(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_1749();
                return undefined;
            }
        }
        if (this.field_1636) {
            let var2 = false;
            if (this.field_1639 !== undefined && this.field_1639 !== null) {
                if (this.field_1633 !== -1 && !this.method_1756(arg1, this.field_1641, arg4)) {
                    return this.renderModel;
                }
                if (this.field_1638 === null) {
                    this.method_1746(new ModelRT7(this.field_1639, undefined, arg0));
                }
                if (this.field_1638!.method_536() !== undefined) {
                    if (this.field_840 === null) {
                        this.field_840 = new ParticleSystem({ field_33: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_840 !== null) {
                this.field_840.destroy();
                this.field_840 = null;
            }
            this.field_1636 = false;
            this.method_1747(this.field_1638);
            this.sourceModel = this.field_1639;
            this.field_1637 = this.field_1640;
            this.method_1746(null);
            this.field_1639 = null;
            this.field_1640 = null;
        }
        return this.renderModel;
    }

    // 858 obf: bootstrap.bpb._vwh
    method_1756(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_1640 === null) {
            this.field_1640 = new (
                AnimationWrapper as (new (arg0: { id: number; configProvider: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_1633,
                configProvider: (this.method_1497() as { getVarTypeProvider: () => unknown }).getVarTypeProvider()
            });
        }
        if (this.field_1639 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_1640.build as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_1640.build
            )(
                (this.method_1497() as { getVarTypeProvider: () => unknown }).getVarTypeProvider(),
                arg0,
                AssetPriority.field_212,
                arg1,
                this.field_1639,
                arg2
            );
        }
    }

    // 858 obf: bootstrap.bpb._meh
    method_1250(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_1637 === null || !this.field_1637.isLoaded()) {
            return null;
        }
        if (this.field_1637.method_587()) {
            (this.field_1637.method_1226 as ((arg0_2: typeof arg0) => void) & typeof this.field_1637.method_1226)(arg0);
        }
        (this.field_1637.update as ((arg0_2: typeof arg0) => void) & typeof this.field_1637.update)(arg0);
        this.field_1637.method_592(this.field_527, false);
        return this.field_527;
    }

    // 858 obf: bootstrap.bpb._mej
    method_1251(this: IfModel, arg0: Float32Array, arg1: unknown): undefined {
        if (this.field_840 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_1637 !== null) {
            this.field_1637.method_592(this.field_527, false);
            (
                this.renderModel.method_558 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_558
            )(this.field_840, arg0, this.field_527);
        } else {
            (
                this.renderModel.method_558 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_558
            )(this.field_840, arg0, null);
        }
        (this.field_840.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_840.mainDraw)(arg1);
    }

    // 858 obf: bootstrap.bpb._vwj
    method_1757(this: IfModel, arg0: unknown): void {
        if (this.field_1637 !== null) {
            (this.field_1637.method_1226 as ((arg0_2: typeof arg0) => void) & typeof this.field_1637.method_1226)(arg0);
        }
    }

    // 858 obf: bootstrap.bpb._iv
    destroy(this: IfModel): void {
        this.method_1747(null);
        this.method_1746(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
