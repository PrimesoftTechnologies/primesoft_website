import { A, BulletList, Callout, DataTable, Lead, OdooPanel, P, Section } from "@/components/blog/prose";

export default function TruckFuelControlArticle() {
  return (
    <>
      <div className="space-y-5">
        <Lead>
          Fuel is one of the largest costs of a long-haul trip, and one of the hardest to check afterwards. A
          truck going from Dar es Salaam to Lusaka or Lubumbashi fills at several stations in more than one
          country, and the receipts reach the office days later. By then, all the accounts team can ask is
          whether a receipt looks right.
        </Lead>
        <P>
          Good control starts before the truck leaves. The five steps below work with any system, including a
          well-kept spreadsheet.
        </P>
      </div>

      <div className="mt-12">
        <Section id="set-an-allowance" step={1} title="Set an allowance in litres for each route">
          <P>
            Start from the distance and the real consumption of the truck, loaded and empty. For example, take
            a round trip of 3,800 km:
          </P>
          <DataTable
            caption="Example fuel allowance for a 3,800 km round trip. The figures only show the calculation."
            head={["Part of the trip", "Distance", "Consumption", "Fuel"]}
            align={["left", "right", "right", "right"]}
            rows={[
              ["Loaded", "1,900 km", "45 L/100 km", "855 L"],
              ["Empty return", "1,900 km", "32 L/100 km", "608 L"],
            ]}
            foot={["Total", "3,800 km", "", "1,463 L"]}
          />
          <P>
            These figures only show the calculation. Use the records of your own trucks, because the load, the
            road and the age of the truck all change the result.
          </P>
          <Callout title="Count litres, not money">
            Set the allowance in litres and leave money out of it. Pump prices change from month to month and
            from country to country. If you compare money, you cannot tell whether a truck burned more fuel or
            simply filled where fuel was expensive.
          </Callout>
        </Section>

        <Section id="filling-stops" step={2} title="Decide the filling stops before departure">
          <P>
            Divide the allowance between the stations on the route: how many litres, at which station, in which
            order. Fuel already in the tank is taken off the first stop. The driver then knows the plan, and any
            other fill needs an explanation.
          </P>
        </Section>

        <Section id="fuel-orders" step={3} title="Issue an order for every fill">
          <P>
            A fuel order names the truck, the trip, the station and the litres. The station fills against the
            order. If the driver needs more, the office records why, for example a detour, a long border queue
            or a breakdown, and a manager approves the extra litres before they are pumped.
          </P>
        </Section>

        <Section id="receipt-checks" step={4} title="Check each receipt against its order">
          <P>These six checks take little time and catch most problems:</P>
          <DataTable
            caption="Six checks to run on every fuel receipt before it is paid."
            head={["Check", "What it can reveal"]}
            rows={[
              ["Litres on the receipt against litres ordered", "Fuel taken above the approved quantity"],
              ["Price per litre against the agreed price", "A wrong or inflated price"],
              ["Receipt number already used", "The same receipt claimed twice"],
              ["Station on the approved list", "A purchase nobody planned"],
              ["Odometer against the last fill", "A wrong reading, or two fills too close together"],
              ["Copy of the receipt attached", "A claim without proof"],
            ]}
          />
          <P>Receipts with no issue can go straight to accounts. Only the others need a manager&rsquo;s time.</P>
        </Section>

        <Section id="measure-consumption" step={5} title="Measure consumption after the trip">
          <P>
            Divide the litres used by the kilometres driven and multiply by 100 to get litres per 100 km. The
            kilometres can come from the odometer or from the GPS tracker. In the example above, 1,463 litres
            over 3,800 km works out at about 38.5 L/100 km for the round trip.
          </P>
          <P>Then compare each truck:</P>
          <BulletList
            items={[
              "with its own earlier trips, and",
              "with other trucks on the same route.",
            ]}
          />
          <P>
            One high result may have a simple cause, such as days spent idling in a queue. A truck that is high
            on every trip needs a visit to the workshop, or a conversation with its drivers.
          </P>
          <Callout title="Agree the rule in advance" tone="warning">
            Decide the rule for excess fuel before it happens, so that everyone knows when the company accepts
            it and when the driver pays.
          </Callout>
        </Section>
      </div>

      <OdooPanel>
        <p>
          PrimeSoft&rsquo;s <A href="/solutions/transport-management-system">transport management system for Odoo</A>{" "}
          follows these same steps. The allowance and filling stops are set for each route, and fuel orders are
          issued from the plan. When a receipt is recorded, the system runs the checks itself. Clean receipts
          pass, and the rest go to a manager with the reason shown.
        </p>
        <p>
          Once a fuel record is verified, Odoo prepares a draft supplier bill for the accounts team to review.
          Reports compare the litres used by truck, route and driver.
        </p>
        <p>
          If fuel is where your company loses the most, it is a good place to start.{" "}
          <A href="/contact?service=transport-management#contact-form">Ask PrimeSoft for a free consultation</A> or
          call <A href="tel:+255746805383">+255 746 805 383</A>.
        </p>
      </OdooPanel>
    </>
  );
}
