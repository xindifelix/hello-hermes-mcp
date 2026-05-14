/**
 * Test runner for hello-hermes-mcp
 */

async function runTests() {
  console.log('🧪 Running tests...\n');
  
  let passed = 0;
  let failed = 0;

  // Test 1: Health endpoint
  try {
    const res = await fetch('http://localhost:3000/health');
    const data = await res.json();
    if (data.success && data.status === 'healthy') {
      console.log('✅ Health check passed');
      passed++;
    } else {
      throw new Error('Unexpected response');
    }
  } catch (e) {
    console.log('❌ Health check failed:', e.message);
    failed++;
  }

  // Test 2: Hello endpoint
  try {
    const res = await fetch('http://localhost:3000/hello?name=Test');
    const data = await res.json();
    if (data.success && data.message === 'Hello, Test!') {
      console.log('✅ Hello endpoint passed');
      passed++;
    } else {
      throw new Error('Unexpected response');
    }
  } catch (e) {
    console.log('❌ Hello endpoint failed:', e.message);
    failed++;
  }

  console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests();