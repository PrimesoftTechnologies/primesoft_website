import { A, BulletList, Callout, DataTable, FigureRow, Lead, OdooPanel, P, Section } from "@/components/blog/prose";

export default function TruckTripProfitArticle() {
  return (
    <>
      <div className="space-y-5">
        <Lead>
          Monthly accounts tell a transport company whether it made money. They do not show which trips, routes
          or customers it came from. A busy route can lose money for months while the total still looks healthy.
          The way to find out is to calculate the profit of each trip.
        </Lead>
      </div>

      <div className="mt-12">
        <Section id="worked-example" title="A worked example">
          <P>
            Here is a 22-day round trip from Dar es Salaam with a return load. The amounts are invented to show
            the calculation.
          </P>
          <DataTable
            caption="Worked example of a 22-day round trip from Dar es Salaam. Amounts are invented to show the calculation."
            head={["Item", "USD"]}
            align={["left", "right"]}
            rows={[
              ["Outbound freight", "5,800"],
              ["Return load", "1,200"],
              [<strong key="r" className="text-slate-900">Revenue</strong>, <strong key="rv" className="text-slate-900">7,000</strong>],
              ["Fuel", "2,400"],
              ["Border charges and clearing agent", "750"],
              ["Driver allowance", "400"],
              ["Road charges, parking and weighbridge", "350"],
              ["Repairs on the road", "200"],
              ["Cargo shortage charged by the customer", "150"],
              [<strong key="d" className="text-slate-900">Direct trip costs</strong>, <strong key="dv" className="text-slate-900">4,250</strong>],
            ]}
            foot={["Trip profit", "2,750"]}
          />
          <P>
            The trip leaves 2,750 dollars, or 39 percent of revenue. That amount still has to cover costs that run
            whether or not the truck moves, such as the loan, insurance, tyres and the office. If those come to 90
            dollars a day for each truck, 22 days cost 1,980 dollars and 770 dollars remain.
          </P>
          <P>
            Now suppose the same trip takes 28 days because of delays. The fixed costs rise to 2,520 dollars, and
            only 230 dollars remain. The freight rate did not change, but most of the profit was lost to waiting.
          </P>
          <FigureRow
            items={[
              { value: "$2,750", label: "Trip profit before fixed costs (39% of revenue)", tone: "neutral" },
              { value: "$770", label: "Left after fixed costs at 22 days", tone: "good" },
              { value: "$230", label: "Left after fixed costs at 28 days", tone: "bad" },
            ]}
          />
          <P>
            That is why it helps to{" "}
            <A href="/blog/cross-border-truck-tracking">track the time spent at each stage</A> as well as the money.
          </P>
        </Section>

        <Section id="missed-costs" title="Costs that are easy to miss">
          <BulletList
            items={[
              <>
                <strong className="text-slate-900">The empty return.</strong> If there is no return load, its fuel
                and road charges belong to the outbound trip.
              </>,
              <>
                <strong className="text-slate-900">Cash spent by the driver.</strong> Small payments on the road
                may only be known when the driver is reimbursed.
              </>,
              <>
                <strong className="text-slate-900">Agent bills that arrive late.</strong> Record the expected charge
                when the work is ordered, so the trip does not look better than it is.
              </>,
              <>
                <strong className="text-slate-900">Breakdown repairs.</strong> The cost often stays in the
                workshop&rsquo;s records and never reaches the trip.
              </>,
              <>
                <strong className="text-slate-900">Shortages deducted by the customer.</strong> The payment is lower
                than the invoice, and the reason gets lost.
              </>,
            ]}
          />
          <P>
            Fuel is usually the largest of these costs. Our guide to{" "}
            <A href="/blog/truck-fuel-control">controlling fuel on long-haul trucks</A> shows how to keep it within
            an allowance.
          </P>
        </Section>

        <Section id="one-currency" title="Use one currency, at the rate of the day">
          <P>
            A cross-border trip may be paid in US dollars, with costs in shillings, kwacha and Congolese francs.
            Choose one currency for comparing trips, and convert each cost at the exchange rate of its own date.
          </P>
          <Callout title="Why the date matters" tone="warning">
            Adding up amounts in different currencies, or using one old rate for the whole year, can make a weak
            route look good.
          </Callout>
        </Section>

        <Section id="invoice-promptly" title="Invoice as soon as the trip allows">
          <P>
            A trip that has been delivered but not invoiced has already cost you the fuel, the border charges and
            the driver&rsquo;s allowance. Keep a list of trips waiting for an invoice, with the number of days
            each has waited, and go through it every week.
          </P>
          <P>
            Agree with each customer whether you invoice the quantity loaded or the quantity delivered, and which
            documents they need to pay.
          </P>
        </Section>

        <Section id="compare-trips" title="Compare trips and act on the result">
          <P>
            Once each trip has a profit figure, group the trips by route, by customer and by truck. You can then
            see which rates to renegotiate, which routes need a return load, and which trucks cost more to run
            than they bring in.
          </P>
        </Section>
      </div>

      <OdooPanel>
        <p>
          In PrimeSoft&rsquo;s <A href="/solutions/transport-management-system">transport management system for Odoo</A>,
          costs are recorded on the trip as they happen: fuel receipts, agent charges, driver expenses and
          breakdown repairs. The invoice comes from the contract rate and the recorded quantity.
        </p>
        <p>
          The profit report shows every trip in US dollars, with each amount converted at the rate of its own
          date, and a separate list shows what is still waiting to be invoiced.
        </p>
        <p>
          If you would like to know what your last ten trips really earned,{" "}
          <A href="/contact?service=transport-management#contact-form">talk to PrimeSoft</A> or call{" "}
          <A href="tel:+255746805383">+255 746 805 383</A>. The first consultation is free.
        </p>
      </OdooPanel>
    </>
  );
}
