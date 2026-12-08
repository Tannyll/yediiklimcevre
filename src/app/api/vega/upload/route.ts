import { NextResponse } from "next/server";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { mediaStorageService, type MediaKind } from "@/lib/storage/media-storage";

export async function POST(request: Request) {
  const session = await getCurrentAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Oturum doğrulanamadı. Lütfen yeniden giriş yapın." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") ?? "projects");
    const kindRaw = String(formData.get("kind") ?? "image");
    const kind: MediaKind = kindRaw === "document" ? "document" : "image";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Lütfen yüklenecek bir dosya seçin." },
        { status: 400 }
      );
    }

    const result = await mediaStorageService.upload(file, { folder, kind });
    return NextResponse.json({ url: result.url, provider: result.provider });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Dosya yüklenirken bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
