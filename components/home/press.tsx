import { Image } from "@unpic/react";

export default function Press() {
  return (
    <section className="py-section container flex flex-col items-center justify-center justify-items-center gap-8 text-center tablet:grid tablet:grid-cols-3 desktop:grid-cols-6">
      <Image
        height={40}
        width={200}
        src="https://res.cloudinary.com/dkp02dirk/image/upload/Logo01_4fd2c87d87.png"
        alt="Logo HOLA!"
        layout="fixed"
      />
      <Image
        height={40}
        width={200}
        src="https://res.cloudinary.com/dkp02dirk/image/upload/Logo02_6105784e7d.png"
        alt="Logo Lucía se casa"
        layout="fixed"
      />
      <Image
        height={40}
        width={200}
        src="https://res.cloudinary.com/dkp02dirk/image/upload/Logo03_7846b1a4dc.png"
        alt="Logo Algo nuevo prestado azul"
        layout="fixed"
      />
      <Image
        height={40}
        width={200}
        src="https://res.cloudinary.com/dkp02dirk/image/upload/Logo04_a523f14e4e.png"
        alt="Logo Cope"
        layout="fixed"
      />
      <Image
        height={40}
        width={200}
        src="https://res.cloudinary.com/dkp02dirk/image/upload/Logo05_5653879b88.png"
        alt="Logo Telva Novias"
        layout="fixed"
      />
      <Image
        height={40}
        width={200}
        src="https://res.cloudinary.com/dkp02dirk/image/upload/Logo06_1203d6eac9.png"
        alt="Logo Élite Murcia"
        layout="fixed"
      />
    </section>
  );
}
