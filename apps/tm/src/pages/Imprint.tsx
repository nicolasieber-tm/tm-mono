import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";

const Imprint = () => {
  return (
    <LegalPageLayout
      title="Impressum"
      intro="Angaben gemäss den schweizerischen Informationspflichten für das Angebot von Trending Media KLG."
    >
      <LegalSection title="Trending Media KLG">
        <p>
          Hasenmattweg 35
          <br />
          4515 Oberdorf
          <br />
          Schweiz
        </p>
      </LegalSection>

      <LegalSection title="Vertretungsberechtigte Person(en)">
        <p>
          Nicola Sieber, Co-Founder
          <br />
          Timo Brian Sieber, Co-Founder
          <br />
          Mika Sieber, Co-Founder
        </p>
      </LegalSection>

      <LegalSection title="Kontakt">
        <p>
          E-Mail:{" "}
          <a className="text-foreground underline underline-offset-4" href="mailto:info@trendingmedia.ch">
            info@trendingmedia.ch
          </a>
          <br />
          Telefon: Auf Anfrage
        </p>
      </LegalSection>

      <LegalSection title="Handelsregister-Eintrag">
        <p>
          Eingetragener Firmenname: Trending Media KLG
          <br />
          Unternehmens-Nr (UID): CHE-330.867.620
        </p>
      </LegalSection>

      <LegalSection title="Haftungsausschluss">
        <p>
          Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen
          Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und
          Vollständigkeit der Informationen.
        </p>
        <p>
          Haftungsansprüche gegen den Autor wegen Schäden materieller oder
          immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw.
          Nichtnutzung der veröffentlichten Informationen, durch Missbrauch
          der Verbindung oder durch technische Störungen entstanden sind,
          werden ausgeschlossen.
        </p>
        <p>
          Alle Angebote sind unverbindlich. Der Autor behält es sich
          ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne
          besondere Ankündigung zu verändern, zu ergänzen, zu löschen oder
          die Veröffentlichung zeitweise oder endgültig einzustellen.
        </p>
      </LegalSection>

      <LegalSection title="Haftungsausschluss für Links">
        <p>
          Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres
          Verantwortungsbereichs. Es wird jegliche Verantwortung für solche
          Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten
          erfolgen auf eigene Gefahr des jeweiligen Nutzers.
        </p>
      </LegalSection>

      <LegalSection title="Urheberrechte">
        <p>
          Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder
          anderen Dateien auf dieser Website gehören ausschliesslich der Firma
          Trending Media KLG oder den speziell genannten Rechteinhabern. Für
          die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung
          des Urheberrechtsträgers im Voraus einzuholen.
        </p>
        <p>Quelle: SwissAnwalt</p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default Imprint;
