// "use client";

// import { useEffect, useState } from "react";

// export default function Countdown() {
//   const calculateTimeLeft = () => {
//     const difference = +new Date("2026-08-31T00:00:00") - +new Date();

//     let timeLeft = {};

//     if (difference > 0) {
//       timeLeft = {
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),

//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),

//         minutes: Math.floor((difference / 1000 / 60) % 60),

//         seconds: Math.floor((difference / 1000) % 60),
//       };
//     } else {
//       timeLeft = {
//         expired: true,
//       };
//     }

//     return timeLeft;
//   };

//   const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   if (timeLeft.expired) {
//     return <div className="labelexpired">Expired</div>;
//   }

//   return (
//     <div className="countdown-time">
//       <div className="count-box">
//         <span>{timeLeft.days}</span>
//         <small>Days</small>
//       </div>

//       <div className="count-box">
//         <span>{timeLeft.hours}</span>
//         <small>Hours</small>
//       </div>

//       <div className="count-box">
//         <span>{timeLeft.minutes}</span>
//         <small>Min</small>
//       </div>

//       <div className="count-box">
//         <span>{timeLeft.seconds}</span>
//         <small>Sec</small>
//       </div>
//     </div>
//   );
// }

//-----------------------------------------------------------------------------
// "use client";

// import { useEffect, useState } from "react";

// export default function Countdown() {
//   const [mounted, setMounted] = useState(false);

//   const calculateTimeLeft = () => {
//     const difference = new Date("2026-08-31T00:00:00").getTime() - Date.now();

//     if (difference <= 0) {
//       return {
//         expired: true,
//       };
//     }

//     return {
//       expired: false,
//       days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//       hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//       minutes: Math.floor((difference / (1000 * 60)) % 60),
//       seconds: Math.floor((difference / 1000) % 60),
//     };
//   };

//   const [timeLeft, setTimeLeft] = useState({
//     expired: false,
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     setMounted(true);
//     setTimeLeft(calculateTimeLeft());

//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   if (!mounted) return null;

//   if (timeLeft.expired) {
//     return <div className="labelexpired">Expired</div>;
//   }

//   return (
//     <div className="countdown-time">
//       <div className="count-box">
//         <span>{String(timeLeft.days).padStart(2, "0")}</span>
//         <small>Days</small>
//       </div>

//       <div className="count-box">
//         <span>{String(timeLeft.hours).padStart(2, "0")}</span>
//         <small>Hours</small>
//       </div>

//       <div className="count-box">
//         <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
//         <small>Min</small>
//       </div>

//       <div className="count-box">
//         <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
//         <small>Sec</small>
//       </div>
//     </div>
//   );
// }

//-------------------------------------------------------------------
// "use client";

// import { useEffect, useRef, useState } from "react";

// export default function Countdown() {
//   const mounted = useRef(false);

//   const calculateTimeLeft = () => {
//     const difference = new Date("2026-08-31T00:00:00").getTime() - Date.now();

//     if (difference <= 0) {
//       return {
//         expired: true,
//       };
//     }

//     return {
//       expired: false,
//       days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//       hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//       minutes: Math.floor((difference / (1000 * 60)) % 60),
//       seconds: Math.floor((difference / 1000) % 60),
//     };
//   };

//   const [timeLeft, setTimeLeft] = useState({
//     expired: false,
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     mounted.current = true;

//     setTimeLeft(calculateTimeLeft());

//     const timer = setInterval(() => {
//       if (mounted.current) {
//         setTimeLeft(calculateTimeLeft());
//       }
//     }, 1000);

//     return () => {
//       mounted.current = false;
//       clearInterval(timer);
//     };
//   }, []);

//   if (!mounted.current) return null;

//   if (timeLeft.expired) {
//     return <div className="labelexpired">Expired</div>;
//   }

//   return (
//     <div className="countdown-time">
//       <div className="count-box">
//         <span>{String(timeLeft.days).padStart(2, "0")}</span>
//         <small>Days</small>
//       </div>

//       <div className="count-box">
//         <span>{String(timeLeft.hours).padStart(2, "0")}</span>
//         <small>Hours</small>
//       </div>

//       <div className="count-box">
//         <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
//         <small>Min</small>
//       </div>

//       <div className="count-box">
//         <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
//         <small>Sec</small>
//       </div>
//     </div>
//   );
// }

//----------------------------------------------------------------
"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    // Set deal end time once
    const endTime = new Date();

    endTime.setHours(endTime.getHours() + 2);

    const updateCountdown = () => {
      const now = new Date();

      const difference = endTime - now;

      if (difference <= 0) {
        setTime({
          hours: 0,
          minutes: 0,
          seconds: 0,
        });

        return;
      }

      setTime({
        hours: Math.floor(difference / (1000 * 60 * 60)),

        minutes: Math.floor((difference / (1000 * 60)) % 60),

        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  // Avoid hydration mismatch
  if (!time) {
    return null;
  }

  return (
    <div className="countdown-time">
      <div className="count-box">
        <span>{String(time.hours).padStart(2, "0")}</span>

        <small>HRS</small>
      </div>

      <div className="count-box">
        <span>{String(time.minutes).padStart(2, "0")}</span>

        <small>MIN</small>
      </div>

      <div className="count-box">
        <span>{String(time.seconds).padStart(2, "0")}</span>

        <small>SEC</small>
      </div>
    </div>
  );
}
