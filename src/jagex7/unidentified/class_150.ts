import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.yx.a
let field_6504: typeof Client;

// 822 obf: bootstrap.yx.b
// 822 obf: bootstrap.yx
export class class_150 {
    private constructor() {}

    // 822 obf: bootstrap.yx._bg
    static method_1(arg0: typeof Client): void {
        field_6504 = arg0;
    }
}

// 822 obf: bootstrap.wt._rgl._bcg
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = field_6504.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1976);
    (var3 as { packet: { method_119: (arg0: number) => void } }).packet.method_119(var1.length + 1);
    (var3 as { packet: { method_825: (arg0: string & { length: number }) => void } }).packet.method_825(var1);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rft._bcg
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: number[];
    }
): void => {
    let var1 = arg0.field_2681[--arg0.field_2682];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1437 ');
    }
    var2 = var1;
    const var3 = field_6504.field_2356.method_2343();
    const var4 = var3.method_2087(ClientProt.field_1961);
    (var4 as { packet: { method_120: (arg0: number) => void } }).packet.method_120(var2);
    var3.method_2088(var4);
};

// 822 obf: bootstrap.wt._rgk._bcg
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6504.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1995);
    (var3 as { packet: { method_118: (arg0: number) => void } }).packet.method_118(var1);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rfu._bcg
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = field_6504.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1964);
    (var3 as { packet: { method_119: (arg0: number) => void } }).packet.method_119(var1.length + 1);
    (var3 as { packet: { method_825: (arg0: string & { length: number }) => void } }).packet.method_825(var1);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rfy._bcg
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6504.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1972);
    (var3 as { packet: { method_118: (arg0: number) => void } }).packet.method_118(var1);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rfv._bcg
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = field_6504.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1975);
    (var3 as { packet: { method_119: (arg0: number) => void } }).packet.method_119(var1.length + 1);
    (var3 as { packet: { method_825: (arg0: string & { length: number }) => void } }).packet.method_825(var1);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rfw._bcg
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_6504.field_2356.method_2343();
    const var2 = var1.method_2087(ClientProt.field_2008);
    var1.method_2088(var2);
};
