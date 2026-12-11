import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('inversions preserve pitch classes and octave',()=>{assert.deepEqual(c.chord(0,'Major',1),[52,55,60]);assert.deepEqual(c.chord(2,'Minor7'),[50,53,57,60]);assert.equal(c.motion([60],[62])[0].semitones,2);assert.throws(()=>c.chord(0,'bad'))});

test('extended inversions preserve ordered pitches even when the ninth spans an octave',()=>{
 const notes=c.chord(0,'Dominant9',1);
 assert.deepEqual(notes,[52,55,58,62,72]);
 for(let i=0;i<5;i++){
   const voice=c.chord(0,'Dominant9',i);
   assert.ok(voice.every((note,j)=>j===0||note>voice[j-1]));
 }
 assert.throws(()=>c.chord(0,'Major',3),RangeError);
 assert.throws(()=>c.chord(0,'constructor',0),RangeError);
});

test('unequal voices enter or leave without borrowing another held note',()=>{
 assert.deepEqual(c.motion([60,64,67],[62,65,69,72]).at(-1),{from:null,to:72,semitones:null});
 assert.deepEqual(c.motion([60,64],[62]).at(-1),{from:64,to:null,semitones:null});
});
