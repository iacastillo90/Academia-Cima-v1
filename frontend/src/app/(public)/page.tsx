import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>Academia CIMA</h1>
      <p>La portada llega en H5.</p>
      <Link href="/login">Entrar a la plataforma</Link>
    </main>
  );
}
