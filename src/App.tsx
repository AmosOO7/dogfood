import DigestiveHealthSection from "./components/third/Third";
import NutritionSection from "./components/second/Second";
import WhyDifferent from "./components/first/First";

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <WhyDifferent />
      <NutritionSection />
      <DigestiveHealthSection />
    </div>
  );
}
