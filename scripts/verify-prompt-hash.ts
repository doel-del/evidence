import { createHash } from 'crypto';
import { ANALYSIS_PROMPT_EVIDENCE_A } from '../prompts';

const EXPECTED_A =
  '322dfd8f9517c7d42d33efec1c16c84ee49fe8773e3551af3c535614dd7ca98d';

const actual = createHash('sha256')
  .update(ANALYSIS_PROMPT_EVIDENCE_A, 'utf8')
  .digest('hex');

if (actual === EXPECTED_A) {
  console.log(`PASS: ${actual}`);
  process.exit(0);
}

console.error(`FAIL: expected ${EXPECTED_A}`);
console.error(`      got      ${actual}`);
process.exit(1);