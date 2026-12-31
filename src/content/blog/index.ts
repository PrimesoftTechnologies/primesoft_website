// Maps each article slug in src/constants/blog.ts to its body component.
import type { ComponentType } from "react";
import TruckFuelControlArticle from "./truck-fuel-control";
import CrossBorderTruckTrackingArticle from "./cross-border-truck-tracking";
import TruckTripProfitArticle from "./truck-trip-profit";

export const articleBodies: Record<string, ComponentType> = {
  "truck-fuel-control": TruckFuelControlArticle,
  "cross-border-truck-tracking": CrossBorderTruckTrackingArticle,
  "truck-trip-profit": TruckTripProfitArticle,
};
