import { MadeWithDyad } from "@/components/made-with-dyad";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-ems-dark-blue dark:text-white">
          Welcome to EMS Nexus
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Connecting People to Lifesaving Care
        </p>
        <div className="space-y-4">
          <Link to="/emergency-evacuation">
            <Button className="bg-ems-gold text-ems-dark-blue hover:bg-ems-gold/90 px-8 py-4 text-lg font-semibold rounded-lg shadow-md">
              Book Emergency Evacuation
            </Button>
          </Link>
          {/* Add more links for other services as they are implemented */}
        </div>
      </div>
    </div>
  );
};

export default Index;