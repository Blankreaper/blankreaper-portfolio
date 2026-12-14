import Home from "./home";
import { graphicsAssets, uiuxAssets } from "../lib/project-assets";

export default function Page() { return <Home assets={{ ...graphicsAssets(), ...uiuxAssets() }} />; }
