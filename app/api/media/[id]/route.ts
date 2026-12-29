import { actor } from "@/lib/auth";
import { query } from "@/lib/db";
import { sql } from "drizzle-orm";
import { z } from "zod";
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success)
    return new Response(null, { status: 404 });
  const [row] = await query<{ image: Uint8Array }>(
    sql`select image from opc.media_assets where id=${id} and (${!!(await actor())} or exists(select 1 from opc.collections where live::text like ${"%/api/media/" + id + "%"}))`,
  );
  return row
    ? new Response(new Uint8Array(row.image), {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "private,no-store",
        },
      })
    : new Response(null, { status: 404 });
}
