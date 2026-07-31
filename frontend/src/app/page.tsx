import Link from "next/link";

const links = [
  { href: "/login", title: "Login", text: "Obtén un JWT con un usuario de prueba." },
  { href: "/register", title: "Registro", text: "Crea una cuenta USER desde la ruta pública." },
  { href: "/dashboard", title: "Dashboard", text: "Consulta y modifica tu propio perfil." },
  { href: "/admin/users", title: "Panel admin", text: "Prueba el listado, alta y baja de usuarios." }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="eyebrow">Frontend didáctico</span>
        <h1>Cliente web de UserManager API</h1>
        <p>
          Esta interfaz usa Fetch para conectar Next.js con la API REST de
          Express. Abre las herramientas del navegador para observar cada
          petición, su cabecera Authorization y la respuesta JSON.
        </p>
      </section>
      <section className="card-grid">
        {links.map((item) => (
          <Link className="card" href={item.href} key={item.href}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </Link>
        ))}
      </section>
      <div style={{ fontFamily: 'sans-serif', width: '100%', margin: '20px 0', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #ddd' }}>
          <h3 style={{ margin: 0, color: '#333' }}>Leyenda de Accesos a la API</h3>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '12px 16px', color: '#475569' }}>Acción</th>
              <th style={{ padding: '12px 16px', color: '#475569' }}>Tipo de acceso</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '12px 16px' }}><strong>Registro</strong></td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: 'bold' }}>Pública</span>
              </td>
            </tr>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '12px 16px' }}><strong>Login</strong></td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: 'bold' }}>Pública</span>
              </td>
            </tr>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '12px 16px' }}><strong>Ver perfil</strong></td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ backgroundColor: '#fef08a', color: '#854d0e', padding: '4px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: 'bold' }}>Requiere token</span>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '12px 16px' }}><strong>Panel admin</strong></td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '4px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: 'bold' }}>Requiere ADMIN</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
