
// scripts/testAudioUrls.ts
// Exécutez avec: npx tsx scripts/testAudioUrls.ts

import { ARABIC_LETTER_AUDIO } from '../data/audio-sources';

async function testAllAudioUrls() {
  console.log('🧪 Test des URLs audio...\n');

  const results = [];

  for (const [letter, url] of Object.entries(ARABIC_LETTER_AUDIO)) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const status = response.ok ? '✅' : '❌';
      console.log(`${status} ${letter}: ${url} (${response.status})`);
      results.push({ letter, url, ok: response.ok, status: response.status });
    } catch (error) {
      console.log(`❌ ${letter}: ${url} (ERREUR RÉSEAU)`);
      results.push({ letter, url, ok: false, error: true });
    }
  }

  console.log('\n📊 RÉSUMÉ:');
  const successful = results.filter(r => r.ok).length;
  const failed = results.filter(r => !r.ok).length;
  console.log(`✅ Succès: ${successful}/28`);
  console.log(`❌ Échecs: ${failed}/28`);

  return results;
}

testAllAudioUrls();
