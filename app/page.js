const names = ["Samuel", "Eduarda", "Diana", "Lilo", "Zeca", "Yoda"];

export default function Home() {
  return (
    <main className="card">
      <h1>Minha lista</h1>
      <p>Seis nomes especiais:</p>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
