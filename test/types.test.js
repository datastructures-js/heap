const { expect } = require('chai');
const { spawnSync } = require('child_process');
const { join } = require('path');

describe('TypeScript declarations', () => {
  it('supports specialized heaps without skipping declaration checks', function checkTypes() {
    this.timeout(10000);
    const result = spawnSync(process.execPath, [
      require.resolve('typescript/bin/tsc'),
      '-p',
      join(__dirname, 'types', 'tsconfig.json')
    ], { encoding: 'utf8' });
    expect(result.error).to.equal(undefined);
    expect(result.status, result.stdout + result.stderr).to.equal(0);
  });
});
