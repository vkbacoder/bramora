import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react'; // 1. Import hooks for timer

const TimerBox = ({ value, label }: { value: string; label: string }) => (
  <div className="bg-white rounded-lg p-4 w-20 text-center shadow-md">
    <span className="text-3xl font-bold text-green-600">{value}</span>
    <span className="text-sm text-gray-500 block">{label}</span>
  </div>
);

// Helper function to format the time
const formatTime = (time: number): string => {
  return time < 10 ? `0${time}` : `${time}`;
};

export default function DealsOfTheWeek() {
  // 2. Set up a target date for the countdown (e.g., 5 days from now)
  const [targetDate] = useState(new Date().getTime() + 5 * 24 * 60 * 60 * 1000);
  const [timeLeft, setTimeLeft] = useState({
    days: '05',
    hours: '00',
    mins: '00',
    secs: '00',
  });

  // 3. Add useEffect to update the timer every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: '00', hours: '00', mins: '00', secs: '00' });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({
          days: formatTime(days),
          hours: formatTime(hours),
          mins: formatTime(mins),
          secs: formatTime(secs),
        });
      }
    }, 1000);

    // Clear interval on component unmount
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        {/* Left Content (Text & Timer) */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Deals Of The Weeks
          </h2>
          {/* Countdown Timer */}
          <div className="flex gap-4 my-6">
            {/* 4. Use state for timer values */}
            <TimerBox value={timeLeft.days} label="Days" />
            <TimerBox value={timeLeft.hours} label="Hours" />
            <TimerBox value={timeLeft.mins} label="Mins" />
            {/* 5. This was the broken line - now fixed to show secs */}
            <TimerBox value={timeLeft.secs} label="Secs" />
          </div>

          {/* 6. The "Shop Now" link was moved outside the timer div */}
          <Link
            to="/shop"
            className="inline-block bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors"
          >
            Shop Now
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          
        </div>
      </div>
    </section>
  );
}