import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('inversions preserve pitch classes and octave',()=>{assert.deepEqual(c.chord(0,'Major',1),[52,55,60]);assert.deepEqual(c.chord(2,'Minor7'),[50,53,57,60]);assert.equal(c.motion([60],[62])[0].semitones,2);assert.throws(()=>c.chord(0,'bad'))});
