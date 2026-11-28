import {describe,it,expect} from "vitest";
import {render,screen} from "@testing-library/react";
import {Status} from "../components/Layout";
describe("Status",()=>{it("renders shipment status accessibly",()=>{render(<Status value="In Transit"/>);expect(screen.getByText("In Transit")).toBeInTheDocument();});});
