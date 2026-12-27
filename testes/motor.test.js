// node --test   Os valores esperados são os exemplos resolvidos do Manual do Sero 3.0.
const test = require('node:test'), assert = require('node:assert/strict');
const m = require('../calculadora/motor.js');
const base = { pessoa: 'juridica', destinacao: 'unifamiliar', categoria: 'nova', tipo: 'alvenaria', uf: 'TO', area: 100,
  inicio: '2025-01-10', fim: '2025-12-20', anoAfericao: 2026, vau: 1000 };
const c = x => m.calcula({ ...base, ...x });

test('Manual 21.5: concreto em TO, multifamiliar, 200 m², VAU 3.478,46 → crédito 2.241,52', () => {
  const r = c({ destinacao: 'multifamiliar', area: 200, vau: 3478.46, concreto: true });
  assert.equal(r.custo, 626122.80); assert.equal(r.rmt, 125224.56); assert.equal(r.creditoConcreto, 2241.52);
});
test('Manual 21.5: demolição tem crédito de concreto zero', () => {
  const r = c({ destinacao: 'comercial', categoria: 'demolicao', vau: 3909.75, concreto: true });
  assert.equal(r.custo, 336238.50); assert.equal(r.creditoConcreto, 0);
});
test('Manual 19.4: fator social de 40% em 150 m² e de 20% na demolição de 40 m²', () => {
  assert.equal(m.cent(313061.40 * m.fatorSocial(150, 'fisica') * 0.2), 25044.91);
  assert.equal(m.cent(125224.56 * m.fatorSocial(40, 'fisica') * 0.2 * 0.1), 500.90);
});
test('Fator social: limites de cada faixa e só para pessoa física', () => {
  const f = a => m.fatorSocial(a, 'fisica');
  assert.deepEqual([100, 100.01, 200, 200.01, 300, 300.01, 400, 400.01].map(f), [.2, .4, .4, .55, .55, .7, .7, .9]);
  assert.equal(m.fatorSocial(50, 'juridica'), 1);
});
test('Manual 20.1: aferição em 2020 de obra de 2012 a 2016 → 36 meses decadentes, 40% na conta', () => {
  const d = m.decadencia('2012-01-01', '2016-12-31', 2020);
  assert.deepEqual([d.meses, d.decadentes, d.naoDecadentes, d.fracao], [60, 36, 24, .4]);
  assert.equal(m.cent(730436 * d.fracao), 292174.40);
});
test('Manual 30.1.1: corte em 31/12/2018 para 2024 e 31/12/2017 para 2023', () => {
  assert.equal(m.decadencia('2018-12-01', '2018-12-31', 2024).situacao, 'toda');
  assert.equal(m.decadencia('2019-01-01', '2019-01-31', 2024).situacao, 'nenhuma');
  assert.equal(m.decadencia('2017-12-01', '2017-12-31', 2023).situacao, 'toda');
  assert.equal(m.decadencia('2018-01-01', '2018-01-31', 2023).situacao, 'nenhuma');
});
test('Manual 20.1: 31/12 a 10/01 conta 2 meses', () => assert.equal(m.decadencia('2015-12-31', '2016-01-10', 2016).meses, 2));
test('Mais de 5 anos corridos não basta: obra acabada em junho de 2021 não está decadente em dezembro de 2026', () => {
  assert.equal(m.decadencia('2021-01-01', '2021-06-30', 2026).situacao, 'nenhuma');
  assert.equal(m.decadencia('2021-01-01', '2021-06-30', 2027).situacao, 'toda');
});
test('Manual 23: base 48.879,32 → 17.987,59', () => {
  // empresa, alvenaria, 100 m²: custo × 20% = base; VAU escolhido para dar a base do Manual
  const r = c({ vau: 48879.32 / .2 / 89 });
  assert.equal(r.base, 48879.32); assert.equal(r.devido, 17987.59);
});
test('Obra toda decadente: nada a pagar e pede prova', () => {
  const e = { ...base, pessoa: 'fisica', inicio: '2018-01-01', fim: '2019-05-01' }, r = m.calcula(e);
  assert.equal(r.devido, 0); assert.ok(m.documentos(e, r).some(d => /Prova do fim/.test(d[0])));
});
test('Autônomo e MEI abatem 20% da contribuição, com teto na parte patronal', () => {
  const s = c({ pessoa: 'fisica' }), a = c({ pessoa: 'fisica', autonomos: 500, mei: 500 }), t = c({ pessoa: 'fisica', mei: 1e6 });
  assert.equal(m.cent(s.devido - a.devido), 200);
  assert.equal(t.creditoPatronal, m.cent(s.base * .2));
  assert.equal(c({ autonomos: 1000 }).creditoSegurado, 110);
  assert.equal(c({ mei: 1000 }).creditoSegurado, 0);
});
test('Fator de ajuste: 50% até 350 m², 70% acima, só pessoa física e com DCTFWeb', () => {
  const p = { pessoa: 'fisica', dctfweb: true }, b = c(p).rmt, B = c({ ...p, area: 351 }).rmt;
  assert.equal(c({ ...p, empregados: b * .5 }).devido, 0);
  assert.ok(c({ ...p, empregados: b * .49 }).devido > 0);
  assert.ok(c({ ...p, empregados: b * .5, dctfweb: false }).devido > 0);
  assert.ok(c({ ...p, area: 351, empregados: B * .6 }).devido > 0);
  assert.equal(c({ ...p, area: 351, empregados: B * .7 }).devido, 0);
  assert.ok(c({ dctfweb: true, empregados: c({}).rmt * .9 }).devido > 0);
});
test('Sem VAU a conta sai por R$ 100 mil de custo e não mistura salários em reais', () => {
  const r = c({ vau: '', pessoa: 'fisica', empregados: 5000 });
  assert.equal(r.custo, 100000); assert.equal(r.rmt, 4000); assert.equal(r.creditosIgnorados, true); assert.equal(r.creditoEmpregados, 0);
});
test('Piscina coberta conta metade e descoberta um quarto; entram na faixa do fator social', () => {
  const r = c({ pessoa: 'fisica', area: 90, lazerCoberto: 20, lazerDescoberto: 20 });
  assert.equal(r.areaCalculo, m.cent(90 * .89 + 10 + 5)); assert.equal(r.fatorSocial, .4);
});
test('Tabela por estado: 27 linhas, 5 colunas, conferência por soma', () => {
  const v = Object.values(m.UF); assert.equal(v.length, 27); assert.ok(v.every(l => l.length === 5));
  assert.deepEqual([m.UF.SP[0], m.UF.PE[3], m.UF.SC[4], m.UF.MG[1]], [4.90, 9.74, 2.87, 6.22]);
});
test('Isenção do art. 34 exige todas as condições', () => {
  const e = { ...base, pessoa: 'fisica', area: 70, unicoImovel: true, usoProprio: true, economica: true, semMaoPaga: true };
  assert.equal(m.isenta(e), true);
  for (const k of ['unicoImovel', 'usoProprio', 'economica', 'semMaoPaga']) assert.equal(m.isenta({ ...e, [k]: false }), false);
  assert.equal(m.isenta({ ...e, area: 71 }), false); assert.equal(m.isenta({ ...e, pessoa: 'juridica' }), false);
});
test('Entrada errada é recusada', () => {
  for (const x of [{ area: 0 }, { area: -5 }, { fim: '2024-01-01' }, { inicio: '2025-02-31' }, { fim: '2027-01-01' }, { uf: 'XX' }, { vau: 'abc' }, { destinacao: 'popular', area: 71 }])
    assert.throws(() => c(x), JSON.stringify(x));
});
test('Débito abaixo de R$ 10 não é recolhido', () => {
  const r = c({ pessoa: 'fisica', area: 10, vau: 10 });
  assert.equal(r.abaixoDe10, true); assert.equal(r.devido, 0); assert.ok(r.contribuicao > 0);
  // sem VAU o valor é por R$ 100 mil de custo: o limite não se aplica
  const s = c({ pessoa: 'fisica', vau: '', categoria: 'demolicao', area: 50, inicio: '2020-01-01', fim: '2021-01-31', anoAfericao: 2026 });
  assert.ok(s.devido > 0 && s.devido < 12); assert.equal(s.abaixoDe10, false);
});
test('Isenção cai quando há remuneração informada', () => {
  const e = { ...base, pessoa: 'fisica', area: 60, unicoImovel: true, usoProprio: true, economica: true, semMaoPaga: true };
  assert.equal(m.isenta(e), true);
  for (const k of ['empregados', 'autonomos', 'mei']) assert.equal(m.isenta({ ...e, [k]: 1000 }), false);
});
test('Perto do fator de ajuste a conta avisa, porque o Sero corrige os créditos com juros', () => {
  const p = { pessoa: 'fisica', dctfweb: true }, b = c(p).rmt;
  assert.equal(c({ ...p, empregados: b * .45 }).ajuste.perto, true);
  assert.equal(c({ ...p, empregados: b * .45, dctfweb: false }).ajuste.perto, false);
  assert.equal(c({ ...p, empregados: b * .1 }).ajuste.perto, false);
  assert.equal(c({ ...p, empregados: b * .5 }).ajuste.perto, false);
});
test('Anexo I, linhas vizinhas: galpão é 3,44% no CE e 3,43% no DF', () => assert.deepEqual([m.UF.CE[4], m.UF.DF[4]], [3.44, 3.43]));
