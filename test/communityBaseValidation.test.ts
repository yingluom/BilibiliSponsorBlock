import { builtinServers,isOfficialServers } from "../src/config/officialServers";
const src=builtinServers.nodes[0].address;
test.each([[src,true],[src+"/",true],[src+"/extra",false],[src+"?q=1",false],[src+"#x",false],["https://unrelated.example/community",false]] as const)("community base validation %s", (address,expected)=>expect(isOfficialServers({version:1,nodes:[{id:"test",kind:"primary",address}]})).toBe(expected));

import { migrateServerPreferences, resolveServers } from "../src/config/officialServers";
test("old fallback aliases are retired; community default and manual mirror survive", ()=>{
    const preferences=migrateServerPreferences("https://bsbsb.top",["https://www.bsbsb.xyz","https://my.example"],true);
    expect(resolveServers(builtinServers,preferences)).toEqual({primary:src,mirrors:["https://my.example"]});
});
test("fresh community default follows bundled node; unrelated pinned address stays pinned",()=>{
    expect(resolveServers(builtinServers,migrateServerPreferences(src,[],false)).primary).toBe(src);
    expect(resolveServers(builtinServers,migrateServerPreferences("https://my.example",[],true)).primary).toBe("https://my.example");
});
