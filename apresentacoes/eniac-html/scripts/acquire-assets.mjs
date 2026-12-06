import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'public/assets');
fs.mkdirSync(assets, { recursive: true });
const sha = b => createHash('sha256').update(b).digest('hex');
const receipt = { acquired_at: new Date().toISOString(), assets: [], photo: { status: 'AVAILABLE_USER_URL', url: 'https://www.linkedin.com/in/rrdls/', attempt: 'Perfil público retornou HTTP 999; usuário forneceu URL direta da própria foto.' } };
async function bytes(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error(`${response.status}: ${url}`);
  return Buffer.from(await response.arrayBuffer());
}
function save(name, buffer, source, note) {
  fs.writeFileSync(path.join(assets, name), buffer);
  receipt.assets.push({ file: `public/assets/${name}`, source, sha256: sha(buffer), bytes: buffer.length, note });
  console.log(`${name}: ${buffer.length} bytes`);
}
const oldFont = path.resolve(root, '../eniac-10min/assets/InterVariable.woff2');
save('InterVariable.woff2', fs.readFileSync(oldFont), '../eniac-10min/assets/InterVariable.woff2', 'Fonte do padrão aprovado; licença OFL preservada.');
save('Inter-LICENSE.txt', fs.readFileSync(path.resolve(root, '../eniac-10min/assets/Inter-LICENSE.txt')), '../eniac-10min/assets/Inter-LICENSE.txt', 'Licença da fonte Inter.');
for (const [name, url, note] of [
  ['ufsc.svg', 'https://identidade.ufsc.br/wp-content/themes/brasilGovInterno/img/brasao_site_ufsc.svg', 'Arquivo SVG do portal oficial de identidade visual UFSC; sem recoloração.'],
  ['uc-chile.jpg', 'https://www.uc.cl/site/assets/files/18304/uc_chile_marca.jpg', 'Marca internacional publicada na página oficial de uso de marca UC Chile.'],
  ['fapesc.png', 'https://fapesc.sc.gov.br/wp-content/uploads/2023/02/versao_horizontal_mono_preto.png', 'Versão horizontal monocromática preta, publicada na página oficial de identidade visual. A prévia colorida do site tem a assinatura cortada e não foi adotada.'],
]) save(name, await bytes(url), url, note);
const photoUrl = 'https://media.licdn.com/dms/image/v2/D4E03AQEFo24_CwvnMw/profile-displayphoto-scale_400_400/B4EZwEdUGrGoAo-/0/1769601320074?e=2147483647&v=beta&t=MOWvlJog01qHa8ynHLbQy23Dauu7tVYTjE8nzoWksFM';
save('renato-ramos.jpg', await bytes(photoUrl), photoUrl, 'Retrato do perfil rrdls; URL da própria imagem fornecida pelo usuário nesta tarefa. Sem edição do rosto.');

const zipUrl = 'https://identidade.inf.ufsc.br/Logomarcas.zip';
const selectedIne = 'Logomarcas/Logomarcas Horizontais/PNG/Pesquisa_colorida_horizontal.png';
if (fs.existsSync(path.join(assets, 'ine.png')) && !process.argv.includes('--list-ine')) {
  save('ine.png', fs.readFileSync(path.join(assets, 'ine.png')), `${zipUrl}#${selectedIne}`, 'Arquivo oficial já adquirido nesta tarefa; reutilizado localmente sem nova requisição.');
} else {
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-ine-assets-'));
const archive = path.join(tmp, 'Logomarcas.zip');
fs.writeFileSync(archive, await bytes(zipUrl));
const members = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split('\n');
if (process.argv.includes('--list-ine')) console.log('INE oficial:', members.join('\n'));
if (process.argv.includes('--list-ine')) {
  console.log('Seleção INE ainda não aplicada; inspecionar o inventário.');
} else {
  const member = members.find(p => p === selectedIne);
  if (!member) throw Error('Selecione explicitamente a variante oficial do INE após conferir o inventário.');
  save('ine.png', execFileSync('unzip', ['-p', archive, member], { maxBuffer: 20000000 }), `${zipUrl}#${member}`, 'Marca original do arquivo oficial do INE.');
}
fs.unlinkSync(archive); fs.rmdirSync(tmp);
}
fs.mkdirSync(path.join(root, 'validacao'), { recursive: true });
fs.writeFileSync(path.join(root, 'validacao/assets.json'), JSON.stringify(receipt, null, 2) + '\n');
const rejectedPreview = path.join(assets, 'fapesc.jpg');
if (fs.existsSync(rejectedPreview)) fs.unlinkSync(rejectedPreview);
