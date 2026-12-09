import SiteShell from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell nav={null} breadcrumb={[{ label: "APUNT", href: "/" }, { label: "Pàgina no trobada" }]}>
      <article className="uk-article">
        <h1 className="uk-article-title">Pàgina no trobada</h1>
        <p>Aquesta pàgina no existeix en aquesta còpia d&apos;arxiu d&apos;apunt.info, o la Wayback Machine no la va desar.</p>
        <p>
          <a href="/">Torna a l&apos;inici</a>
        </p>
      </article>
    </SiteShell>
  );
}
