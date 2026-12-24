import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { identities } = await import('./identities.mjs');
const { callbackItems } = await import('./callback-items.mjs');

function trace(files) {
    const sources = new Map([
        [
            'bag.ts',
            `
        export class Bag<T extends {} = {}> {
            constructor(options: object) {}
            add(key: number, item:T):void;
            add(key: number, item: T & Partial<{ key:number }>) {}
        }
        export class Image { draw() {} }
        export class Mesh { render() {} }
    `
        ],
        ...Object.entries(files).map(([name, text]) => [name + '.ts', text])
    ]);
    const { program, files: inputs, diagnostics } = compiler(sources)();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const index = identities(program.getTypeChecker(), inputs, true);
    return [...callbackItems(program, inputs, index)].map(([node, item]) => [node.parent.getText().split('=')[0].trim(), item.name]);
}

test('follow direct writes and owner accessors independently of similarly named methods', () => {
    assert.deepEqual(
        trace({
            factory: `
            import { Bag, Image, Mesh } from './bag';
            const one=new Bag({});
            one.add(1,new Image());
            export class A {
                readonly #bag = new Bag({});
                getBucket(){return this.#bag;}
            }
            export class B {
                readonly #other = new Bag({});
                getBucket(){return this.#other;}
            }
            new A().getBucket().add(2,new Mesh());
            new B().getBucket().add(3,new Image());
        `
        }),
        [
            ['one', 'Image'],
            ['readonly #bag', 'Mesh'],
            ['readonly #other', 'Image']
        ]
    );
});
test('follow a forwarding parameter through an injected structural receiver and a reassigned local', () => {
    assert.deepEqual(
        trace({
            owner: `
            import { Bag } from './bag';
            import { load } from './loader';
            export class Source {
                constructor() {
                    const store=new Bag({});
                    this.record=(arg:{},key:number)=>store.add(key,arg);
                    load({source:this});
                }
                record:(arg:{},key:number)=>void;
            }
        `,
            loader: `
            import { Mesh } from './bag';
            export const load=(options:{source:{record(x:{},k:number):void}})=>{
                const owner=options.source;
                let v:unknown;
                v=new Mesh();
                owner.record(v as {},3);
            };
        `
        }),
        [['store', 'Mesh']]
    );
});
test('conflicting or unknown writes veto inference', () => {
    assert.deepEqual(
        trace({
            conflicted: `
            import { Bag, Image, Mesh } from './bag';
            const mixed=new Bag({}), unresolved=new Bag({}), conditional = new Bag({});
            mixed.add(0,new Mesh());
            mixed.add(1,new Image());
            unresolved.add(0,new Mesh());
            unresolved.add(1,{});
            function test(flag: boolean){
                let value: unknown;
                value=new Mesh();
                if(flag)value=new Image();
                conditional.add(1,value as {});
            }
        `
        }),
        []
    );
});

test('follow a positional owner through a field and hand each getter to its own insertion parameter', () => {
    assert.deepEqual(
        trace({
            list: `
            import { Bag } from './bag';
            import { View } from './view';
            export class Collection {
                readonly #models = new Bag({});
                readonly #images = new Bag({});
                create(){return new View(1,this);}
                models(){return this.#models;}
                images(){return this.#images;}
            }
        `,
            view: `
            import { Mesh, Image } from './bag';
            type Bucket<T> = { add:(key:number, item:T)=>void };
            type Collections = { models:()=>Bucket<Mesh>, images:()=>Bucket<Image> };
            export class View {
                readonly modelList:Collections;
                constructor(key:number,owner:Collections){ this.modelList=owner; }
                draw(flag:boolean){ this.fill(this.modelList.images(),flag,this.modelList.models()); }
                fill(a:Bucket<Image>,flag:boolean,b:Bucket<Mesh>){
                    let image:unknown;
                    const array=[new Image()];
                    if(flag)image=array[0];
                    else image=new Image();
                    a.add(1,image as Image);
                    let mesh:unknown;
                    mesh=new Mesh();
                    b.add(2,mesh as Mesh);
                }
            }
        `
        }),
        [
            ['readonly #models', 'Mesh'],
            ['readonly #images', 'Image']
        ]
    );
});
