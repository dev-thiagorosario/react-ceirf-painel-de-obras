import assert from 'node:assert/strict'
import test from 'node:test'
import { query, decimal } from '../src/features/api.ts'
import { forceParams } from '../src/features/financial.ts'
import { apiOverviewSource as overview } from '../src/features/overview/apiOverviewSource.ts'
import { apiInvestmentsSource as investments } from '../src/features/investments/apiInvestmentsSource.ts'
import { apiWorksSource as works } from '../src/features/works/apiWorksSource.ts'
import { apiRequestsSource as claims } from '../src/features/requests/apiRequestsSource.ts'

const signal = new AbortController().signal
const ok = data => Response.json({status: 'success', data})
const input = { search: '', page: 1, pageSize: 24, filters: {} }
const pagination = { current_page: 1, per_page: 24, total: 0, last_page: 1 }

test('forças independentes, sem duplicatas ou parâmetros vazios', () => {
  assert.equal(forceParams(null).size, 0)
  assert.equal(forceParams(['PC-PM']).toString(), 'force=PC-PM')
  assert.deepEqual(forceParams(['PM','PC','PM']).getAll('force[]'), ['PC','PM'])
})

test('visão geral mantém zero e aceita falha parcial, pago sem filtro reutilizado', async t => {
  const calls = t.mock.method(globalThis,'fetch', async url => {
    assert.ok(!url.includes('?'))
    if (url.endsWith('in-progress')) return new Response(null,{status:503})
    return ok({ totalClaims: 0, total: 1, total_inaugurated_builds: 2,
      total_invested_amount: '0.00', total_invested_amount_formatted: 'R$ 0,00', meta: {partial_coverage:true} })
  })
  const result = await overview.load(signal)
  assert.equal(result.indicators.requests,0)
  assert.equal(result.indicators.inProgress,null)
  assert.equal(result.partial,true)
  assert.equal((await investments.totals.paidBrl(null,signal)).formatted,'R$ 0,00')
  assert.equal(calls.mock.callCount(),5)
})

test('contratos e distribuição consolidados preservam identificador, zero e ausência', async t => {
  t.mock.method(globalThis,'fetch',async url => {
    assert.ok(!url.includes('?'))
    return ok({ contracts:[{contract:'001/22',initial_amount:null,current_amount:'0.00'}],
      forces:[{force:'PC-PM',total_claims:2,estimated_amount:null,invested_amount:'0.00'}] })
  })
  assert.deepEqual((await investments.comparison(['PM'],signal)).records[0],
    {id:'001/22',label:'001/22',initialBrl:null,currentBrl:0})
  assert.equal((await investments.distribution(signal))['PC-PM'].estimatedBrl,null)
})

test('etapas sem meta, saldo negativo e percentuais da API', async t => {
  t.mock.method(globalThis,'fetch',async url => {
    assert.deepEqual(new URL(url,'http://localhost').searchParams.getAll('force[]'),['PC','PM'])
    if (url.includes('builds-by-status')) return ok({total_builds:3,statuses:[{status:'ENTREGUE',total:1,percentage:33.33}]})
    const row = {stage_label:'Etapa I'}
    for (const key of ['initial_amount','current_amount','amount_to_pay','invested_amount','addendum_amount']) {
      row['total_'+key]='-0.01'
      row['total_'+key+'_formatted']='-R$ 0,01'
    }
    return ok([row])
  })
  const [row] = await investments.stages(['PM','PC'],signal)
  assert.equal(row.balanceBrl,-0.01)
  assert.equal(row.formatted.balanceBrl,'-R$ 0,01')
  assert.equal((await investments.works(['PC','PM'],signal)).rows[0].share,33.33/100)
})

test('paginação, busca e opções das duas listas',async t => {
  const options = Object.fromEntries('stages contracts municipalities territories forces build_statuses typologies inspections land_statuses land_regularizations environmental_options'.split(' ').map(k=>[k,[]]))
  t.mock.method(globalThis,'fetch',async url=>{
    const params = new URL(url,'http://localhost').searchParams
    assert.equal(params.get('include_filter_options'),'true')
    if(url.includes('/works')) {
      assert.equal(params.get('sort_by'),'sei_bidding')
      assert.equal(params.get('municipality'),'Salvador')
    } else {
      assert.equal(params.get('land_regularization'),'A')
      assert.equal(params.get('search'),'term')
    }
    return ok({pagination,filter_options:options,works:[],municipalities:[],claims:[]})
  })
  assert.equal((await works.load({...input,sort:{field:'biddingSei',direction:'asc'},filters:{municipalityId:'Salvador'}},signal)).count,0)
  assert.equal((await claims.load({...input,filters:{land:'A'},search:' term '},signal)).lastPage,1)
  assert.equal(decimal('9007199254740993.01'),'9007199254740993.01')
})

test('cancelamento, respostas inválidas, 422, 500 e Retry-After',async t=>{
  const controller = new AbortController()
  const load = (s=signal)=>query('test',s,new URLSearchParams(),decimal)
  const responses=[ok(null),ok(''),new Response(null,{status:422}),new Response(null,{status:500}),
    new Response(null,{status:429,headers:{'Retry-After':'60'}})]
  const calls=t.mock.method(globalThis,'fetch',async()=>responses.shift())
  const pending=load(controller.signal)
  controller.abort()
  await assert.rejects(pending,{name:'AbortError'})
  for(let i=0;i<6;i++) await assert.rejects(load())
  assert.equal(calls.mock.callCount(),5)
})
