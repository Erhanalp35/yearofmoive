import { env } from "cloudflare:workers";
import { isAuthorized } from "../../server/auth";
const allowed=new Set(["image/jpeg","image/png","image/webp","image/gif"]);
export async function POST(request:Request) {
  if (!await isAuthorized(request)) return Response.json({error:"Your moderation session has expired."},{status:401});
  const form=await request.formData(); const file=form.get("file");
  if (!(file instanceof File) || !allowed.has(file.type) || file.size>5*1024*1024) return Response.json({error:"Choose a supported image under 5 MB."},{status:400});
  const ext=file.name.split(".").pop()?.replace(/[^a-z0-9]/gi,"").toLowerCase() || "jpg";
  const key=`movie-${crypto.randomUUID()}.${ext}`;
  await env.MEDIA.put(key,file.stream(),{httpMetadata:{contentType:file.type},customMetadata:{originalName:file.name}});
  return Response.json({url:`/api/media/${key}`},{status:201});
}
