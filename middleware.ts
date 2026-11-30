import { NextRequest, NextResponse } from "next/server";

/**
 * Preview protection: when PREVIEW_AUTH="user:pass" is set (Vercel preview),
 * every route requires HTTP basic auth. Local dev and production (unset)
 * run open. Combined with the x-robots-tag noindex header in next.config.
 */
export function middleware(req: NextRequest) {
  const auth = process.env.PREVIEW_AUTH;
  if (!auth) return NextResponse.next();
  const header = req.headers.get("authorization");
  if (header) {
    const [scheme, encoded] = header.split(" ");
    if (scheme === "Basic" && Buffer.from(encoded ?? "", "base64").toString() === auth) {
      return NextResponse.next();
    }
  }
  return new NextResponse("Preview. Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Aishanya preview"' },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images|favicon.ico).*)"],
};
