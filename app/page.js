import Confetti from "./confetti";

export const dynamic = "force-dynamic";

async function getPublishedContentCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1",
      { cache: "no-store" },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total >= 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const contentCount = await getPublishedContentCount();

  return (
    <main className="construction">
      <Confetti />
      <div className="construction__content">
        <span className="construction__eyebrow">Em construção</span>
        <h1>Estamos preparando algo especial.</h1>
        <p className="construction__message">
          Esse projeto se trata de um clone do site TabNews que está sendo
          construído para o curso de /ia do Deschamps (O Michel Teló da
          programação)
        </p>
        <a className="construction__button" href="https://www.tabnews.com.br">
          Acessar o TabNews
          <span aria-hidden="true">↗</span>
        </a>
        <div className="content-count" aria-live="polite">
          {contentCount === null ? (
            <p className="content-count__unavailable">
              Não foi possível consultar o total de conteúdos do TabNews agora.
            </p>
          ) : (
            <>
              <span className="content-count__number">
                {new Intl.NumberFormat("pt-BR").format(contentCount)}
              </span>
              <span className="content-count__label">
                conteúdos publicados no TabNews
              </span>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
