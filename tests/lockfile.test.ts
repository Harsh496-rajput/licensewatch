import test from 'node:test';import assert from 'node:assert/strict';import {parseLock} from '../src/lockfile';test('deduplicates installed versions',()=>assert.deepEqual(parseLock({lockfileVersion:3,packages:{'':{version:'1.0.0'},'node_modules/a':{version:'2.0.0'},'node_modules/b/node_modules/a':{version:'2.0.0'}}}),[{name:'a',version:'2.0.0'}]));test('rejects unsupported formats',()=>assert.throws(()=>parseLock({lockfileVersion:1})));
test('rejects malformed package tables',()=>{for(const packages of [null,[], 'invalid'])assert.throws(()=>parseLock({lockfileVersion:3,packages}))});

test('accepts nested installs and aliases but skips invalid package names and paths', () => {
  const packages = {
    'apps/ui/node_modules/@org/widget': {version: '1.0.0'},
    'node_modules/alias': {name: 'real-name', version: '2.0.0'},
    'node_modules/invalid': {name: ['coerced'], version: '3.0.0'},
    'fake_node_modules/foo': {version: '4.0.0'},
    'node_modules/': {name: 'missing', version: '5.0.0'},
    'node_modules/link': {link: true, version: '6.0.0'}
  };
  assert.deepEqual(parseLock({lockfileVersion: 2, packages}), [
    {name: '@org/widget', version: '1.0.0'},
    {name: 'real-name', version: '2.0.0'}
  ]);
});
