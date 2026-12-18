import { useRef } from "react";
import ContactBand from "../components/ContactBand";
import Icon from "../components/Icon";
import { PageHead } from "../components/Layout";
import { Ml, Placeholder } from "../components/bits";
import { BANK, EV, MANAGEMENT, TEAM_PHOTOS } from "../data/site";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";
import { useScrollReveal } from "../lib/useScrollReveal";

// History from the bank's own documentary video (Malayalam narration, about 2024). Years marked "confirm" in the
// chat are still to be checked with the bank.
const TIMELINE = [
  {
    year: String(BANK.established),
    title: "The bank is founded",
    ml: "ബാങ്ക് സ്ഥാപിതമായി",
    text: `Started at the Sreeramakrishna Ashram, ${BANK.place}, to help ordinary people, farmers and workers. It began with 33 members and a share capital of ₹82. Ltd. No. ${BANK.licence}.`,
    placeholder: false,
  },
  {
    year: "1970",
    title: "Merger with the Lakkidi society",
    ml: "ലക്കിടി സംഘവുമായി സംയോജനം",
    text: "The bank joined with the Lakkidi Service Co-operative Society, which had served the Lakkidi area, to become Sreeramakrishna Service Co-operative Bank Ltd.",
    placeholder: false,
  },
  {
    year: "2010",
    title: "Meetna branch opens",
    ml: "മീറ്റ്ന ശാഖ",
    text: "A new branch opens at Meetna.",
    placeholder: false,
  },
  {
    year: "2018",
    title: "Neethi Medicals",
    ml: "നീതി മെഡിക്കൽസ്",
    text: "The bank opens SRK SCB Neethi Medicals, bringing medicines for lifestyle diseases and more at a lower price.",
    placeholder: false,
  },
  {
    year: "2023",
    title: "Lakkidi Gate branch opens",
    ml: "ലക്കിടി ഗേറ്റ് ശാഖ",
    text: "A branch opens at Lakkidi Gate.",
    placeholder: false,
  },
  {
    year: "2024",
    title: "19th Mile Evening Branch",
    ml: "19-ാം മൈൽ ഈവനിംഗ് ബ്രാഞ്ച്",
    text: "On 5 August the evening branch at 19th Mile opens, inaugurated by Co-operation Minister Shri V. N. Vasavan, with Shri K. Premkumar MLA presiding.",
    placeholder: false,
  },
  {
    year: "2026",
    title: "EV charging station opens",
    ml: "ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ ഉദ്ഘാടനം",
    text: `On 12 December 2026 the bank’s ${BANK.evPowerKw} kW super-fast EV charging station at Lakkidi Koottupatha was inaugurated by Shri K. Premkumar, MLA for Ottapalam: ${EV.firstInline}.`,
    placeholder: false,
  },
  {
    year: "Today",
    title: `${BANK.grade}, ${BANK.branches} branches`,
    ml: `${BANK.years} വർഷങ്ങളുടെ സേവനം`,
    text: `A ${BANK.grade} in ${BANK.taluk} taluk, running in profit year after year, with ${BANK.branches} branches serving the community.`,
    placeholder: false,
  },
];

export default function About() {
  useScrollReveal();
  const tl = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".timeline__fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline",
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          },
        );
        gsap.utils.toArray<HTMLElement>(".timeline__item").forEach((item) => {
          gsap.from(item, {
            autoAlpha: 0.25,
            x: 16,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              end: "top 62%",
              scrub: 0.6,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: tl },
  );

  return (
    <>
      <PageHead
        ml="ഞങ്ങളെക്കുറിച്ച്"
        en="About us"
        lead={
          <p>
            Since {BANK.established}, {BANK.nameEn} has served the people of{" "}
            {BANK.place} and {BANK.district} as their own cooperative bank.
          </p>
        }
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">
              Our story <Ml className="h2__ml">ഞങ്ങളുടെ ചരിത്രം</Ml>
            </h2>
            <p className="prose">
              {BANK.nameEn}, {BANK.place}, established in {BANK.established},
              has been a trusted financial partner of the community for over
              eight decades, offering a wide range of banking and cooperative
              services with a social commitment.
            </p>
            <Ml as="p" className="prose prose--ml">
              പാലപ്പുറം കേന്ദ്രീകരിച്ച് പ്രവർത്തിക്കുന്ന ശ്രീരാമകൃഷ്ണ സർവ്വീസ് സഹകരണ ബാങ്ക്,
              സമൂഹത്തിന്റെ സാമ്പത്തിക പുരോഗതിക്ക് നിരന്തരം സേവനം നൽകുന്നു.
            </Ml>
            <p className="prose">
              Over the years it has grown into a {BANK.grade} in {BANK.taluk}{" "}
              taluk and has run in profit year after year. In December 2026 it
              opened {EV.firstInline}.
            </p>
            <p className="prose">
              The bank was started in {BANK.established} at the Sreeramakrishna
              Ashram to help ordinary people, farmers and workers. Its founders
              included Sub Judge Krishna Nair and Vappala Sankaranarayana
              Menon. It began with 33 members and a share capital of just ₹82.
              In 1970 it joined with the Lakkidi Service Co-operative Society to
              become Sreeramakrishna Service Co-operative Bank Ltd.
            </p>
            <p className="prose">
              Farming has always been at its heart. The bank set up lift
              irrigation for about 80 acres of farmland in {BANK.place}, and it
              still supplies fertiliser to farmers at a fair price. Its area of
              work covers wards of Ottapalam Municipality and Lakkidi-Perur
              panchayat, on the banks of the Bharathapuzha, where Kunchan
              Nambiar, the creator of the Thullal art form, was born.
            </p>
          </div>
          <div className="story-side">
            <figure className="story-photo">
              <img
                src={`${import.meta.env.BASE_URL}images/bank-palappuram.webp`}
                width={1601}
                height={983}
                loading="lazy"
                decoding="async"
                alt="The bank building at Palappuram, with the bank's name in Malayalam on a red sign"
              />
              <figcaption>The bank at {BANK.place}</figcaption>
            </figure>
            <dl className="ledger">
              <div>
                <dt>Established</dt>
                <dd>{BANK.established}</dd>
              </div>
              <div>
                <dt>Ltd. No.</dt>
                <dd>{BANK.licence}</dd>
              </div>
              <div>
                <dt>Grade</dt>
                <dd>{BANK.grade}</dd>
              </div>
              <div>
                <dt>Branches</dt>
                <dd>{BANK.branches}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>
                  {BANK.postOffice}, {BANK.district}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--plain history-video">
        <div className="container">
          <h2 className="h2">
            Our story on film <Ml className="h2__ml">ഞങ്ങളുടെ കഥ</Ml>
          </h2>
          <p className="section-lead">
            A short film about the bank, its land and its people. In Malayalam,
            about 5 minutes.
          </p>
          <video
            className="history-video__player"
            controls
            preload="none"
            playsInline
            width={848}
            height={480}
            poster={`${import.meta.env.BASE_URL}images/bank-history-poster.webp`}
          >
            <source
              src={`${import.meta.env.BASE_URL}video/bank-history.mp4`}
              type="video/mp4"
            />
            Your browser cannot play this video.
          </video>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <h2 className="h2">
            Through the years <Ml className="h2__ml">നാൾവഴി</Ml>
          </h2>
          <div ref={tl} className="timeline">
            <span className="timeline__track" aria-hidden="true">
              <span className="timeline__fill" />
            </span>
            {TIMELINE.map((t, i) => (
              <div
                key={i}
                className={`timeline__item ${t.placeholder ? "is-placeholder" : ""}`}
              >
                <span className="timeline__year">{t.year}</span>
                <div className="timeline__body">
                  <h3>{t.title}</h3>
                  {t.ml && (
                    <Ml as="p" className="timeline__ml">
                      {t.ml}
                    </Ml>
                  )}
                  {t.placeholder ? (
                    <Placeholder>{t.text}</Placeholder>
                  ) : (
                    <p>{t.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2">
            Management <Ml className="h2__ml">ഭരണസമിതി</Ml>
          </h2>
          <p className="section-lead">
            The board of directors and staff who run the bank.
          </p>
          <ul className="board">
            {MANAGEMENT.map((m) => (
              <li key={m.role} className="board__card board__card--real">
                {m.photo ? (
                  <img
                    className="board__photo board__photo--img"
                    src={`${import.meta.env.BASE_URL}${m.photo}`}
                    width={84}
                    height={84}
                    loading="lazy"
                    decoding="async"
                    alt={`${m.name}, ${m.role}`}
                  />
                ) : (
                  <span className="board__photo" aria-hidden="true">
                    {m.name.replace(/^[A-Z]\. /, "").charAt(0)}
                  </span>
                )}
                <span className="board__name">{m.name}</span>
                <Ml className="board__ml">{m.nameMl}</Ml>
                <span className="board__role">
                  {m.role} <Ml>{m.roleMl}</Ml>
                </span>
              </li>
            ))}
            {["Director", "Director", "Director"].map((role, i) => (
              <li key={i} className="board__card">
                <span className="board__photo" aria-hidden="true">
                  <Icon name="membership" size={30} />
                </span>
                <span className="board__name">Name to be added</span>
                <span className="board__role">{role}</span>
              </li>
            ))}
          </ul>
          <Placeholder>
            Names of the other board members and the Vice President's photo are needed
            from the bank.
          </Placeholder>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="team-h">
        <div className="container">
          <h2 className="h2" id="team-h">
            Our team <Ml className="h2__ml">ഞങ്ങളുടെ ടീം</Ml>
          </h2>
          <p className="section-lead">
            The directors and staff who serve members across our five branches.
          </p>
          <div className="team">
            {TEAM_PHOTOS.map((t, i) => (
              <figure
                key={t.src}
                className={`team__photo${i === 0 ? " team__photo--lead" : ""}`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${t.src}`}
                  width={t.w}
                  height={t.h}
                  loading="lazy"
                  decoding="async"
                  alt={t.alt}
                />
                <figcaption>{t.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <h2 className="h2">
            Achievements <Ml className="h2__ml">നേട്ടങ്ങൾ</Ml>
          </h2>
          <div className="achieve">
            <div className="achieve__item">
              <Icon name="award" size={30} />
              <h3>{BANK.grade}</h3>
              <p>
                A Class 1 Special Grade bank in {BANK.taluk} taluk, running in
                profit year after year.
              </p>
            </div>
            <div className="achieve__item">
              <Icon name="solar" size={30} />
              <h3>First co-operative EV station in the district</h3>
              <p>
                {EV.first}: {BANK.evPowerKw} kW super-fast charging, open 24x7.
              </p>
            </div>
            <div className="achieve__item is-placeholder">
              <Icon name="award" size={30} />
              <h3>Award or recognition</h3>
              <Placeholder>
                Awards, rankings or recognitions received by the bank.
              </Placeholder>
            </div>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
