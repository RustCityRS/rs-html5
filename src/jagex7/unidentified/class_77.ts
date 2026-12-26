import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.ex.a
let field_6559: typeof Client;

// 855 obf: bootstrap.ex.b
// 855 obf: bootstrap.ex
export class class_77 {
    private constructor() {}

    // 855 obf: bootstrap.ex._bg
    static method_1(arg0: typeof Client): void {
        field_6559 = arg0;
    }
}

// 855 obf: bootstrap.cbk._rqd._bbz
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = field_6559.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1507);
    (var3 as { packet: { method_179: (arg0: number) => void } }).packet.method_179(var1.length + 1);
    (var3 as { packet: { method_643: (arg0: string & { length: number }) => void } }).packet.method_643(var1);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rpk._bbz
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: number[];
    }
): void => {
    let var1 = arg0.field_2760[--arg0.field_2761];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1496 ');
    }
    var2 = var1;
    const var3 = field_6559.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1493);
    (var4 as { packet: { method_188: (arg0: number) => void } }).packet.method_188(var2);
    var3.method_1156(var4);
};

// 855 obf: bootstrap.cbk._rqc._bbz
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6559.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1527);
    (var3 as { packet: { method_178: (arg0: number) => void } }).packet.method_178(var1);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rpm._bbz
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = field_6559.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1496);
    (var3 as { packet: { method_179: (arg0: number) => void } }).packet.method_179(var1.length + 1);
    (var3 as { packet: { method_643: (arg0: string & { length: number }) => void } }).packet.method_643(var1);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rpr._bbz
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6559.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1503);
    (var3 as { packet: { method_178: (arg0: number) => void } }).packet.method_178(var1);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rpo._bbz
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = field_6559.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1506);
    (var3 as { packet: { method_179: (arg0: number) => void } }).packet.method_179(var1.length + 1);
    (var3 as { packet: { method_643: (arg0: string & { length: number }) => void } }).packet.method_643(var1);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rpp._bbz
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_6559.field_1579.method_1256();
    const var2 = var1.method_1157(ClientProt.field_1540);
    var1.method_1156(var2);
};
