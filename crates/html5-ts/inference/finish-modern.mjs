import { compiler, finishFields, finishFlow } from './nominal.mjs';
import { closureClasses } from './closure-classes.mjs';
import { mergeAssignments } from './merge-assignments.mjs';

export function modernModules(sources) {
    const inspect = compiler(sources);
    const base = finishFlow(sources, inspect);
    const result = closureClasses(sources, inspect, base);
    const fields = finishFields(sources, inspect, result, base);
    mergeAssignments(sources, fields.program);
}
