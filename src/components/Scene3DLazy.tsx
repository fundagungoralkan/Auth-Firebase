import { lazy, Suspense } from "react";

// three.js + @react-three/drei ağır kütüphaneler; bunları ayrı bir chunk'a
// bölüp lazy yüklemek, sayfanın metin/başlık kısmının (LCP elementi) 3D
// kütüphaneler indirilip çalıştırılmadan hemen boyanmasını sağlar.
// Bu yüzden animasyon metinden bir adım sonra beliriyor — bu kasıtlı ve
// performans için doğru bir davranış, bir hata değil.
const Scene3DImpl = lazy(() =>
  import("./Scene3D").then((mod) => ({ default: mod.Scene3D })),
);

export function Scene3D(props: React.ComponentProps<typeof Scene3DImpl>) {
  return (
    <Suspense fallback={<div className="absolute inset-0 bg-[#0a0908]" aria-hidden />}>
      <Scene3DImpl {...props} />
    </Suspense>
  );
}
