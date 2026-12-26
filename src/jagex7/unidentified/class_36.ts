import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.blh.a
let field_6692: typeof Client;

// 831 obf: bootstrap.blh.b
// 831 obf: bootstrap.blh
export class class_36 {
    private constructor() {}

    // 831 obf: bootstrap.blh._bg
    static method_21(arg0: typeof Client): void {
        field_6692 = arg0;
    }
}

// 831 obf: bootstrap.re._rpf._bcq
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = field_6692.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_3271);
    (var3 as { packet: { method_210: (arg0: number) => void } }).packet.method_210(var1.length + 1);
    (var3 as { packet: { method_221: (arg0: string & { length: number }) => void } }).packet.method_221(var1);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rol._bcq
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: number[];
    }
): void => {
    let var1 = arg0.field_641[--arg0.field_642];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('700 ');
    }
    var2 = var1;
    const var3 = field_6692.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3258);
    (var4 as { packet: { method_214: (arg0: number) => void } }).packet.method_214(var2);
    var3.method_2385(var4);
};

// 831 obf: bootstrap.re._rpe._bcq
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6692.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_3289);
    (var3 as { packet: { method_212: (arg0: number) => void } }).packet.method_212(var1);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rom._bcq
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = field_6692.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_3261);
    (var3 as { packet: { method_210: (arg0: number) => void } }).packet.method_210(var1.length + 1);
    (var3 as { packet: { method_221: (arg0: string & { length: number }) => void } }).packet.method_221(var1);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._ros._bcq
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6692.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_3267);
    (var3 as { packet: { method_212: (arg0: number) => void } }).packet.method_212(var1);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._roo._bcq
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = field_6692.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_3270);
    (var3 as { packet: { method_210: (arg0: number) => void } }).packet.method_210(var1.length + 1);
    (var3 as { packet: { method_221: (arg0: string & { length: number }) => void } }).packet.method_221(var1);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rop._bcq
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_6692.field_3318.method_2754();
    const var2 = var1.method_2384(ClientProt.field_3302);
    var1.method_2385(var2);
};
