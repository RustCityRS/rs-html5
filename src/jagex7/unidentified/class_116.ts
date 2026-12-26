import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.wg.a
let field_6453: typeof Client;

// 854 obf: bootstrap.wg.b
// 854 obf: bootstrap.wg
export class class_116 {
    private constructor() {}

    // 854 obf: bootstrap.wg._bg
    static method_1(arg0: typeof Client): void {
        field_6453 = arg0;
    }
}

// 854 obf: bootstrap.zv._rqv._bcb
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = field_6453.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_3005);
    (var3 as { packet: { method_149: (arg0: number) => void } }).packet.method_149(var1.length + 1);
    (var3 as { packet: { method_159: (arg0: string & { length: number }) => void } }).packet.method_159(var1);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rqe._bcb
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: number[];
    }
): void => {
    let var1 = arg0.field_2645[--arg0.field_2646];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1705 ');
    }
    var2 = var1;
    const var3 = field_6453.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_2992);
    (var4 as { packet: { method_153: (arg0: number) => void } }).packet.method_153(var2);
    var3.method_2436(var4);
};

// 854 obf: bootstrap.zv._rqu._bcb
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6453.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_3023);
    (var3 as { packet: { method_151: (arg0: number) => void } }).packet.method_151(var1);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rqf._bcb
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = field_6453.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_2995);
    (var3 as { packet: { method_149: (arg0: number) => void } }).packet.method_149(var1.length + 1);
    (var3 as { packet: { method_159: (arg0: string & { length: number }) => void } }).packet.method_159(var1);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rqj._bcb
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6453.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_3001);
    (var3 as { packet: { method_151: (arg0: number) => void } }).packet.method_151(var1);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rqg._bcb
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = field_6453.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_3004);
    (var3 as { packet: { method_149: (arg0: number) => void } }).packet.method_149(var1.length + 1);
    (var3 as { packet: { method_159: (arg0: string & { length: number }) => void } }).packet.method_159(var1);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rqh._bcb
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_6453.field_3052.getConnection();
    const var2 = var1.method_2435(ClientProt.field_3036);
    var1.method_2436(var2);
};
