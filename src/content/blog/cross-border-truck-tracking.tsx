import { A, BulletList, Callout, DataTable, FigureRow, Lead, OdooPanel, P, Section } from "@/components/blog/prose";

const citizenUrl =
  "https://thecitizen.co.tz/tanzania/business/dar-port-records-17-percent-rise-in-transit-cargo-5553682";

export default function CrossBorderTruckTrackingArticle() {
  return (
    <>
      <div className="space-y-5">
        <Lead>
          Transit cargo through the port of Dar es Salaam reached 14.61 million tonnes in the 2025/26 financial
          year, up 17 percent on the year before. More than half of it was going to the Democratic Republic of
          Congo, with Zambia and Rwanda the next largest markets (
          <A href={citizenUrl}>The Citizen, August 2026</A>). For Tanzanian transporters, that is more cargo to
          carry.
        </Lead>
        <P>
          How much of it a fleet can carry depends on how quickly its trucks come back. A truck that needs 24
          days for a round trip can do about 15 trips a year. If the same trip takes 18 days, it can do about
          20. To recover those days, you first need to know where they are lost.
        </P>
        <FigureRow
          items={[
            { value: "24 days", label: "per round trip: about 15 trips a year", tone: "bad" },
            { value: "18 days", label: "per round trip: about 20 trips a year", tone: "good" },
            { value: "+5", label: "trips a year from the same truck", tone: "neutral" },
          ]}
        />
      </div>

      <div className="mt-12">
        <Section id="trip-stages" title="Split the trip into stages">
          <P>
            &ldquo;The truck is delayed&rdquo; does not tell anyone what to do. Divide the trip into stages, set
            the time allowed for each one, and note who can act when it runs over.
          </P>
          <DataTable
            caption="The stages of a cross-border round trip, when each ends and who can act on a delay."
            head={["Stage", "Ends when", "Who can act"]}
            rows={[
              ["Nomination and placement", "The truck is at the loading point", "Operations"],
              ["Loading", "The cargo is on the truck", "Loading depot"],
              ["Release", "Customs documents and gate pass are ready", "Clearing agent"],
              ["Transit", "The truck reaches the border", "Operations and driver"],
              ["Border clearance", "The truck leaves the border", "Agent and authorities"],
              ["Offloading", "The delivery note is signed", "Customer"],
              ["Empty return", "The truck is back in the yard", "Operations and driver"],
              ["Inspection and repairs", "The truck is ready to load again", "Workshop"],
            ]}
          />
        </Section>

        <Section id="border-times" title="Record more than one time at the border">
          <P>
            &ldquo;Four days at Tunduma&rdquo; can mean that the documents arrived late, that the agent was slow,
            or that the queue was long. Each has a different solution. Record at least:
          </P>
          <ol className="grid gap-3 sm:grid-cols-4">
            {["Arrived at the border", "Documents submitted", "Cleared", "Left the border"].map((label, i) => (
              <li key={label} className="relative rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-xs font-bold text-secondary-600">Time {i + 1}</span>
                <span className="mt-1 block text-sm font-semibold text-slate-800">{label}</span>
              </li>
            ))}
          </ol>
          <P>
            After a few months you will know the normal time at each border, and you can plan and quote with it.
          </P>
        </Section>

        <Section id="documents" title="Check the documents before the truck leaves">
          <P>Before dispatch, confirm that these are valid until the end of the trip:</P>
          <BulletList
            items={[
              "The driver’s licence and passport",
              "The vehicle and trailer licences",
              "The COMESA Yellow Card or other regional motor insurance",
              "The cross-border carrier permit",
              "The transit customs document (T1) or bond",
              "The cargo documents requested by the customer and the border",
            ]}
          />
          <Callout title="Confirm the list for each route" tone="warning">
            Requirements differ between countries and change over time, so ask your clearing agent to confirm the
            list for each route.
          </Callout>
        </Section>

        <Section id="geofences" title="Let geofences record the times">
          <P>
            A geofence is an area drawn on the map around a depot, a border or a customer&rsquo;s site. When the
            GPS position of a truck enters the area, the arrival is recorded. When the truck leaves, so is the
            departure.
          </P>
          <P>
            The office gets the real hours without calling the driver, and an alert can be raised when a truck
            stays too long or stops somewhere it should not.
          </P>
        </Section>

        <Section id="monthly-review" title="Review the delays every month">
          <P>
            Add up the days lost at each stage and by cause. If most of them are at one customer&rsquo;s depot,
            you have dates and hours to bring to the discussion about loading slots or waiting charges. If they
            are in your own workshop, the answer may be to stock certain spare parts.
          </P>
          <P>
            Days matter for profit as well as capacity: see how waiting time eats into the margin in{" "}
            <A href="/blog/truck-trip-profit">how to work out the profit of a truck trip</A>.
          </P>
        </Section>
      </div>

      <OdooPanel>
        <p>
          In PrimeSoft&rsquo;s <A href="/solutions/transport-management-system">transport management system for Odoo</A>,
          confirming a trip opens its tracking record. The stages, borders and required documents come from the
          route, so the team does not type them again.
        </p>
        <p>
          Managers can see which trucks are at a border, which stages are over their allowed time and who is
          responsible for the next step. If your GPS provider offers an API, positions can reach Odoo
          automatically. Customers can also receive a daily email with the status of their shipments.
        </p>
        <p>
          Would you like to see this on one of your own routes?{" "}
          <A href="/contact?service=transport-management#contact-form">Contact PrimeSoft in Dar es Salaam</A> or call{" "}
          <A href="tel:+255746805383">+255 746 805 383</A>.
        </p>
      </OdooPanel>
    </>
  );
}
