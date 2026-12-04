import './SourcesNote.css'

/**
 * Compact, right-aligned sources under the map chrome.
 * Citations match project docs / processed END × WHO HA–HSD pipeline.
 */
export function SourcesNote() {
  return (
    <aside className="noise-sources" aria-label="Data sources">
      <h2 className="noise-sources__title">Sources</h2>
      <ul className="noise-sources__list">
        <li>
          <span className="noise-sources__label">Europe map &amp; exposure</span>
          <a
            href="https://www.eea.europa.eu/en/datahub/datahubitem-view/c952f520-8d71-42c9-b74c-b7eb002f939b"
            target="_blank"
            rel="noreferrer"
          >
            EEA END 2022
          </a>
          {' · '}
          Lden / Lnight by road, rail, aircraft, industry
        </li>
        <li>
          <span className="noise-sources__label">HA / HSD</span>
          <a
            href="https://www.who.int/europe/publications/i/item/9789289053563"
            target="_blank"
            rel="noreferrer"
          >
            WHO ENG 2018
          </a>
          {' · '}
          %HA vs Lden (Guski et al. 2017) · %HSD vs Lnight (Basner &amp; McGuire
          2018) · applied to END agglomeration bands
        </li>
        <li>
          <span className="noise-sources__label">Sound levels</span>
          WHO / NIOSH–CDC / EPA common-sound tables · NIDCD +10&nbsp;dB ≈ twice as
          loud · NPS &amp; Freesound story clips
        </li>
        <li>
          <span className="noise-sources__label">Quiet places</span>
          <a
            href="https://www.easa.europa.eu/sites/default/files/dfu/Background_noise_report.pdf"
            target="_blank"
            rel="noreferrer"
          >
            EASA / SINTEF
          </a>
          {' · '}
          NPS Type‑1 monitors · park &amp; forest measurements
        </li>
        <li>
          <span className="noise-sources__label">Asia overlays</span>
          <a
            href="https://data.gov.hk/en-data/dataset/hk-epd-angteam-2020-l10"
            target="_blank"
            rel="noreferrer"
          >
            Hong Kong EPD L₁₀ 2020
          </a>
          {' · '}
          Seoul / KECO road monitors
        </li>
        <li>
          <span className="noise-sources__label">Story facts</span>
          <a
            href="https://www.unep.org/resources/frontiers-2022-noise-blazes-and-mismatches"
            target="_blank"
            rel="noreferrer"
          >
            UNEP Frontiers 2022
          </a>
          {' · '}
          <a
            href="https://www.science.org/doi/10.1126/science.abd2438"
            target="_blank"
            rel="noreferrer"
          >
            Lecocq et al. Science 2020
          </a>
          {' · '}
          city monitors (Paris Bruitparif, Madrid Ayuntamiento)
        </li>
      </ul>
    </aside>
  )
}
