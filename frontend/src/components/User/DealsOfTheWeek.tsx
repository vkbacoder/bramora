import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react'; // 1. Import hooks for timer

const TimerBox = ({ value, label }: { value: string; label: string }) => (
  <div className="w-20 rounded-lg bg-white p-4 text-center shadow-md dark:bg-gray-700">
    <span className="block text-3xl font-bold text-green-600 dark:text-green-400">{value}</span>
    <span className="block text-sm text-gray-500 dark:text-gray-400">{label}</span>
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
    <section className="bg-gray-50 py-20 dark:bg-gray-800">
      <div className="container mx-auto flex flex-col items-center gap-12 px-4 md:flex-row">
        {/* Left Content (Text & Timer) */}
        <div className="flex-1">
          <h2 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">
            Deals Of The Weeks
          </h2>
          {/* Countdown Timer */}
          <div className="my-6 flex gap-4">
            {/* 4. Use state for timer values */}
            <TimerBox value={timeLeft.days} label="Days" />
            <TimerBox value={timeLeft.hours} label="Hours" />
            <TimerBox value={timeLeft.mins} label="Mins" />
            <TimerBox value={timeLeft.secs} label="Secs" />
          </div>

          {/* 6. The "Shop Now" link */}
          <Link
            to="/shop"
            className="inline-block rounded-lg bg-green-600 px-6 py-3 font-bold text-white transition-colors hover:bg-green-700"
          >
            Shop Now
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          {/* Placeholder for your image */}
          <div className="flex h-96 w-full items-center justify-center rounded-lg bg-green-50 dark:bg-gray-700">
             <img 
               src="/images/hero/hero-image.png" 
               alt="Deals of the Week" 
               className="h-full w-auto object-contain drop-shadow-xl"
             />
          </div>
        </div>
      </div>
    </section>
  );
}