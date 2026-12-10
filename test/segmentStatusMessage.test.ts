import { segmentStatusMessage } from "../src/popup/VideoInfo/segmentStatusMessage";
test.each([
    [true,200,false,"sponsorFound"],
    [true,200,true,"sponsorFound"],
    [true,503,true,"segmentCachedUnavailable"],
    [true,429,true,"segmentCachedRateLimited"],
    [false,200,false,"sponsor404"],
    [false,404,false,"sponsor404"],
    [false,429,false,"segmentRateLimited"],
    [true,429,false,"segmentRateLimited"],
    [false,503,false,"segmentServiceUnavailable"],
    [true,502,false,"segmentServiceUnavailable"],
    [false,-1,false,"segmentServiceUnavailable"],
    [false,0,false,"segmentsStillLoading"]
] as const)("classifies found=%s status=%s cached=%s", (found,status,cached,key)=>expect(segmentStatusMessage(found,status,cached)).toBe(key));
