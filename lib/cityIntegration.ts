export const CITY_URL='https://kc03162003.github.io/hspsLG_6a/';
export const COLLECTION_URL=`${CITY_URL}?view=collection`;
export const GAME_ID='green-gables-tea';
export const GAME_TITLE='下午茶風波';
export const SUBJECT='chinese';
export const PUBLIC_GAME_URL='https://kc03162003.github.io/Anne_of_Green_Gables/';
export type LaunchPayload={schemaVersion:1;playerId:string;playerName:string;gameId:typeof GAME_ID;cityReturnUrl:string};
export type FigurePayload={figureId:string;name:string;gameId:typeof GAME_ID;gameTitle:typeof GAME_TITLE;rarity:'common'|'rare'|'epic'|'legendary';imageUrl:string;description:string;obtainedAt:string;duplicateCount:number;lastObtainedAt:string};
export type SyncPayload={schemaVersion:1;eventId:string;playerId:string;playerName:string;gameId:typeof GAME_ID;gameTitle:typeof GAME_TITLE;subject:typeof SUBJECT;completed:true;completedAt:string;score:number;figure?:FigurePayload};
export function parseLaunchHash(hash:string):LaunchPayload|null{if(!hash.startsWith('#launch='))return null;try{const v=JSON.parse(decodeURIComponent(hash.slice(8)));return v?.schemaVersion===1&&v.gameId===GAME_ID&&v.playerId&&v.playerName&&v.cityReturnUrl?v:null}catch{return null}}

const settlementKey=(playerId:string)=>`${GAME_ID}:settlement:${playerId}`;
export function loadSettlement(storage:Storage,playerId:string):SyncPayload|null{try{const v=JSON.parse(storage.getItem(settlementKey(playerId))||'null');return v?.playerId===playerId&&v?.gameId===GAME_ID?v:null}catch{return null}}
export function createOrReuseCompletion(storage:Storage,launch:LaunchPayload,score:number):SyncPayload{const old=loadSettlement(storage,launch.playerId);if(old)return old;const next:SyncPayload={schemaVersion:1,eventId:crypto.randomUUID(),playerId:launch.playerId,playerName:launch.playerName,gameId:GAME_ID,gameTitle:GAME_TITLE,subject:SUBJECT,completed:true,completedAt:new Date().toISOString(),score};storage.setItem(settlementKey(launch.playerId),JSON.stringify(next));return next}
export function attachFigure(storage:Storage,completion:SyncPayload,figure:FigurePayload):SyncPayload{const next={...completion,figure};storage.setItem(settlementKey(completion.playerId),JSON.stringify(next));return next}
export function buildSyncUrl(cityReturnUrl:string,payload:SyncPayload){return `${cityReturnUrl.split('#')[0]}#sync=${encodeURIComponent(JSON.stringify(payload))}`}