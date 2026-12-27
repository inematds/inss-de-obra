/* INSS de obra: motor de cálculo. Cada número tem a fonte em FATOS.md. Sem rede, sem dependência. */
(function (raiz) {
  'use strict';
  var EQUIV = { // IN 2.021/2021, art. 25, § 6º: [limite em m², até o limite, acima]
    unifamiliar: [1000, 0.89, 0.85], multifamiliar: [1000, 0.90, 0.86], comercial: [3000, 0.86, 0.83],
    galpao: [Infinity, 0.95, 0.95], popular: [Infinity, 0.98, 0.98]
  };
  var CATEGORIA = { nova: 1, acrescimo: 1, reforma: 0.35, demolicao: 0.10 };            // art. 26, §§ 4º e 5º
  var CONCRETO_CATEGORIA = { nova: 1, acrescimo: 1, reforma: 0.35, demolicao: 0 };      // art. 32, § 3º, II
  var ALIQUOTA = { patronal: 0.20, segurado: 0.08, outras: 0.088 };                     // Manual do Sero, item 23
  // Anexo I: [unifamiliar, multifamiliar, casa popular, comercial, galpão], em %
  var UF = {
    AC: [7.43, 9.61, 4.69, 13.33, 4.52], AL: [6.11, 8.12, 3.98, 11.35, 3.82], AM: [7.43, 9.61, 4.69, 13.33, 4.52],
    AP: [7.48, 9.41, 4.88, 12.93, 4.38], BA: [5.53, 7.46, 3.73, 10.31, 3.62], CE: [5.72, 7.69, 3.70, 10.69, 3.44],
    DF: [5.24, 7.06, 3.53, 9.62, 3.43], ES: [5.15, 6.85, 3.33, 9.45, 3.26], GO: [5.79, 7.62, 3.88, 10.27, 3.60],
    MA: [6.94, 8.73, 4.18, 12.06, 4.07], MG: [4.68, 6.22, 3.15, 8.66, 3.05], MS: [6.74, 8.74, 4.34, 12.20, 4.28],
    MT: [6.22, 8.01, 4.02, 10.96, 3.89], PA: [7.58, 9.77, 4.91, 13.48, 4.45], PB: [6.32, 8.58, 4.12, 11.81, 3.81],
    PE: [5.12, 6.89, 3.51, 9.74, 3.42], PI: [5.33, 7.16, 3.53, 10.00, 3.30], PR: [4.91, 6.50, 3.18, 8.78, 3.08],
    RJ: [4.94, 6.52, 3.20, 9.02, 3.08], RN: [5.96, 7.62, 4.01, 10.41, 3.63], RO: [6.22, 8.01, 4.02, 10.96, 3.89],
    RR: [7.43, 9.61, 4.69, 13.33, 4.52], RS: [5.01, 6.54, 3.25, 8.77, 3.23], SC: [4.79, 6.19, 2.93, 8.36, 2.87],
    SE: [6.97, 9.05, 4.34, 12.50, 4.18], SP: [4.90, 6.35, 3.15, 8.69, 2.96], TO: [5.33, 7.16, 3.53, 10.00, 3.30]
  };
  var COLUNA = { unifamiliar: 0, multifamiliar: 1, popular: 2, comercial: 3, galpao: 4 };

  function cent(v) { return Math.round((v + Number.EPSILON) * 100) / 100; }
  function erro(m) { throw new Error(m); }
  function num(v, nome) {
    if (v === undefined || v === null || v === '') return 0;
    v = Number(v);
    if (!isFinite(v) || v < 0) erro(nome + ': use um número igual ou maior que zero.');
    return v;
  }
  function data(s, nome) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''), d = m && new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    if (!d || d.getUTCMonth() !== +m[2] - 1 || +m[1] < 1900) erro(nome + ': informe uma data válida.');
    return { ano: +m[1], mes: +m[2], iso: s };
  }

  /* art. 26, § 1º: a parte da base que FICA na conta. Só pessoa física. */
  function fatorSocial(area, pessoa) {
    if (pessoa !== 'fisica') return 1;
    return area <= 100 ? 0.20 : area <= 200 ? 0.40 : area <= 300 ? 0.55 : area <= 400 ? 0.70 : 0.90;
  }
  /* Último ano já alcançado pela decadência numa aferição feita no ano dado (Manual, itens 20 e 30.1.1). */
  function anoCorte(anoAfericao) { return anoAfericao - 6; }
  /* Meses do período e meses fora da decadência. Mês quebrado conta inteiro. */
  function decadencia(inicio, fim, anoAfericao) {
    var i = data(inicio, 'Início da obra'), f = data(fim, 'Fim da obra');
    if (fim < inicio) erro('O fim da obra não pode ser antes do início.');
    if (f.ano > anoAfericao) erro('O fim da obra não pode ser depois do ano da aferição.');
    var a = i.ano * 12 + i.mes, z = f.ano * 12 + f.mes, corte = anoCorte(anoAfericao) * 12 + 12;
    var total = z - a + 1, fora = Math.max(0, z - Math.max(a - 1, corte));
    return { corte: anoCorte(anoAfericao) + '-12-31', meses: total, naoDecadentes: fora, decadentes: total - fora,
      fracao: fora / total, situacao: fora === 0 ? 'toda' : fora === total ? 'nenhuma' : 'parte' };
  }

  function calcula(e) {
    if (e.pessoa !== 'fisica' && e.pessoa !== 'juridica') erro('Escolha pessoa física ou empresa.');
    if (!EQUIV[e.destinacao]) erro('Escolha para que serve a obra.');
    if (!(e.categoria in CATEGORIA)) erro('Escolha a categoria da obra.');
    if (e.tipo !== 'alvenaria' && e.tipo !== 'mista') erro('Escolha o tipo da construção.');
    if (!UF[e.uf]) erro('Escolha o estado.');
    var ano = Number(e.anoAfericao);
    if (!(ano >= 2021 && ano <= 2100 && ano % 1 === 0)) erro('Ano da aferição: use 2021 ou depois.');
    var principal = num(e.area, 'Área principal'), cob = num(e.lazerCoberto, 'Área coberta de piscina ou quadra'),
      des = num(e.lazerDescoberto, 'Área descoberta de piscina ou quadra'), area = principal + cob + des;
    if (area <= 0) erro('Informe a área da obra.');
    if (e.destinacao === 'popular' && area > 70) erro('Casa popular vai até 70 m² de área total. Acima disso, escolha casa.');
    var custos = { empregados: num(e.empregados, 'Remuneração de empregados'), autonomos: num(e.autonomos, 'Pago a autônomos'), mei: num(e.mei, 'Pago a MEI') };

    var q = EQUIV[e.destinacao], areaCalculo = principal * (principal <= q[0] ? q[1] : q[2]) + cob * 0.5 + des * 0.25;
    var vau = num(e.vau, 'VAU'), temVau = vau > 0;
    var custo = temVau ? cent(areaCalculo * vau) : 100000;          // sem VAU: por R$ 100 mil de custo calculado
    if (!temVau && custos.empregados + custos.autonomos + custos.mei > 0) custos = { empregados: 0, autonomos: 0, mei: 0, ignorados: true };
    var pMao = e.destinacao === 'popular' ? (e.tipo === 'alvenaria' ? 0.12 : 0.07) : (e.tipo === 'alvenaria' ? 0.20 : 0.15);
    var cat = CATEGORIA[e.categoria], fs = fatorSocial(area, e.pessoa), dec = decadencia(e.inicio, e.fim, ano);

    var baseCheia = cent(custo * pMao * cat), rmt = cent(custo * pMao * cat * fs), rmtNao = cent(rmt * dec.fracao);
    var pUf = UF[e.uf][COLUNA[e.destinacao]] / 100;
    var concretoCheio = cent(custo * pUf * CONCRETO_CATEGORIA[e.categoria] * 0.05 * dec.fracao);
    var concreto = e.concreto ? concretoCheio : 0;
    var base = cent(Math.max(0, rmtNao - concreto - custos.empregados));

    // art. 31, § 2º: autônomo e MEI abatem a contribuição, não a base; nunca além da parcela que existe
    var patronal = base * ALIQUOTA.patronal, segurado = base * ALIQUOTA.segurado;
    var credPat = Math.min(patronal, (custos.autonomos + custos.mei) * 0.20);
    var credSeg = e.pessoa === 'juridica' ? Math.min(segurado, custos.autonomos * 0.11) : 0;
    var bruto = cent(patronal + segurado + base * ALIQUOTA.outras), devido = cent(bruto - credPat - credSeg);

    var minimo = area <= 350 ? 0.5 : 0.7, declarado = custos.empregados + custos.autonomos + custos.mei;
    var ajuste = { minimo: minimo, declarado: rmtNao > 0 ? declarado / rmtNao : 0,
      aplica: e.pessoa === 'fisica' && rmtNao > 0 && !!e.dctfweb && declarado >= rmtNao * minimo };
    ajuste.perto = !ajuste.aplica && !!e.dctfweb && e.pessoa === 'fisica' && rmtNao > 0 && ajuste.declarado < minimo && ajuste.declarado >= minimo * 0.6;
    if (ajuste.aplica) devido = 0;
    var minimoDarf = temVau && devido > 0 && devido < 10;   // DARF abaixo de R$ 10 não é recolhido (Perguntas frequentes da Receita)
    if (minimoDarf) devido = 0;
    var tudo = function (x) { return cent(x * 0.368); };
    return {
      temVau: temVau, creditosIgnorados: !!custos.ignorados, area: area, areaCalculo: cent(areaCalculo), custo: custo, maoDeObra: pMao, categoria: cat,
      fatorSocial: fs, decadencia: dec, semNada: tudo(baseCheia), baseCheia: baseCheia, rmt: rmt, rmtNaoDecadente: rmtNao,
      percentualConcreto: pUf, creditoConcreto: concreto, creditoConcretoPossivel: concretoCheio, creditoEmpregados: custos.empregados,
      base: base, contribuicao: bruto, creditoPatronal: cent(credPat), creditoSegurado: cent(credSeg), ajuste: ajuste, abaixoDe10: minimoDarf, devido: devido
    };
  }

  /* Obra que pode não dever nada (art. 34, I): as condições valem juntas. Salário informado derruba a condição. */
  function isenta(e) {
    var area = (+e.area || 0) + (+e.lazerCoberto || 0) + (+e.lazerDescoberto || 0);
    return !(+e.empregados || +e.autonomos || +e.mei) && e.pessoa === 'fisica' && (e.destinacao === 'unifamiliar' || e.destinacao === 'popular') && area <= 70 &&
      !!(e.unicoImovel && e.usoProprio && e.economica && e.semMaoPaga);
  }

  /* Papéis para separar, conforme as respostas (arts. 41 e 42). */
  function documentos(e, r) {
    var L = [
      ['Alvará de construção ou projeto aprovado', 'IN, art. 41, I'],
      [e.categoria === 'reforma' ? 'Habite-se, certidão ou projeto da prefeitura; em reforma, também vale laudo técnico com ART ou RRT' : 'Habite-se, certidão ou projeto aprovado da prefeitura (laudo técnico com ART ou RRT, só em zona rural)', 'IN, art. 41, II'],
      ['Número da inscrição da obra no CNO', 'IN, art. 2º, § 3º']
    ];
    if (e.concreto) L.push(['Notas fiscais do concreto usinado, da argamassa usinada ou da massa asfáltica, com o endereço ou o CNO da obra', 'IN, art. 41, IV']);
    if (+e.empregados || +e.autonomos || +e.mei) L.push(['Recibos do eSocial e da DCTFWeb com o CNO da obra (GFIP nos períodos antigos)', 'IN, arts. 31 e 32']);
    if (r.decadencia.situacao !== 'nenhuma') L.push(['Prova do início: o documento mais antigo entre nota de material com o endereço da obra, conta de luz ou água, recibo de trabalhador ou alvará', 'IN, art. 42, § 2º']);
    if (r.decadencia.situacao === 'toda') {
      L.push(['Prova do fim: 1 documento da época, como habite-se, comprovante de pagamento do IPTU em que conste a área, ou escritura com a área construída', 'IN, art. 42, § 3º']);
      L.push(['Sem nenhum desses: pelo menos 3 da segunda lista, como carta do banco para o endereço, imposto de renda da época com endereço e área, vistoria dos bombeiros com a área. Conta de luz de casa térrea serve se, comparada com contas anteriores, mostrar que a casa passou a ser usada', 'IN, art. 42, § 4º']);
    }
    return L;
  }

  var api = { calcula: calcula, fatorSocial: fatorSocial, decadencia: decadencia, anoCorte: anoCorte, isenta: isenta, documentos: documentos, cent: cent, UF: UF };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.InssObra = api;
})(typeof self !== 'undefined' ? self : this);
