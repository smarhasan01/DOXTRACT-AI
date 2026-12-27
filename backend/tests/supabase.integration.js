const env = require('../src/config/env');
const storage = require('../src/services/storage/storageService');

async function runSupabaseIntegrationTest() {
  if (env.storageDriver !== 'supabase' || !storage.isSupabaseEnabled()) {
    console.error('Supabase Storage is not enabled. Check STORAGE_DRIVER=supabase and Supabase env vars.');
    process.exit(1);
  }

  let storageKey = null;

  try {
    const testBuffer = Buffer.from('%PDF-1.4\n%Doxtract AI Integration Test\n%%EOF\n');

    // 1. Upload
    const uploaded = await storage.saveBufferToPrivateStorage(testBuffer, '.pdf', 'application/pdf');
    storageKey = uploaded.storageKey;
    console.log('1. Upload to doxtract-files:', uploaded.driver === 'supabase' && storageKey ? 'PASS' : 'FAIL');

    // 2. Verify file exists
    const downloadedBuf = await storage.readPrivateFile(storageKey);
    console.log('2. Verify file exists:', downloadedBuf.length === testBuffer.length ? 'PASS' : 'FAIL');

    // 3. Signed download URL
    const signedUrl = await storage.getSignedDownloadUrl(storageKey, 60);
    const res = await fetch(signedUrl);
    console.log('3. Signed URL download (HTTP ' + res.status + '):', res.status === 200 ? 'PASS' : 'FAIL');
  } catch (err) {
    console.error('Integration Test Error:', err.message);
    process.exitCode = 1;
  } finally {
    // 4. Always clean up
    if (storageKey) {
      await storage.deletePrivateFile(storageKey);
      let deleted = false;
      try {
        await storage.readPrivateFile(storageKey);
      } catch {
        deleted = true;
      }
      console.log('4. Delete & verify cleanup:', deleted ? 'PASS' : 'FAIL');
    }
  }
}

runSupabaseIntegrationTest();
