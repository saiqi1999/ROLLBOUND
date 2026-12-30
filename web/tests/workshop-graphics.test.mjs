import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('vertex inputs and the optional normal lighting uniforms never share a link name',()=>{
 const read=file=>readFileSync(new URL('../atelier/'+file,import.meta.url),'utf8');
 const vertex=read('table/light.js').split('const fragment=')[0];
 const light=read('mix/relight.js');
 const attributes=[...vertex.matchAll(/\bin\s+\w+\s+(\w+);/g)].map(m=>m[1]);
 const uniforms=[...light.matchAll(/\buniform\s+\w+\s+([^;]+);/g)].flatMap(m=>m[1].split(',').map(name=>name.trim()));
 assert.ok(attributes.length>=5&&uniforms.length>=5);
 for(const name of attributes)assert.ok(!uniforms.includes(name),name);
});
