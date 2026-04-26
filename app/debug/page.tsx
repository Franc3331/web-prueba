export default function DebugPage() {
  return (
    <div style={{ padding: '50px' }}>
      <h1 style={{ fontSize: '3rem', border: '1px solid red' }}>
        Esto es una prueba de ancho
      </h1>
      <p style={{ fontSize: '1.5rem', border: '1px solid blue', width: '100%', maxWidth: '500px' }}>
        Este texto no debería estar amontonado. Si lo está, el problema es el navegador o un estilo global muy agresivo.
      </p>
    </div>
  );
}
