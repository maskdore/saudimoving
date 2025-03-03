import { StarIcon, BuildingOffice2Icon, ChatBubbleLeftIcon } from '@heroicons/react/24/solid';

type StatisticsProps = {
  cityName: string;
  statistics: {
    totalCompanies: number;
    averageRating: number;
    totalReviews: number;
  };
};

export default function StatisticsSummary({ cityName, statistics }: StatisticsProps) {
  const { totalCompanies, averageRating, totalReviews } = statistics;

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
          Moving Companies in {cityName}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
          <div className="bg-white/10 p-4 rounded-lg flex items-center space-x-3">
            <div className="p-2 bg-blue-500 rounded-full">
              <BuildingOffice2Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm opacity-80">Total Companies</p>
              <p className="text-2xl font-bold">{totalCompanies}</p>
            </div>
          </div>

          <div className="bg-white/10 p-4 rounded-lg flex items-center space-x-3">
            <div className="p-2 bg-blue-500 rounded-full">
              <StarIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm opacity-80">Average Rating</p>
              <p className="text-2xl font-bold">{averageRating.toFixed(1)}</p>
            </div>
          </div>

          <div className="bg-white/10 p-4 rounded-lg flex items-center space-x-3">
            <div className="p-2 bg-blue-500 rounded-full">
              <ChatBubbleLeftIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm opacity-80">Total Reviews</p>
              <p className="text-2xl font-bold">{totalReviews}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-white/80 text-sm">
          <p>
            Browse the top-rated moving companies in {cityName}. All data is updated in real-time
            and companies are randomly ordered to ensure fair visibility.
          </p>
        </div>
      </div>
    </div>
  );
} 