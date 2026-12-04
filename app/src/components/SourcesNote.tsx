import { useId, useState } from 'react'
import { createPortal } from 'react-dom'
import './SourcesNote.css'

type SourcesNoteProps = {
  /** Match calm-beat tint when portaled outside `.noise-shell--calm`. */
  calm?: boolean
}

/**
 * Bottom-left “Data Sources” text link. Click toggles a simple popover
 * with citations (collapsed by default).
 *
 * Portaled to document.body so the open panel stacks above the story
 * progress rail (which lives outside the map sticky stacking context).
 */
export function SourcesNote({ calm = false }: SourcesNoteProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return createPortal(
    <aside
      className={`noise-sources${open ? ' is-open' : ''}${calm ? ' noise-sources--calm' : ''}`}
      aria-label="Data sources"
    >
      <div
        id={panelId}
        className="noise-sources__panel"
        hidden={!open}
        role="region"
        aria-label="Source citations"
      >
        <ul className="noise-sources__list">
          <li>
            <span className="noise-sources__label">Europe map</span>
            How many people live with outdoor noise from road, rail, aircraft,
            and industry — day-evening-night and night averages from the{' '}
            <a
              href="https://www.eea.europa.eu/en/datahub/datahubitem-view/c952f520-8d71-42c9-b74c-b7eb002f939b"
              target="_blank"
              rel="noreferrer"
            >
              European Environment Agency (2022 noise maps)
            </a>
            . Europe-wide health context:{' '}
            <a
              href="https://www.eea.europa.eu/en/analysis/publications/environmental-noise-in-europe-2025"
              target="_blank"
              rel="noreferrer"
            >
              Environmental noise in Europe 2025
            </a>
            .
          </li>
          <li>
            <span className="noise-sources__label">Annoyance &amp; sleep</span>
            Estimates of people who are highly annoyed or highly sleep-disturbed
            by traffic noise, using{' '}
            <a
              href="https://www.who.int/europe/publications/i/item/9789289053563"
              target="_blank"
              rel="noreferrer"
            >
              WHO Environmental Noise Guidelines (2018)
            </a>{' '}
            applied to the Europe maps. Method also used in the{' '}
            <a
              href="https://www.eea.europa.eu/en/analysis/indicators/health-impacts-of-exposure-to-1"
              target="_blank"
              rel="noreferrer"
            >
              EEA health-impacts indicator
            </a>
            . Reviews behind the curves:{' '}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5750957/"
              target="_blank"
              rel="noreferrer"
            >
              Guski et al. on annoyance
            </a>
            ;{' '}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5877064/"
              target="_blank"
              rel="noreferrer"
            >
              Basner &amp; McGuire on sleep
            </a>
            .
          </li>
          <li>
            <span className="noise-sources__label">Everyday sound levels</span>
            Reference tables for common sounds:{' '}
            <a
              href="https://www.ncbi.nlm.nih.gov/books/NBK20366/table/A542/"
              target="_blank"
              rel="noreferrer"
            >
              NIH everyday-sound intensities
            </a>
            ,{' '}
            <a
              href="https://stacks.cdc.gov/view/cdc/78630/cdc_78630_DS1.pdf"
              target="_blank"
              rel="noreferrer"
            >
              CDC / NIOSH decibel card
            </a>
            ,{' '}
            <a
              href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=93000Q53.TXT"
              target="_blank"
              rel="noreferrer"
            >
              U.S. EPA noise primer
            </a>
            . Rule of thumb — about +10&nbsp;dB sounds twice as loud:{' '}
            <a
              href="https://www.nidcd.nih.gov/health/how-sound-measured"
              target="_blank"
              rel="noreferrer"
            >
              NIDCD (U.S. hearing institute)
            </a>
            . Story clips:{' '}
            <a
              href="https://www.nps.gov/subjects/sound/sounds-stream.htm"
              target="_blank"
              rel="noreferrer"
            >
              U.S. National Park Service stream
            </a>
            ,{' '}
            <a
              href="https://www.nps.gov/subjects/sound/sounds-american-robin.htm"
              target="_blank"
              rel="noreferrer"
            >
              robin
            </a>
            ;{' '}
            <a
              href="https://freesound.org/s/76618/"
              target="_blank"
              rel="noreferrer"
            >
              Freesound vacuum
            </a>
            ,{' '}
            <a
              href="https://freesound.org/s/72304/"
              target="_blank"
              rel="noreferrer"
            >
              blender
            </a>
            ,{' '}
            <a
              href="https://freesound.org/s/77112/"
              target="_blank"
              rel="noreferrer"
            >
              motorcycle
            </a>{' '}
            (
            <a
              href="https://www.nps.gov/subjects/sound/gallery.htm"
              target="_blank"
              rel="noreferrer"
            >
              NPS sound gallery
            </a>
            ).
          </li>
          <li>
            <span className="noise-sources__label">Quiet places</span>
            Park and wilderness measurements contrasted with city noise:{' '}
            <a
              href="https://www.easa.europa.eu/sites/default/files/dfu/Background_noise_report.pdf"
              target="_blank"
              rel="noreferrer"
            >
              EASA / SINTEF European background-noise report
            </a>{' '}
            (city parks and quiet countryside); U.S. National Park Service
            monitor reports for{' '}
            <a
              href="https://irma.nps.gov/DataStore/DownloadFile/560226"
              target="_blank"
              rel="noreferrer"
            >
              Olympic
            </a>{' '}
            and{' '}
            <a
              href="https://parkplanning.nps.gov/showFile.cfm?projectID=94730&sfid=424997"
              target="_blank"
              rel="noreferrer"
            >
              Denali
            </a>
            .
          </li>
          <li>
            <span className="noise-sources__label">Hong Kong &amp; Seoul</span>
            Hong Kong modelled peak-hour road-noise map:{' '}
            <a
              href="https://data.gov.hk/en-data/dataset/hk-epd-angteam-2020-l10"
              target="_blank"
              rel="noreferrer"
            >
              Hong Kong EPD 2020 traffic noise (open data)
            </a>
            . Seoul road monitoring via Korea’s open noise network:{' '}
            <a
              href="https://www.data.go.kr/data/3042013/fileData.do"
              target="_blank"
              rel="noreferrer"
            >
              data.go.kr daily station levels
            </a>
            .
          </li>
          <li>
            <span className="noise-sources__label">Story facts</span>
            “About 1 in 5 Europeans” framing and quiet-place benefits:{' '}
            <a
              href="https://www.unep.org/resources/frontiers-2022-noise-blazes-and-mismatches"
              target="_blank"
              rel="noreferrer"
            >
              UNEP Frontiers 2022
            </a>
            . COVID-era quieting:{' '}
            <a
              href="https://www.science.org/doi/10.1126/science.abd2438"
              target="_blank"
              rel="noreferrer"
            >
              Lecocq et al., Science 2020
            </a>
            . City monitor series for Paris and Madrid:{' '}
            <a
              href="https://opendata.paris.fr/explore/dataset/bruit-evolution-de-l-indice-du-bruit-mesure-sur-des-stations-parisiennes/"
              target="_blank"
              rel="noreferrer"
            >
              Bruitparif via Paris Open Data
            </a>
            ;{' '}
            <a
              href="https://datos.madrid.es/dataset/215885-0-contaminacion-ruido"
              target="_blank"
              rel="noreferrer"
            >
              Madrid city noise stations
            </a>
            .
          </li>
        </ul>
      </div>
      <button
        type="button"
        className="noise-sources__link"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        Data Sources
      </button>
    </aside>,
    document.body,
  )
}
