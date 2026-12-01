import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const modules=JSON.parse(readFileSync(new URL('../lib/modules.json',import.meta.url),'utf8'));
test('quatro módulos e identificadores únicos',()=>{assert.equal(modules.length,4);assert.equal(new Set(modules.map(m=>m.id)).size,4)});
test('doze lições com conteúdo e dicas',()=>{assert.equal(modules.flatMap(m=>m.lessons).length,12);for(const l of modules.flatMap(m=>m.lessons))assert.ok(l.title&&l.body&&l.tip)});
test('oito perguntas com respostas válidas e explicações',()=>{const qs=modules.flatMap(m=>m.questions);assert.equal(qs.length,8);for(const q of qs){assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.ok(q.explanation)}});
