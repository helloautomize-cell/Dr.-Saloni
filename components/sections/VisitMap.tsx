import { site } from "@/lib/site-config";

const MAP_EMBED =
  "https://www.google.com/maps?q=Aishanya+Aesthetic+Centre,+A2%2F108,+Janakpuri,+New+Delhi+110058&ll=28.624347,77.082206&z=17&hl=en&output=embed";

/** Embedded Google Map of the clinic with a card linking to the Google Business Profile. */
export function VisitMap() {
  return (
    <div className="vs2-map rv" style={{ ["--d" as string]: ".1s" }}>
      <iframe
        src={MAP_EMBED}
        title="Map: Aishanya Aesthetic Centre, A2 Block, Janakpuri, New Delhi"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
      />
      <div className="vs2-card">
        <b>Aishanya Aesthetic Centre</b>
        <span>A2 Block, Janakpuri</span>
        <a className="ghost" href={site.mapsUrl.value} target="_blank" rel="noopener noreferrer">
          Get directions
        </a>
      </div>
    </div>
  );
}
