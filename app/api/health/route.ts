import {connected} from '../../../lib/data';
export async function GET(){return Response.json({ok:true,services:connected,note:'false means Not connected yet'})}
