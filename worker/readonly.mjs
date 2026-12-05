const LICENSE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const SOURCE = 'https://github.com/hanydd/BSBbrowser/commit/6d6381e0ff3cd4458417b2488e9e64fe071f4a47';
const metadata = {
  project: '独立维护的非商业片段查询（非官方）',
  attribution: 'BilibiliSponsorBlock / 小电视空降助手及其社区贡献者',
  license: 'CC BY-NC-SA 4.0',
  licenseUrl: LICENSE,
  source: SOURCE,
  snapshot: '2026-11-22',
  changes: '仅提供按分P匹配的公开跳过标注，移除贡献者和审核信息，排除隐藏、低票及可识别的外部迁入标注。'
};
function reply(data,status=200,extra={}) {
  return Response.json(data,{status,headers:{
    'access-control-allow-origin':'*',
    'cache-control':status===200?'public, max-age=300':'no-store',
    'link':'<'+LICENSE+'>; rel="license", </license>; rel="describedby"',
    ...extra,
  }});
}
export default {
  async fetch(request,env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/readonly(?=\/)/, '');
    if (request.method !== 'GET') return reply({error:'method_not_allowed'},405,{allow:'GET'});
    if (path === '/license') return reply(metadata);
    if (path === '/api/ready') return env.SEGMENTS ? reply({ready:true,readOnly:true}) : reply({ready:false},503);
    if (path !== '/api/segments') return reply({error:'not_found'},404);
    const bv = url.searchParams.get('bv'), cid = url.searchParams.get('cid');
    if ([...url.searchParams].length!==2 || url.searchParams.getAll('bv').length!==1 || url.searchParams.getAll('cid').length!==1 ||
      !/^BV[0-9A-Za-z]{10}$/.test(bv || '') || !/^[1-9][0-9]{0,19}$/.test(cid || '')) {
      return reply({error:'valid_bv_and_cid_required'},400);
    }
    if (!env.SEGMENTS) return reply({error:'dataset_not_configured'},503);
    const {results} = await env.SEGMENTS.prepare(
      'SELECT videoID, startTime, endTime, category FROM public_segments WHERE videoID = ? AND cid = ? ORDER BY startTime, endTime, category'
    ).bind(bv,cid).all();
    return reply(results.map(({videoID,startTime,endTime,category})=>({videoID,startTime,endTime,category})));
  }
};
