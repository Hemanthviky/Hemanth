import { CircuitHeader } from "./CircuitHeader";
import { CircuitMap } from "./CircuitMap";
import { CircuitStopList } from "./CircuitStopList";

/** Reduced-motion layout: the same circuit, drawn as a lap already completed,
 * with every stop readable at once instead of scrubbed past. */
export function CircuitStatic() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 lg:[@media(min-height:700px)_and_(pointer:fine)]:hidden motion-reduce:!block">
      <CircuitHeader />

      <div className="circuit-stage mt-12 flex h-[clamp(12rem,50vw,32rem)] items-center justify-center">
        <CircuitMap mode="static" />
      </div>

      <div className="mt-12">
        <CircuitStopList />
      </div>
    </div>
  );
}
