import { checkPassword, createToken } from "../../server/auth";
export async function POST(request:Request) {
  const body=await request.json() as {password?:string};
  if (!checkPassword(body.password ?? "")) return Response.json({error:"That password is not correct."},{status:401});
  return Response.json({token:await createToken()});
}
